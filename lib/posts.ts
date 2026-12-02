import { parse as parseYaml } from "yaml";
import { marked } from "marked";
import { PRACTICE_AREAS, ALL_STATES } from "@/lib/data";
import { POST_FILES } from "@/lib/posts-index.generated";

export interface BlogPost {
  slug: string;
  title: string;
  description: string;
  date: string; // YYYY-MM-DD
  practiceArea: string; // practice-area slug, e.g. "personal-injury-lawyer"
  practiceAreaTitle: string; // resolved display title
  state?: string; // state slug, optional
  stateName?: string; // resolved display name
  keywords: string[];
  html: string;
  readingMinutes: number;
  /** FAQ pairs (admin-panel posts only; rendered + FAQPage schema). */
  faqs?: { q: string; a: string }[];
  /** Optional <title>/OG title override (admin-panel posts only). */
  metaTitle?: string;
  /** Optional social-share image URL (admin-panel posts only). */
  ogImage?: string;
}

/**
 * Post content ships as bundled strings (lib/posts-index.generated.ts,
 * generated from content/posts/*.md) instead of runtime filesystem
 * reads. The old fs + process.cwd() approach worked on Vercel/Node but
 * silently returned nothing in Cloudflare Workers — workerd has no
 * filesystem, so fs.existsSync() was always false and every post page
 * 404'd there. Bundled content behaves identically on every runtime.
 */

/**
 * Minimal frontmatter parser (replaces gray-matter, which carries an
 * unpatched arbitrary-code-injection advisory). Only parses the leading
 * --- fenced YAML block; the body is returned untouched.
 */
function parseFrontmatter(raw: string): {
  data: Record<string, unknown>;
  content: string;
} {
  if (!raw.startsWith("---")) return { data: {}, content: raw };
  const end = raw.indexOf("\n---", 3);
  if (end === -1) return { data: {}, content: raw };
  const block = raw.slice(3, end).trim();
  const content = raw.slice(end + 4).replace(/^\r?\n/, "");
  const data = (parseYaml(block) ?? {}) as Record<string, unknown>;
  if (data.date instanceof Date)
    data.date = data.date.toISOString().slice(0, 10);
  return { data, content };
}

function parsePostFile(
  fileName: string,
  raw: string,
  opts: { withHtml?: boolean } = {}
): BlogPost | null {
  const { data, content } = parseFrontmatter(raw);

  const slug =
    (data.slug as string) || fileName.replace(/\.md$/, "");
  const practiceArea = (data.practiceArea as string) || "";
  const areaInfo = PRACTICE_AREAS.find((p) => p.slug === practiceArea);
  const stateSlug = data.state as string | undefined;
  const stateInfo = stateSlug
    ? ALL_STATES.find((s) => s.slug === stateSlug)
    : undefined;

  // Summary callers never render `html` — skip the markdown parse,
  // which is the dominant per-post CPU cost on list pages.
  const html =
    opts.withHtml === false
      ? ""
      : (marked.parse(content.trim(), { async: false }) as string);
  const wordCount = content.split(/\s+/).length;

  return {
    slug,
    title: (data.title as string) || slug,
    description: (data.description as string) || "",
    date: (data.date as string) || "2026-10-16",
    practiceArea,
    practiceAreaTitle: areaInfo ? areaInfo.shortTitle : practiceArea,
    state: stateSlug,
    stateName: stateInfo ? stateInfo.name : undefined,
    keywords: Array.isArray(data.keywords) ? data.keywords : [],
    html,
    readingMinutes: Math.max(2, Math.round(wordCount / 200)),
  };
}

// Parse once per process/isolate — the bundled content never changes
// at runtime, and several callers need the full list per request.
let cachedPosts: BlogPost[] | null = null;

function allFilePosts(): BlogPost[] {
  if (cachedPosts) return cachedPosts;
  cachedPosts = POST_FILES.map((entry) =>
    parsePostFile(entry.fileName, entry.raw)
  )
    .filter((p): p is BlogPost => p !== null)
    .sort((a, b) => (a.date < b.date ? 1 : -1));
  return cachedPosts;
}

/** All posts, newest first. */
export function getAllPosts(): BlogPost[] {
  return allFilePosts();
}

