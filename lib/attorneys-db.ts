/**
 * Attorney data access — Turso is the single source of truth.
 *
 * SERVER-ONLY: this module imports @libsql/client (via ./db) and must
 * NEVER be imported by client components. Client components should
 * import static data from "@/lib/data" only.
 */
import { getDb, type DbAttorney } from "./db";
import { cachedShared, jsonCodec } from "./cache";
import type { Attorney } from "./data";
import { isIndexableProfile } from "./profile-indexing";

/** Public attorney reads are cached in-isolate for 10 minutes. */
const TTL_MS = 10 * 60 * 1000;

function rowToAttorney(r: DbAttorney): Attorney {
  let practiceAreas: string[] = [];
  try {
    practiceAreas = JSON.parse(r.practice_areas || "[]");
  } catch {
    practiceAreas = [];
  }
  return {
    slug: r.slug,
    name: r.name,
    firm: r.firm || "",
    state: r.state,
    city: r.city,
    phone: r.phone || "",
    website: r.website || undefined,
    address: r.address || undefined,
    practiceAreas,
    yearsLicensed: r.years_licensed ?? undefined,
    bio: r.bio || undefined,
    claimed: r.claimed === 1,
    adminStars: r.admin_stars ?? 0,
  };
}

export async function getAttorneysByState(
  stateSlug: string
): Promise<Attorney[]> {
  return cachedShared(`attorneys:state:${stateSlug}`, TTL_MS, async () => {
    const db = getDb();
    const res = await db.execute({
      sql: "SELECT * FROM attorneys WHERE state = ? ORDER BY claimed DESC, name ASC",
      args: [stateSlug],
    });
    return res.rows.map((r) => rowToAttorney(r as unknown as DbAttorney));
  }, jsonCodec<Attorney[]>());
}

export async function getAttorney(
  slug: string
): Promise<Attorney | undefined> {
  return cachedShared(
    `attorneys:one:${slug}`,
    TTL_MS,
    async () => {
      const db = getDb();
      const res = await db.execute({
        sql: "SELECT * FROM attorneys WHERE slug = ? LIMIT 1",
        args: [slug],
      });
      if (res.rows.length === 0) return undefined;
      return rowToAttorney(res.rows[0] as unknown as DbAttorney);
    },
    // undefined (not found) is stored as JSON null at tier 2.
    {
      encode: (v) => JSON.stringify(v ?? null),
      decode: (s) => {
        const parsed = JSON.parse(s) as Attorney | null;
        return parsed === null ? undefined : parsed;
      },
    }
  );
}

/** All attorney slugs — for generateStaticParams. */
export async function getAllAttorneySlugs(): Promise<string[]> {
  return cachedShared("attorneys:slugs", TTL_MS, async () => {
    const db = getDb();
    const res = await db.execute("SELECT slug FROM attorneys ORDER BY slug ASC");
    return res.rows.map((r) => String(r.slug));
  }, jsonCodec<string[]>());
}

/** Total attorney count — for index pages. */
export async function getAttorneyCount(): Promise<number> {
  return cachedShared("attorneys:count", TTL_MS, async () => {
    const db = getDb();
    const res = await db.execute("SELECT COUNT(*) AS n FROM attorneys");
    return Number(res.rows[0]?.n ?? 0);
  }, jsonCodec<number>());
}

/**
 * Attorneys for a practice area. practice_areas is a JSON array column;
 * match via json_each so '"slug"' doesn't false-positive on substrings.
 *
 * Ordering matches the state pages exactly (claimed first, then A–Z by
 * name — same rule as getAttorneysByState). When `limit` is omitted, ALL
 * attorneys in the practice area are returned (practice pages list
 * everyone, like state pages do); pass a limit only for short featured
 * strips such as the homepage.
 */
export async function getAttorneysByPractice(
  practiceSlug: string,
  limit?: number
): Promise<Attorney[]> {
  return cachedShared(
    `attorneys:practice:${practiceSlug}:${limit ?? "all"}`,
    TTL_MS,
    async () => {
      const db = getDb();
      const res = await db.execute({
        sql: `SELECT a.* FROM attorneys a, json_each(a.practice_areas) j
          WHERE j.value = ? ORDER BY a.claimed DESC, a.name ASC${
            limit !== undefined ? " LIMIT ?" : ""
          }`,
        args:
          limit !== undefined ? [practiceSlug, limit] : [practiceSlug],
      });
      return res.rows.map((r) => rowToAttorney(r as unknown as DbAttorney));
    },
    jsonCodec<Attorney[]>()
  );
}

/**
 * Slugs of profiles that stay indexed (claimed, bio, or traffic-protected)
 * — for the sitemap. Sparse unclaimed no-bio profiles are excluded here
 * and carry noindex on the page itself; see lib/profile-indexing.ts.
 */
export async function getIndexableAttorneySlugs(): Promise<string[]> {
  return cachedShared("attorneys:indexable-slugs", TTL_MS, async () => {
    const db = getDb();
    const res = await db.execute(
      "SELECT slug, bio, claimed FROM attorneys ORDER BY slug ASC"
    );
    return res.rows
      .filter((r) =>
        isIndexableProfile({
          slug: String(r.slug),
          bio: r.bio ? String(r.bio) : undefined,
          claimed: r.claimed === 1,
        })
      )
      .map((r) => String(r.slug));
  }, jsonCodec<string[]>());
}
