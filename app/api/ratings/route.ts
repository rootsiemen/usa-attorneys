import { NextRequest, NextResponse } from "next/server";
import { getServerSession } from "next-auth";
import { authOptions } from "@/lib/auth";
import { getDb, isDbConfigured } from "@/lib/db";
import { checkRateLimit } from "@/lib/rate-limit";
import {
  getRatingSummary,
  getUserRating,
  upsertRating,
} from "@/lib/ratings";

export const dynamic = "force-dynamic";

/** GET /api/ratings?slug=... — average, count, and the caller's own rating. */
export async function GET(req: NextRequest) {
  if (!isDbConfigured()) {
    return NextResponse.json({ average: 0, count: 0, mine: 0 });
  }
  const slug = (new URL(req.url).searchParams.get("slug") || "")
    .trim()
    .toLowerCase()
    .slice(0, 120);
  if (!slug) {
    return NextResponse.json({ error: "Missing slug" }, { status: 400 });
  }
  try {
    const summary = await getRatingSummary(slug);
    const session = await getServerSession(authOptions);
    const mine = session?.user?.email
      ? await getUserRating(slug, session.user.email)
      : 0;
    return NextResponse.json({ ...summary, mine });
  } catch (e) {
    console.error("GET /api/ratings failed:", e);
    return NextResponse.json({ error: "Database error" }, { status: 500 });
  }
}

/**
 * POST /api/ratings — body { attorneySlug, rating (1–5) }.
 * Requires login (same rule as reviews). One rating per user per
 * attorney; posting again updates it.
 */
export async function POST(req: NextRequest) {
  const session = await getServerSession(authOptions);
  const email = (session?.user?.email || "").trim().toLowerCase().slice(0, 160);
  if (!session?.user || !email) {
    return NextResponse.json(
      { error: "Please log in to rate this attorney", loginRequired: true },
      { status: 401 }
    );
  }
  const rl = checkRateLimit(`ratings:${email}`, 10, 60_000);
  if (!rl.allowed) {
    return NextResponse.json(
      { error: "Too many requests — please wait a moment and try again" },
      { status: 429, headers: { "Retry-After": String(rl.retryAfterSec) } }
    );
  }
  if (!isDbConfigured()) {
    return NextResponse.json({ error: "Ratings are not configured yet" }, { status: 503 });
  }
  let body: Record<string, unknown>;
  try {
    body = await req.json();
  } catch {
    return NextResponse.json({ error: "Invalid JSON body" }, { status: 400 });
  }
  const slug = String(body.attorneySlug ?? "").trim().toLowerCase().slice(0, 120);
  const rating = Number(body.rating);
  if (!slug || !Number.isInteger(rating) || rating < 1 || rating > 5) {
    return NextResponse.json(
      { error: "Choose a rating from 1 to 5 stars" },
      { status: 400 }
    );
  }
  try {
    const db = getDb();
    const exists = await db.execute({
      sql: "SELECT 1 FROM attorneys WHERE slug = ? LIMIT 1",
      args: [slug],
    });
    if (exists.rows.length === 0) {
      return NextResponse.json({ error: "Attorney not found" }, { status: 404 });
    }
    await upsertRating(slug, email, rating);
    const summary = await getRatingSummary(slug);
    return NextResponse.json({ ok: true, ...summary, mine: rating });
  } catch (e) {
    console.error("POST /api/ratings failed:", e);
    return NextResponse.json({ error: "Database error" }, { status: 500 });
  }
}