// Summary view of the file posts (html empty), parsed once per isolate.
let cachedSummaries: BlogPost[] | null = null;

function allFilePostSummaries(): BlogPost[] {
  if (cachedSummaries) return cachedSummaries;
  cachedSummaries = POST_FILES.map((entry) =>
    parsePostFile(entry.fileName, entry.raw, { withHtml: false })
  )
    .filter((p): p is BlogPost => p !== null)
    .sort((a, b) => (a.date < b.date ? 1 : -1));
  return cachedSummaries;
}

/** All file posts as summaries (metadata only, `html` empty). */
export function getAllPostSummaries(): BlogPost[] {
  return allFilePostSummaries();
}

/** All post slugs (for generateStaticParams). */
export function getAllPostSlugs(): string[] {
  return POST_FILES.map((entry) => entry.fileName.replace(/\.md$/, ""));
}

/** Single post by slug, or null. */
export function getPost(slug: string): BlogPost | null {
  // Memoized list first: callers (article metadata + body + related
  // posts) ask repeatedly per render, and the old fast path re-ran the
  // markdown parse on every single call.
  const fromList = allFilePosts().find((p) => p.slug === slug);
  if (fromList) return fromList;
  // Fallback: file named after the slug but not in the parsed list.
  const byFileName = POST_FILES.find(
    (entry) => entry.fileName === `${slug}.md`
  );
  if (byFileName) {
    const post = parsePostFile(byFileName.fileName, byFileName.raw);
    if (post && post.slug === slug) return post;
  }
  return null;
}

/**
 * All posts — file-based plus admin-panel (database) posts, newest first.
 * On a slug clash the database post wins. Falls back to file posts only
 * when the database is not configured or unreachable, so public pages
 * never break because of the DB.
 */
export async function getAllPostsMerged(): Promise<BlogPost[]> {
  const filePosts = getAllPosts();
  try {
    const { isDbConfigured } = await import("@/lib/db");
    if (!isDbConfigured()) return filePosts;
    const { getDbBlogPosts } = await import("@/lib/blog-db");
    const dbPosts = await getDbBlogPosts();
    if (dbPosts.length === 0) return filePosts;
    const dbSlugs = new Set(dbPosts.map((p) => p.slug));
    return [...dbPosts, ...filePosts.filter((p) => !dbSlugs.has(p.slug))].sort(
      (a, b) => (a.date < b.date ? 1 : -1)
    );
  } catch {
    return filePosts;
  }
}

/**
 * All posts as summaries — file-based plus database posts, newest
 * first, DB wins on slug clash. Identical ordering/fields to
 * getAllPostsMerged except `html` is empty. For list surfaces only
 * (blog index, homepage latest, related posts, sitemap).
 */
export async function getAllPostSummariesMerged(): Promise<BlogPost[]> {
  const filePosts = getAllPostSummaries();
  try {
    const { isDbConfigured } = await import("@/lib/db");
    if (!isDbConfigured()) return filePosts;
    const { getDbBlogPostSummaries } = await import("@/lib/blog-db");
    const dbPosts = await getDbBlogPostSummaries();
    if (dbPosts.length === 0) return filePosts;
    const dbSlugs = new Set(dbPosts.map((p) => p.slug));
    return [...dbPosts, ...filePosts.filter((p) => !dbSlugs.has(p.slug))].sort(
      (a, b) => (a.date < b.date ? 1 : -1)
    );
  } catch {
    return filePosts;
  }
}

/** Single post by slug — database first, then the file-based posts. */
export async function getPostMerged(slug: string): Promise<BlogPost | null> {
  try {
    const { isDbConfigured } = await import("@/lib/db");
    if (isDbConfigured()) {
      const { getDbBlogPost } = await import("@/lib/blog-db");
      const dbPost = await getDbBlogPost(slug);
      if (dbPost) return dbPost;
    }
  } catch {
    // fall through to the file-based post
  }
  return getPost(slug);
}

export function formatPostDate(iso: string): string {
  const d = new Date(iso + "T00:00:00");
  return d.toLocaleDateString("en-US", {
    month: "long",
    day: "numeric",
    year: "numeric",
  });
}
