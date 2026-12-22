import type { MetadataRoute } from "next";
import {
  SITE_URL,
  ALL_STATES,
  PRACTICE_AREAS
} from "@/lib/data";
import {
  getIndexableAttorneySlugs,
} from "@/lib/attorneys-db";
import { getAllPostSummariesMerged } from "@/lib/posts";
import { TOOLS } from "@/lib/tools";
import { cachedShared } from "@/lib/cache";

export const dynamic = "force-dynamic";

/**
 * The sitemap holds ~1,000 URLs and was rebuilt from scratch on EVERY
 * request (force-dynamic): a full attorney-slug scan plus a full blog
 * merge per hit, and crawlers hit it constantly. The built entries are
 * now cached for an hour (in-isolate + Cloudflare Cache API), so a
 * sitemap hit is a cache read instead of a rebuild. New pages appear
 * within the hour — the same freshness the ISR pages already use.
 */
const SITEMAP_TTL_MS = 60 * 60 * 1000;

export default async function sitemap(): Promise<MetadataRoute.Sitemap> {
  return cachedShared("sitemap:entries", SITEMAP_TTL_MS, buildSitemap, {
    encode: (entries) => JSON.stringify(entries),
    decode: (raw) =>
      (JSON.parse(raw) as MetadataRoute.Sitemap).map((e) => ({
        ...e,
        lastModified: e.lastModified ? new Date(e.lastModified) : undefined,
      })),
  });
}

async function buildSitemap(): Promise<MetadataRoute.Sitemap> {
  const staticPages = [
    "",
    "/attorneys",
    "/about",
    "/contact",
    "/privacy-policy",
    "/terms",
    "/editorial-policy",
    "/list-your-firm",
    "/blog",
    "/tools",
    "/data/attorney-density-by-state",
    "/data/settlement-ranges",
  ];

  const urls: MetadataRoute.Sitemap = staticPages.map((p) => ({
    url: `${SITE_URL}${p}`,
    lastModified: new Date("2026-10-16"),
    changeFrequency: p === "" || p === "/blog" ? "weekly" : "monthly",
    priority: p === "" ? 1 : 0.8,
  }));

  for (const s of ALL_STATES) {
    urls.push({
      url: `${SITE_URL}/attorneys/${s.slug}`,
      lastModified: new Date("2026-10-16"),
      changeFrequency: "monthly",
      priority: 0.9,
    });
  }

  for (const p of PRACTICE_AREAS) {
    urls.push({
      url: `${SITE_URL}/${p.slug}`,
      lastModified: new Date("2026-10-16"),
      changeFrequency: "monthly",
      priority: 0.9,
    });
  }

  for (const t of TOOLS) {
    urls.push({
      url: `${SITE_URL}/tools/${t.slug}`,
      lastModified: new Date("2026-11-05"),
      changeFrequency: "monthly",
      priority: 0.9,
    });
  }

  const [attorneySlugs, posts] = await Promise.all([
    getIndexableAttorneySlugs(),
    getAllPostSummariesMerged(),
  ]);

  for (const slug of attorneySlugs) {
    urls.push({
      url: `${SITE_URL}/attorney/${slug}`,
      lastModified: new Date("2026-10-17"),
      changeFrequency: "monthly",
      priority: 0.8,
    });
  }

  for (const post of posts) {
    urls.push({
      url: `${SITE_URL}/blog/${post.slug}`,
      lastModified: new Date(post.date),
      changeFrequency: "weekly",
      priority: 0.7,
    });
  }

  return urls;
}
