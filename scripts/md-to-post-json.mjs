#!/usr/bin/env node
/**
 * Convert a file-based post (content/posts/*.md) into publish-script post
 * JSON, applying exact-match text edits to the body.
 * Usage: node scripts/md-to-post-json.mjs <file.md> <edits.json> <out.json>
 * edits.json: [{ "find": "...", "replace": "..." }] — each find must occur
 * exactly once in the body or the script fails without writing output.
 * Frontmatter parsing mirrors lib/posts.ts parseFrontmatter.
 */
import { readFileSync, writeFileSync } from "node:fs";
import { parse as parseYaml } from "yaml";

const [mdPath, editsPath, outPath] = process.argv.slice(2);
if (!mdPath || !editsPath || !outPath) {
  console.error("Usage: md-to-post-json.mjs <file.md> <edits.json> <out.json>");
  process.exit(1);
}

const raw = readFileSync(mdPath, "utf8");
if (!raw.startsWith("---")) {
  console.error("No frontmatter fence");
  process.exit(1);
}
const end = raw.indexOf("\n---", 3);
if (end === -1) {
  console.error("Unterminated frontmatter");
  process.exit(1);
}
const block = raw.slice(3, end).trim();
let content = raw.slice(end + 4).replace(/^\r?\n/, "");
const data = parseYaml(block) ?? {};
if (data.date instanceof Date) data.date = data.date.toISOString().slice(0, 10);

content = content.trim();

const edits = JSON.parse(readFileSync(editsPath, "utf8"));
for (const [i, e] of edits.entries()) {
  const count = content.split(e.find).length - 1;
  if (count !== 1) {
    console.error(`Edit ${i}: find string occurs ${count} times (need exactly 1)`);
    process.exit(1);
  }
  content = content.replace(e.find, e.replace);
}

const post = {
  slug: data.slug,
  title: data.title,
  description: data.description,
  date: data.date,
  practiceArea: data.practiceArea,
  ...(data.state ? { state: data.state } : {}),
  keywords: Array.isArray(data.keywords) ? data.keywords : [],
  content,
  faqs: [],
};
writeFileSync(outPath, JSON.stringify(post, null, 2));
console.log(
  JSON.stringify({
    ok: true,
    slug: post.slug,
    title: post.title,
    date: post.date,
    practiceArea: post.practiceArea,
    keywords: post.keywords.length,
    contentLength: post.content.length,
    editsApplied: edits.length,
    wrote: outPath,
  })
);
