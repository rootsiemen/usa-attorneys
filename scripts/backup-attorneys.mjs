#!/usr/bin/env node
// Dump the full `attorneys` table to a dated JSON backup file.
// Usage: node scripts/backup-attorneys.mjs [outPath]
// Default outPath: ~/workspace/backups/usa-attorneys/attorneys-full-backup-YYYY-MM-DD.json
import { readFileSync, existsSync, writeFileSync, mkdirSync } from "node:fs";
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
const db = createClient({ url: process.env.TURSO_DATABASE_URL, authToken: process.env.TURSO_AUTH_TOKEN });
const date = new Date().toISOString().slice(0, 10);
const outPath = process.argv[2] || `/home/hatch/workspace/backups/usa-attorneys/attorneys-full-backup-${date}.json`;
const res = await db.execute("SELECT * FROM attorneys ORDER BY slug ASC");
mkdirSync(dirname(outPath), { recursive: true });
writeFileSync(outPath, JSON.stringify({ exported_at: new Date().toISOString(), count: res.rows.length, attorneys: res.rows }, null, 2));
console.log(JSON.stringify({ ok: true, count: res.rows.length, path: outPath }));
