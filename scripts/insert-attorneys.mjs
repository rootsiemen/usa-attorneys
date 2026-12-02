#!/usr/bin/env node
/**
 * Insert NEW attorneys into the Turso `attorneys` table (USA Attorneys).
 * Usage: node scripts/insert-attorneys.mjs <candidates.json>
 *
 * candidates.json: array of
 *   { slug, name, firm, state, city, phone, website, address,
 *     practice_areas: ["slug", ...], years_licensed: number|null,
 *     bio, sources: [url, ...] }
 *
 * - Validates state + practice slugs against lib/data.ts
 * - Dedupes: skips any slug already in DB and any (name, city) already in DB
 * - Inserts the rest with claimed=0, created_at=now (ISO)
 * - Prints one JSON line per candidate: {slug, status: inserted|skipped-duplicate|skipped-invalid, reason?}
 * - Exit 0 even when some skipped; exit 1 only on DB/env failure.
 */
import { readFileSync, existsSync } from "node:fs";
import { join, dirname } from "node:path";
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
    if ((value.startsWith('"') && value.endsWith('"')) || (value.startsWith("'") && value.endsWith("'"))) value = value.slice(1, -1);
    if (key && process.env[key] === undefined) process.env[key] = value;
  }
}
loadEnvLocal();

const url = process.env.TURSO_DATABASE_URL;
const authToken = process.env.TURSO_AUTH_TOKEN;
if (!url || !authToken) {
  console.log(JSON.stringify({ ok: false, error: "TURSO_DATABASE_URL/TURSO_AUTH_TOKEN missing" }));
  process.exit(1);
}

function slugsFromBlock(text, startMarker, endMarkers) {
  const start = text.indexOf(startMarker);
  if (start === -1) return [];
  let end = text.length;
  for (const marker of endMarkers) {
    const i = text.indexOf(marker, start + startMarker.length);
    if (i !== -1 && i < end) end = i;
  }
  return [...text.slice(start, end).matchAll(/slug:\s*"([^"]+)"/g)].map((m) => m[1]);
}

const dataTs = readFileSync(join(ROOT, "lib", "data.ts"), "utf8");
const PRACTICE_SLUGS = new Set(slugsFromBlock(dataTs, "export const PRACTICE_AREAS", ["\nexport "]));
const STATE_SLUGS = new Set([
  ...slugsFromBlock(dataTs, "export const STATES:", ["export const STATES_2"]),
  ...slugsFromBlock(dataTs, "export const STATES_2:", ["export const STATE_FAQ_SETS"]),
]);

const file = process.argv[2];
if (!file) {
  console.log(JSON.stringify({ ok: false, error: "Usage: insert-attorneys.mjs <candidates.json>" }));
  process.exit(1);
}
let candidates;
try {
  candidates = JSON.parse(readFileSync(file, "utf8"));
} catch (e) {
  console.log(JSON.stringify({ ok: false, error: `Cannot read ${file}: ${e.message}` }));
  process.exit(1);
}
if (!Array.isArray(candidates)) {
  console.log(JSON.stringify({ ok: false, error: "candidates.json must be a JSON array" }));
  process.exit(1);
}

const db = createClient({ url, authToken });
const existing = await db.execute("SELECT slug, lower(name) AS lname, lower(city) AS lcity FROM attorneys");
const existingSlugs = new Set(existing.rows.map((r) => r.slug));
const existingNameCity = new Set(existing.rows.map((r) => `${r.lname}|${r.lcity}`));

const now = new Date().toISOString();
let inserted = 0;
for (const c of candidates) {
  const slug = String(c.slug ?? "").trim().toLowerCase();
  const name = String(c.name ?? "").trim();
  const city = String(c.city ?? "").trim();
  const state = String(c.state ?? "").trim().toLowerCase();
  const areas = Array.isArray(c.practice_areas) ? c.practice_areas.map((a) => String(a).trim()) : [];
  const fail = (reason) => console.log(JSON.stringify({ slug, name, status: "skipped", reason }));
  if (!/^[a-z0-9]+(?:-[a-z0-9]+)*$/.test(slug)) { fail("bad slug format"); continue; }
  if (!name || !city) { fail("name/city required"); continue; }
  if (!STATE_SLUGS.has(state)) { fail(`unknown state slug: ${state}`); continue; }
  if (areas.length === 0 || !areas.every((a) => PRACTICE_SLUGS.has(a))) { fail("invalid/empty practice_areas"); continue; }
  if (existingSlugs.has(slug)) { fail("duplicate slug in DB"); continue; }
  if (existingNameCity.has(`${name.toLowerCase()}|${city.toLowerCase()}`)) { fail("duplicate name+city in DB"); continue; }
  const years = c.years_licensed == null ? null : Number(c.years_licensed);
  if (years !== null && (!Number.isInteger(years) || years < 0 || years > 80)) { fail("bad years_licensed"); continue; }
  try {
    await db.execute({
      sql: `INSERT INTO attorneys (slug, name, firm, state, city, phone, website, address, practice_areas, years_licensed, bio, claimed, created_at)
            VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, 0, ?)`,
      args: [
        slug,
        name,
        String(c.firm ?? "").trim(),
        state,
        city,
        String(c.phone ?? "").trim(),
        String(c.website ?? "").trim(),
        String(c.address ?? "").trim(),
        JSON.stringify(areas),
        years,
        String(c.bio ?? "").trim(),
        now,
      ],
    });
  } catch (e) {
    fail(`insert error: ${e.message}`);
    continue;
  }
  existingSlugs.add(slug);
  existingNameCity.add(`${name.toLowerCase()}|${city.toLowerCase()}`);
  inserted++;
  console.log(JSON.stringify({ slug, name, status: "inserted" }));
}
const total = await db.execute("SELECT COUNT(*) AS n FROM attorneys");
console.log(JSON.stringify({ ok: true, inserted, total: total.rows[0].n }));
