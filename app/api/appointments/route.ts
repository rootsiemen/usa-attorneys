import { NextRequest, NextResponse } from "next/server";
import { getDb, isDbConfigured } from "@/lib/db";
import { checkRateLimit } from "@/lib/rate-limit";
import { createAppointment } from "@/lib/appointments";

export const dynamic = "force-dynamic";

function clean(v: unknown, max: number): string {
  return String(v ?? "").trim().slice(0, max);
}

/**
 * POST /api/appointments — public booking request from an attorney
 * profile. Body: { attorneySlug, name, email, phone, date, time, message }.
 * Lands as "pending" for the admin panel.
 */
export async function POST(req: NextRequest) {
  if (!isDbConfigured()) {
    return NextResponse.json(
      { error: "Appointments are not configured yet — please call the firm instead" },
      { status: 503 }
    );
  }
  let body: Record<string, unknown>;
  try {
    body = await req.json();
  } catch {
    return NextResponse.json({ error: "Invalid JSON body" }, { status: 400 });
  }
  const attorneySlug = clean(body.attorneySlug, 120).toLowerCase();
  const name = clean(body.name, 80);
  const email = clean(body.email, 160).toLowerCase();
  const phone = clean(body.phone, 40);
  const date = clean(body.date, 10);
  const time = clean(body.time, 20);
  const message = clean(body.message, 1000);

  if (!attorneySlug) {
    return NextResponse.json({ error: "Missing attorney" }, { status: 400 });
  }
  if (!name) {
    return NextResponse.json({ error: "Your name is required" }, { status: 400 });
  }
  if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
    return NextResponse.json({ error: "Enter a valid email address" }, { status: 400 });
  }
  if (date && !/^\d{4}-\d{2}-\d{2}$/.test(date)) {
    return NextResponse.json({ error: "Pick a valid date" }, { status: 400 });
  }
  const rl = checkRateLimit(`appointments:${email}`, 5, 3_600_000);
  if (!rl.allowed) {
    return NextResponse.json(
      { error: "Too many requests — please try again later" },
      { status: 429, headers: { "Retry-After": String(rl.retryAfterSec) } }
    );
  }
  try {
    const db = getDb();
    const exists = await db.execute({
      sql: "SELECT 1 FROM attorneys WHERE slug = ? LIMIT 1",
      args: [attorneySlug],
    });
    if (exists.rows.length === 0) {
      return NextResponse.json({ error: "Attorney not found" }, { status: 404 });
    }
    await createAppointment({
      attorneySlug,
      visitorName: name,
      visitorEmail: email,
      visitorPhone: phone,
      preferredDate: date,
      preferredTime: time,
      message,
    });
    return NextResponse.json({ ok: true }, { status: 201 });
  } catch (e) {
    console.error("POST /api/appointments failed:", e);
    return NextResponse.json({ error: "Database error" }, { status: 500 });
  }
}
