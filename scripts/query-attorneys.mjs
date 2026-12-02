#!/usr/bin/env node
// Read-only Turso queries for the daily new-attorneys run.
// Usage: node query-attorneys.mjs [counts|slugs|sample|schema]
import { readFileSync, existsSync } from "node:fs";
import { join, dirname } from "node:path";
import { fileURLToPath } from "node:url";
import { createClient } from "@libsql/client";

const ROOT = "/home/hatch/workspace/usa-attorneys-cf";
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
const db = createClient({ url: process.env.TURSO_DATABASE_URL, authToken: process.env.TURSO_AUTH_TOKEN });
const mode = process.argv[2] || "counts";

if (mode === "counts") {
  const total = await db.execute("SELECT COUNT(*) AS n FROM attorneys");
  console.log("TOTAL", total.rows[0].n);
  const r = await db.execute("SELECT state, COUNT(*) AS n FROM attorneys GROUP BY state ORDER BY n ASC");
  for (const row of r.rows) console.log(row.state, row.n);
  const p = await db.execute("SELECT j.value AS pa, COUNT(*) AS n FROM attorneys a, json_each(a.practice_areas) j GROUP BY j.value ORDER BY n ASC");
  console.log("--- practice areas ---");
  for (const row of p.rows) console.log(row.pa, row.n);
} else if (mode === "slugs") {
  const r = await db.execute("SELECT slug, name, city, state FROM attorneys ORDER BY slug ASC");
  for (const row of r.rows) console.log(`${row.slug}\t${row.name}\t${row.city}\t${row.state}`);
} else if (mode === "schema") {
  const r = await db.execute("PRAGMA table_info(attorneys)");
  for (const row of r.rows) console.log(row.name, row.type, row.notnull ? "NOTNULL" : "", row.dflt_value ?? "");
  const s = await db.execute("SELECT slug, name, firm, state, city, phone, website, address, practice_areas, years_licensed, bio, claimed, created_at FROM attorneys LIMIT 2");
  console.log(JSON.stringify(s.rows, null, 2));
} else if (mode === "sample") {
  const state = process.argv[3];
  const r = await db.execute({ sql: "SELECT slug, name, firm, city, practice_areas FROM attorneys WHERE state = ? LIMIT 5", args: [state] });
  for (const row of r.rows) console.log(JSON.stringify(row));
}
