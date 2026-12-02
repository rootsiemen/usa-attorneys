#!/usr/bin/env node
/**
 * Read helper for the Turso blog_posts table (companion to publish-via-db.mjs).
 * Usage:
 *   node scripts/read-post.mjs --search <pattern>   list slug/title where slug or title LIKE %pattern%
 *   node scripts/read-post.mjs --list               list all posts (slug, title, practice_area, state)
 *   node scripts/read-post.mjs --get <slug> <out>   write full post JSON (publish-script shape) to <out>
 * Credentials from env or ./.env.local. Token is never printed.
 */
import { readFileSync, existsSync, writeFileSync } from "node:fs";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";
import { createClient } from "@libsql/client";

const ROOT = join(dirname(fileURLToPath(import.meta.url)), "..");

function loadEnvLocal() {
  const path = join(ROOT, ".env.local");
  if (!existsSync(path)) return;
  for (const line of readFileSync(path, "utf8").split(/\r?\n/)) {
    const t = line.trim();
    if (!t || t.startsWith("#")) continue;
    const eq = t.indexOf("=");
    if (eq === -1) continue;
    const key = t.slice(0, eq).trim();
    let value = t.slice(eq + 1).trim();
    if (
      (value.startsWith('"') && value.endsWith('"')) ||
      (value.startsWith("'") && value.endsWith("'"))
    ) {
      value = value.slice(1, -1);
    }
    if (key && process.env[key] === undefined) process.env[key] = value;
  }
}
loadEnvLocal();

const url = process.env.TURSO_DATABASE_URL;
const authToken = process.env.TURSO_AUTH_TOKEN;
if (!url || !authToken) {
  console.error("Database not configured");
  process.exit(1);
}

function parseJson(v, fallback) {
  try {
    const p = JSON.parse(v ?? "");
    return p ?? fallback;
  } catch {
    return fallback;
  }
}

async function main() {
  const [mode, a, b] = process.argv.slice(2);
  const db = createClient({ url, authToken });

  if (mode === "--search") {
    const res = await db.execute({
      sql: "SELECT slug, title, practice_area, state, date FROM blog_posts WHERE slug LIKE ? OR title LIKE ? ORDER BY slug",
      args: [`%${a}%`, `%${a}%`],
    });
    for (const r of res.rows) {
      console.log(
        JSON.stringify({
          slug: r.slug,
          title: r.title,
          practiceArea: r.practice_area,
          state: r.state,
          date: r.date,
        })
      );
    }
    console.log(`-- ${res.rows.length} match(es)`);
    return;
  }

  if (mode === "--list") {
    const res = await db.execute(
      "SELECT slug, title, practice_area, state, date FROM blog_posts ORDER BY slug"
    );
    for (const r of res.rows) {
      console.log(
        JSON.stringify({
          slug: r.slug,
          title: r.title,
          practiceArea: r.practice_area,
          state: r.state,
          date: r.date,
        })
      );
    }
    console.log(`-- ${res.rows.length} post(s)`);
    return;
  }

  if (mode === "--get") {
    const res = await db.execute({
      sql: "SELECT * FROM blog_posts WHERE slug = ? LIMIT 1",
      args: [a],
    });
    if (res.rows.length === 0) {
      console.error(`No post with slug: ${a}`);
      process.exit(1);
    }
    const r = res.rows[0];
    const post = {
      slug: r.slug,
      title: r.title,
      description: r.description,
      date: r.date,
      practiceArea: r.practice_area,
      ...(r.state ? { state: r.state } : {}),
      keywords: parseJson(r.keywords, []),
      content: r.content,
      faqs: parseJson(r.faqs, []),
      ...(r.meta_title ? { metaTitle: r.meta_title } : {}),
      ...(r.og_image ? { ogImage: r.og_image } : {}),
    };
    writeFileSync(b, JSON.stringify(post, null, 2));
    console.log(
      JSON.stringify({
        ok: true,
        slug: post.slug,
        contentLength: post.content.length,
        faqCount: post.faqs.length,
        wrote: b,
      })
    );
    return;
  }

  console.error("Usage: read-post.mjs --search <pattern> | --list | --get <slug> <out>");
  process.exit(1);
}

main().catch((e) => {
  console.error(e instanceof Error ? e.message : String(e));
  process.exit(1);
});
