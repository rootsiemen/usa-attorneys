/**
 * Quick star ratings — logged-in customers rate an attorney 1–5 stars
 * with a single tap (no review text). One rating per customer per
 * attorney; rating again updates the previous value.
 *
 * SERVER-ONLY (imports @libsql/client via ./db).
 */
import { getDb } from "./db";

let ensured: Promise<void> | null = null;

export function ensureRatingsTable(): Promise<void> {
  if (!ensured) {
    ensured = (async () => {
      const db = getDb();
      await db.execute(`
        CREATE TABLE IF NOT EXISTS attorney_ratings (
          id INTEGER PRIMARY KEY AUTOINCREMENT,
          attorney_slug TEXT NOT NULL,
          user_email TEXT NOT NULL,
          rating INTEGER NOT NULL,
          created_at TEXT NOT NULL DEFAULT (datetime('now')),
          UNIQUE(attorney_slug, user_email)
        )
      `);
    })();
  }
  return ensured;
}

export async function getRatingSummary(
  slug: string
): Promise<{ average: number; count: number }> {
  await ensureRatingsTable();
  const db = getDb();
  const res = await db.execute({
    sql: "SELECT AVG(rating) AS avg_r, COUNT(*) AS n FROM attorney_ratings WHERE attorney_slug = ?",
    args: [slug],
  });
  const avg = res.rows[0]?.avg_r;
  return {
    average: avg == null ? 0 : Math.round(Number(avg) * 10) / 10,
    count: Number(res.rows[0]?.n ?? 0),
  };
}

export async function getUserRating(slug: string, email: string): Promise<number> {
  if (!email) return 0;
  await ensureRatingsTable();
  const db = getDb();
  const res = await db.execute({
    sql: "SELECT rating FROM attorney_ratings WHERE attorney_slug = ? AND user_email = ? LIMIT 1",
    args: [slug, email.toLowerCase()],
  });
  return res.rows.length ? Number(res.rows[0].rating) : 0;
}

export async function upsertRating(
  slug: string,
  email: string,
  rating: number
): Promise<void> {
  await ensureRatingsTable();
  const db = getDb();
  await db.execute({
    sql: `INSERT INTO attorney_ratings (attorney_slug, user_email, rating)
          VALUES (?, ?, ?)
          ON CONFLICT(attorney_slug, user_email)
          DO UPDATE SET rating = excluded.rating, created_at = datetime('now')`,
    args: [slug, email.toLowerCase(), rating],
  });
}
