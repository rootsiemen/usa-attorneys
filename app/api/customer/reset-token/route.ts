import { NextRequest, NextResponse } from "next/server";
import { ensureCustomerResetColumns } from "@/lib/customers";
import { hashPassword } from "@/lib/admin-auth";
import { getDb, isDbConfigured } from "@/lib/db";
import { getClientIp } from "@/lib/rate-limit";
import { dbRateLimit } from "@/lib/auth-guard";

export const dynamic = "force-dynamic";

/**
 * POST /api/customer/reset-token
 * Body: { token, password } — verifies the emailed token and sets the new password.
 * Token is single-use.
 */
export async function POST(req: NextRequest) {
  if (!isDbConfigured()) {
    return NextResponse.json({ error: "Database not configured" }, { status: 503 });
  }
  const ip = getClientIp(req);
  const ipLimit = await dbRateLimit("customer-resettoken", ip, 10, 60_000);
  if (!ipLimit.allowed) {
    return NextResponse.json(
      { error: "Too many attempts — try again later" },
      { status: 429, headers: { "Retry-After": String(ipLimit.retryAfterSec) } }
    );
  }
  let body: Record<string, unknown>;
  try {
    body = await req.json();
  } catch {
    return NextResponse.json({ error: "Invalid JSON body" }, { status: 400 });
  }
  const token = String(body.token ?? "").trim();
  const password = String(body.password ?? "");
  if (!token || token.length > 128) {
    return NextResponse.json({ error: "Invalid reset link" }, { status: 400 });
  }
  // Per-token limit: repeated guesses against one reset link are capped
  // even when they come from many IPs.
  const tokenLimit = await dbRateLimit("customer-resettoken-token", token, 10, 15 * 60_000);
  if (!tokenLimit.allowed) {
    return NextResponse.json(
      { error: "Too many attempts — try again later" },
      { status: 429, headers: { "Retry-After": String(tokenLimit.retryAfterSec) } }
    );
  }
  if (password.length < 8 || password.length > 128) {
    return NextResponse.json(
      { error: "Password must be 8–128 characters" },
      { status: 400 }
    );
  }

  await ensureCustomerResetColumns();
  const db = getDb();
  const row = await db.execute({
    sql: "SELECT id, reset_expires_at FROM customers WHERE reset_token = ? LIMIT 1",
    args: [token],
  });
  if (row.rows.length === 0) {
    return NextResponse.json({ error: "This reset link is invalid or already used" }, { status: 400 });
  }
  const expires = String(row.rows[0].reset_expires_at ?? "");
  if (!expires || new Date(expires).getTime() < Date.now()) {
    return NextResponse.json({ error: "This reset link has expired — request a new one" }, { status: 400 });
  }

  await db.execute({
    sql: `UPDATE customers
          SET password_hash = ?, reset_token = NULL, reset_expires_at = NULL
          WHERE id = ?`,
    args: [await hashPassword(password), row.rows[0].id],
  });
  return NextResponse.json({ ok: true });
}
