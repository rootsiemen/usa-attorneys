import { createHash } from "node:crypto";
import { getDb, isDbConfigured } from "@/lib/db";
import { checkRateLimit } from "@/lib/rate-limit";

/**
 * DB-backed (Turso) rate limiting + account lockout for auth routes.
 *
 * Why DB, not the in-memory limiter in lib/rate-limit.ts: on Vercel every
 * serverless instance has its own memory, so an in-memory counter resets
 * per instance and an attacker rotating IPs (or just hitting cold
 * instances) is never stopped. Rows here are shared by every instance.
 *
 * Two layers:
 *  1. dbRateLimit()       — per-IP (or per-email / per-token) fixed window.
 *  2. Account lockout     — after MAX_FAILURES wrong password attempts for
 *                           one account inside the window, that account is
 *                           locked for LOCK_MS no matter which IP tries.
 *                           A successful login clears the counter.
 *
 * Keys are SHA-256 hashed so emails/tokens are not stored in plain text.
 * If the DB is unreachable the IP layer falls back to the in-memory
 * limiter and the account layer fails open (the login itself needs the DB
 * anyway, so this never turns a DB outage into a full auth bypass).
 */

export const ACCOUNT_MAX_FAILURES = 8;
export const ACCOUNT_WINDOW_MS = 15 * 60_000;
export const ACCOUNT_LOCK_MS = 15 * 60_000;

let tableReady: Promise<void> | null = null;

function ensureTable(): Promise<void> {
  if (!tableReady) {
    tableReady = (async () => {
      const db = getDb();
      await db.execute(`
        CREATE TABLE IF NOT EXISTS auth_rate_limits (
          key TEXT PRIMARY KEY,
          count INTEGER NOT NULL DEFAULT 0,
          window_start INTEGER NOT NULL DEFAULT 0,
          locked_until INTEGER NOT NULL DEFAULT 0
        )
      `);
    })().catch((e) => {
      tableReady = null; // retry on next request
      throw e;
    });
  }
  return tableReady;
}

function hashedKey(scope: string, id: string): string {
  return `${scope}:${createHash("sha256").update(id).digest("hex")}`;
}

export interface LimitResult {
  allowed: boolean;
  retryAfterSec: number;
}

/**
 * Fixed-window counter in the DB. Counts this attempt, then reports
 * whether it is within `max` for the current window.
 */
export async function dbRateLimit(
  scope: string,
  id: string,
  max: number,
  windowMs: number
): Promise<LimitResult> {
  if (!isDbConfigured()) return checkRateLimit(`${scope}:${id}`, max, windowMs);
  try {
    await ensureTable();
    const now = Date.now();
    const res = await getDb().execute({
      sql: `INSERT INTO auth_rate_limits (key, count, window_start, locked_until)
            VALUES (?, 1, ?, 0)
            ON CONFLICT(key) DO UPDATE SET
              count = CASE WHEN window_start + ? <= ? THEN 1 ELSE count + 1 END,
              window_start = CASE WHEN window_start + ? <= ? THEN ? ELSE window_start END
            RETURNING count, window_start`,
      args: [hashedKey(scope, id), now, windowMs, now, windowMs, now, now],
    });
    const count = Number(res.rows[0]?.count ?? 1);
    const windowStart = Number(res.rows[0]?.window_start ?? now);
    if (count <= max) return { allowed: true, retryAfterSec: 0 };
    return {
      allowed: false,
      retryAfterSec: Math.max(1, Math.ceil((windowStart + windowMs - now) / 1000)),
    };
  } catch (e) {
    console.error("dbRateLimit failed, falling back to in-memory:", e);
    return checkRateLimit(`${scope}:${id}`, max, windowMs);
  }
}

/** Is this account currently locked after too many failed attempts? */
export async function checkAccountLock(
  scope: string,
  accountId: string
): Promise<LimitResult> {
  if (!isDbConfigured() || !accountId) return { allowed: true, retryAfterSec: 0 };
  try {
    await ensureTable();
    const res = await getDb().execute({
      sql: "SELECT locked_until FROM auth_rate_limits WHERE key = ? LIMIT 1",
      args: [hashedKey(`acct:${scope}`, accountId)],
    });
    const lockedUntil = Number(res.rows[0]?.locked_until ?? 0);
    const now = Date.now();
    if (lockedUntil > now) {
      return {
        allowed: false,
        retryAfterSec: Math.max(1, Math.ceil((lockedUntil - now) / 1000)),
      };
    }
    return { allowed: true, retryAfterSec: 0 };
  } catch (e) {
    console.error("checkAccountLock failed:", e);
    return { allowed: true, retryAfterSec: 0 };
  }
}

/**
 * Record one failed attempt for an account. Reaching ACCOUNT_MAX_FAILURES
 * inside ACCOUNT_WINDOW_MS locks the account for ACCOUNT_LOCK_MS.
 * Returns the lock state after recording.
 */
export async function recordAccountFailure(
  scope: string,
  accountId: string
): Promise<LimitResult> {
  if (!isDbConfigured() || !accountId) return { allowed: true, retryAfterSec: 0 };
  try {
    await ensureTable();
    const now = Date.now();
    const lockUntil = now + ACCOUNT_LOCK_MS;
    const res = await getDb().execute({
      sql: `INSERT INTO auth_rate_limits (key, count, window_start, locked_until)
            VALUES (?, 1, ?, 0)
            ON CONFLICT(key) DO UPDATE SET
              locked_until = CASE
                WHEN locked_until > ? THEN locked_until
                WHEN (CASE WHEN window_start + ? <= ? THEN 1 ELSE count + 1 END) >= ?
                  THEN ?
                ELSE locked_until END,
              count = CASE WHEN window_start + ? <= ? THEN 1 ELSE count + 1 END,
              window_start = CASE WHEN window_start + ? <= ? THEN ? ELSE window_start END
            RETURNING count, locked_until`,
      args: [
        hashedKey(`acct:${scope}`, accountId),
        now,
        now,
        ACCOUNT_WINDOW_MS,
        now,
        ACCOUNT_MAX_FAILURES,
        lockUntil,
        ACCOUNT_WINDOW_MS,
        now,
        ACCOUNT_WINDOW_MS,
        now,
        now,
      ],
    });
    const lockedUntil = Number(res.rows[0]?.locked_until ?? 0);
    if (lockedUntil > now) {
      return {
        allowed: false,
        retryAfterSec: Math.max(1, Math.ceil((lockedUntil - now) / 1000)),
      };
    }
    return { allowed: true, retryAfterSec: 0 };
  } catch (e) {
    console.error("recordAccountFailure failed:", e);
    return { allowed: true, retryAfterSec: 0 };
  }
}

/** Clear the failure counter after a successful login. */
export async function clearAccountFailures(
  scope: string,
  accountId: string
): Promise<void> {
  if (!isDbConfigured() || !accountId) return;
  try {
    await ensureTable();
    await getDb().execute({
      sql: "DELETE FROM auth_rate_limits WHERE key = ?",
      args: [hashedKey(`acct:${scope}`, accountId)],
    });
  } catch (e) {
    console.error("clearAccountFailures failed:", e);
  }
}
