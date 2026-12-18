import { NextRequest, NextResponse } from "next/server";
import { randomBytes } from "node:crypto";
import { ensureAdminTables } from "@/lib/admin-auth";
import { sendAdminResetEmail, isEmailConfigured } from "@/lib/email";
import { getDb, isDbConfigured } from "@/lib/db";
import { getClientIp } from "@/lib/rate-limit";
import { dbRateLimit } from "@/lib/auth-guard";

export const dynamic = "force-dynamic";

/**
 * POST /api/admin/forgot
 * Body: { email } — generates a 1-hour reset token and emails the reset link.
 * Always returns ok:true (no email enumeration).
 */
export async function POST(req: NextRequest) {
  if (!isDbConfigured()) {
    return NextResponse.json({ error: "Database not configured" }, { status: 503 });
  }
  const ip = getClientIp(req);
  const ipLimit = await dbRateLimit("admin-forgot", ip, 5, 60_000);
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
  const email = String(body.email ?? "").trim().toLowerCase().slice(0, 160);
  if (!email || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
    return NextResponse.json({ error: "Enter a valid email address" }, { status: 400 });
  }
  // Per-account limit: stops reset-email flooding / probing from many IPs.
  const emailLimit = await dbRateLimit("admin-forgot-email", email, 5, 15 * 60_000);
  if (!emailLimit.allowed) {
    return NextResponse.json(
      { error: "Too many attempts — try again later" },
      { status: 429, headers: { "Retry-After": String(emailLimit.retryAfterSec) } }
    );
  }

  await ensureAdminTables();
  const db = getDb();
  const row = await db.execute({
    sql: "SELECT id FROM admin_users WHERE email = ? LIMIT 1",
    args: [email],
  });

  // Only real admins get a token — but always respond ok to avoid enumeration.
  if (row.rows.length > 0 && isEmailConfigured()) {
    const token = randomBytes(32).toString("hex");
    const expires = new Date(Date.now() + 60 * 60 * 1000).toISOString();
    await db.execute({
      sql: "UPDATE admin_users SET reset_token = ?, reset_expires_at = ? WHERE email = ?",
      args: [token, expires, email],
    });
    const base =
      process.env.NEXT_PUBLIC_SITE_URL ||
      (process.env.VERCEL_URL ? `https://${process.env.VERCEL_URL}` : "https://usaattorneys.company");
    const resetUrl = `${base}/admin/reset/${token}`;
    // Await the send: on Cloudflare Workers a fire-and-forget promise is
    // killed when the response returns, so the email never leaves.
    await sendAdminResetEmail(email, resetUrl);
  }

  return NextResponse.json({
    ok: true,
    emailConfigured: isEmailConfigured(),
  });
}
