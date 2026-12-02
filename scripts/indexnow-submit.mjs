#!/usr/bin/env node
/**
 * IndexNow submission for usaattorneys.company.
 *
 * Reads every URL from the live sitemap and submits them to IndexNow
 * (https://api.indexnow.org/SubmitUrlSet), which distributes them to
 * Bing, Yandex and the other participating engines.
 *
 * WHEN TO RUN: only AFTER the deploy that contains the IndexNow key
 * route is live. The engines verify ownership by fetching
 *   https://usaattorneys.company/367b2997e593c719d2593db0c237ce8475d1ba637216dd97.txt
 * and comparing the body with the key below, so submitting before the
 * key file is live fails verification. This script checks the key file
 * first and aborts if it does not return the key (override: --force).
 *
 * Usage:
 *   node scripts/indexnow-submit.mjs            submit all sitemap URLs
 *   node scripts/indexnow-submit.mjs --dry-run  list count, submit nothing
 */
import { readFileSync } from "node:fs";
import { fileURLToPath } from "node:url";
import { dirname, join } from "node:path";

const HOST = "usaattorneys.company";
const SITEMAP_URL = `https://${HOST}/sitemap.xml`;
const ENDPOINT = "https://api.indexnow.org/SubmitUrlSet";
const BATCH_SIZE = 10000; // IndexNow per-request URL limit

const root = join(dirname(fileURLToPath(import.meta.url)), "..");
const libSource = readFileSync(join(root, "lib", "indexnow.ts"), "utf8");
const match = libSource.match(/INDEXNOW_KEY\s*=\s*"([0-9a-f]{32,128})"/);
if (!match) {
  console.error("Could not read INDEXNOW_KEY from lib/indexnow.ts");
  process.exit(1);
}
const KEY = match[1];
const KEY_LOCATION = `https://${HOST}/${KEY}.txt`;

const dryRun = process.argv.includes("--dry-run");
const force = process.argv.includes("--force");

async function main() {
  if (!dryRun && !force) {
    const res = await fetch(KEY_LOCATION);
    const body = (await res.text()).trim();
    if (!res.ok || body !== KEY) {
      console.error(
        `Key file check failed: GET ${KEY_LOCATION} -> ${res.status}, ` +
          `body does not match the key. Deploy the key route first, ` +
          `or re-run with --force to submit anyway.`
      );
      process.exit(1);
    }
    console.log(`Key file verified live at ${KEY_LOCATION}`);
  }

  const smRes = await fetch(SITEMAP_URL);
  if (!smRes.ok) {
    console.error(`Sitemap fetch failed: ${smRes.status}`);
    process.exit(1);
  }
  const xml = await smRes.text();
  const urls = [...xml.matchAll(/<loc>([^<]+)<\/loc>/g)].map((m) => m[1]);
  console.log(`Sitemap: ${urls.length} URLs`);
  if (dryRun) {
    console.log("Dry run — nothing submitted.");
    return;
  }

  for (let i = 0; i < urls.length; i += BATCH_SIZE) {
    const batch = urls.slice(i, i + BATCH_SIZE);
    const res = await fetch(ENDPOINT, {
      method: "POST",
      headers: { "Content-Type": "application/json; charset=utf-8" },
      body: JSON.stringify({
        host: HOST,
        key: KEY,
        keyLocation: KEY_LOCATION,
        urlList: batch,
      }),
    });
    // 200 = received, 202 = accepted (key validation in progress)
    console.log(
      `Batch ${i / BATCH_SIZE + 1}: ${batch.length} URLs -> HTTP ${res.status}`
    );
    if (res.status !== 200 && res.status !== 202) {
      console.error(await res.text());
      process.exit(1);
    }
  }
  console.log("Done.");
}

main().catch((e) => {
  console.error(e);
  process.exit(1);
});
