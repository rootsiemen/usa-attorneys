import { NextRequest, NextResponse } from "next/server";
import { createCustomer } from "@/lib/customers";
import { isDbConfigured } from "@/lib/db";
import { getClientIp } from "@/lib/rate-limit";
import { dbRateLimit } from "@/lib/auth-guard";

export const dynamic = "force-dynamic";

/**
 * POST /api/customer/signup
 * Body: { name, email, password } — creates a customer account.
 * The client then signs in via NextAuth credentials provider.
 */
export async function POST(req: NextRequest) {
  if (!isDbConfigured()) {
    return NextResponse.json({ error: "Database not configured" }, { status: 503 });
  }
  const ip = getClientIp(req);
  const ipLimit = await dbRateLimit("customer-signup", ip, 5, 60_000);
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
  const signupEmail = String(body.email ?? "").trim().toLowerCase().slice(0, 160);
  if (signupEmail) {
    const emailLimit = await dbRateLimit("customer-signup-email", signupEmail, 5, 15 * 60_000);
    if (!emailLimit.allowed) {
      return NextResponse.json(
        { error: "Too many attempts — try again later" },
        { status: 429, headers: { "Retry-After": String(emailLimit.retryAfterSec) } }
      );
    }
  }
  const { customer, error } = await createCustomer(
    String(body.name ?? ""),
    String(body.email ?? ""),
    String(body.password ?? "")
  );
  if (error || !customer) {
    // 409 when the email is already registered
    const status = error?.includes("already exists") ? 409 : 400;
    return NextResponse.json({ error: error || "Signup failed" }, { status });
  }
  return NextResponse.json({ ok: true }, { status: 201 });
}
