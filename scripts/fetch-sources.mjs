// Downloads the Election Commission of India's original pages and spreadsheets
// listed in data/sources/*/manifest.json, and checks each one against its
// fingerprint (SHA-256). They are not stored on GitHub (ECI's terms say its
// content is its property), so run this after cloning to rebuild or check the data:
//
//   npm run data:fetch-sources              (everything)
//   npm run data:fetch-sources -- ge2024    (only files whose path contains "ge2024")
//
// Files already present with the right fingerprint are skipped. A file whose
// download doesn't match its fingerprint is NOT saved, and is listed at the end.
// Afterwards, make the CSV copies of the Lok Sabha spreadsheets with:
//   python scripts/convert-eci-xls.py data/sources/eci-statistical-ge2024

import { createHash } from "node:crypto";
import { existsSync, mkdirSync, readdirSync, readFileSync, writeFileSync } from "node:fs";
import path from "node:path";

const ROOT = "data/sources";
const filter = process.argv[2] ?? "";
const sha256 = (buf) => createHash("sha256").update(buf).digest("hex");
const sleep = (ms) => new Promise((r) => setTimeout(r, ms));

// Where to download a file from: ECI directly, or the Wayback Machine's copy of
// the exact original bytes ("id_" means: without the Wayback toolbar).
function downloadUrl(entry) {
  if (entry.file_url) return entry.file_url;
  if (entry.snapshot_timestamp && entry.original_url) return `https://web.archive.org/web/${entry.snapshot_timestamp}id_/${entry.original_url}`;
  return null;
}

async function download(url) {
  let lastError;
  for (let attempt = 1; attempt <= 4; attempt++) {
    try {
      const res = await fetch(url, { headers: { "User-Agent": "Mozilla/5.0 (state-karnataka data check)" } });
      if (res.ok) return Buffer.from(await res.arrayBuffer());
      lastError = new Error(`HTTP ${res.status}${res.status === 429 ? " (too many requests: wait an hour and run again)" : ""}`);
      if (res.status === 429) await sleep(60_000 * attempt); // asked to slow down
    } catch (error) {
      lastError = error;
    }
    await sleep(attempt * 10_000); // the Wayback Machine is sometimes briefly offline
  }
  throw lastError;
}

const results = { ok: 0, skipped: 0, failed: [] };
for (const folder of readdirSync(ROOT, { withFileTypes: true }).filter((d) => d.isDirectory()).map((d) => d.name)) {
  const manifestPath = path.join(ROOT, folder, "manifest.json");
  if (!existsSync(manifestPath)) continue;
  const manifest = JSON.parse(readFileSync(manifestPath, "utf8"));
  for (const entry of manifest.files) {
    const target = path.join(ROOT, folder, entry.file);
    if (!target.includes(filter)) continue;
    if (existsSync(target) && sha256(readFileSync(target)) === entry.sha256) {
      results.skipped++;
      continue;
    }
    const url = downloadUrl(entry);
    try {
      if (!url) throw new Error("no download address in the manifest");
      if (url.startsWith("https://web.archive.org/")) await sleep(3_000); // be gentle with the Wayback Machine
      const buf = await download(url);
      if (sha256(buf) !== entry.sha256) throw new Error("downloaded file does not match its fingerprint");
      mkdirSync(path.dirname(target), { recursive: true });
      writeFileSync(target, buf);
      results.ok++;
      console.log(`✅ ${target}`);
    } catch (error) {
      results.failed.push(`${target}: ${error.message}`);
      console.log(`❌ ${target}: ${error.message}`);
    }
  }
}

console.log(`\nDownloaded and verified: ${results.ok} · already present: ${results.skipped} · failed: ${results.failed.length}`);
if (results.failed.length) {
  console.log("Try again later for the failed ones (the Wayback Machine is sometimes busy):\n- " + results.failed.join("\n- "));
  process.exit(1);
}
