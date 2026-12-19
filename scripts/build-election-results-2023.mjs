// Builds public/data/karnataka-assembly-2023-results.json from the archived ECI
// results pages in data/sources/eci-wayback-2023/ (see manifest.json there).
//
// Run with: npm run data:results2023
//
// Rules this script follows:
// - Every value is copied from an ECI page. Nothing is typed in by hand.
// - Each source file is checked against the fingerprint (SHA-256) recorded in
//   manifest.json before it is read, so a changed file is caught.
// - If anything does not add up (row count, party totals, statuses), the script
//   stops with an error and writes nothing.

import { createHash } from "node:crypto";
import { readFileSync, writeFileSync } from "node:fs";
import path from "node:path";

const SOURCE_DIR = "data/sources/eci-wayback-2023";
const OUTPUT = "public/data/karnataka-assembly-2023-results.json";
const EXPECTED_SEATS = 224;

const manifest = JSON.parse(readFileSync(path.join(SOURCE_DIR, "manifest.json"), "utf8"));
const problems = [];

function readSource(entry) {
  const buf = readFileSync(path.join(SOURCE_DIR, entry.file));
  const sha = createHash("sha256").update(buf).digest("hex");
  if (sha !== entry.sha256) throw new Error(`${entry.file} has changed since it was downloaded (fingerprint mismatch)`);
  return buf.toString("utf8");
}

// Turn HTML text into plain text: decode the few entities ECI uses, tidy spaces.
function clean(html) {
  return html
    .replace(/<[^>]*>/g, " ")
    .replace(/&nbsp;/g, " ")
    .replace(/&amp;/g, "&")
    .replace(/&quot;/g, '"')
    .replace(/&#39;|&apos;/g, "'")
    .replace(/&lt;/g, "<")
    .replace(/&gt;/g, ">")
    .replace(/\s+/g, " ")
    .trim();
}

// Remove the little "i" pop-ups (party-wise tallies) that sit inside party cells,
// then unwrap the small table around each party name, so every row becomes eight
// plain cells. This runs on the whole page before rows are split apart.
function flattenPartyCells(pageHtml) {
  return pageHtml
    .replace(/<span class='tooltip-icon'[^>]*>.*?<\/span>/gs, "")
    .replace(/<div class='tooltip'>.*?<\/table>\s*<\/div>/gs, "")
    .replace(/<table><tbody><tr><td>([^<]*)<\/td>\s*<td[^>]*>\s*<\/td>\s*<\/tr><\/tbody><\/table>/g, "$1");
}

function snapshotDate(ts) {
  return `${ts.slice(0, 4)}-${ts.slice(4, 6)}-${ts.slice(6, 8)}`;
}

// --- 1. Read every constituency row from the 23 "Constituencywise Trends" pages
const results = [];
const statewisePages = manifest.files.filter((f) => f.file.startsWith("statewise"));

for (const entry of statewisePages) {
  const html = readSource(entry);
  const status = clean((html.match(/<div[^>]*id='divStatus'>(.*?)<\/div>/s) || [])[1] || "");
  if (status !== `Status Known For ${EXPECTED_SEATS} out of ${EXPECTED_SEATS} Constituencies`) {
    problems.push(`${entry.file}: unexpected status line "${status}"`);
  }

  const rows = flattenPartyCells(html).split("<tr style='font-size:12px;'>").slice(1).map((r) => r.split("</tr>")[0]);
  if (rows.length === 0) problems.push(`${entry.file}: no result rows found`);

  for (const raw of rows) {
    const cells = [...raw.matchAll(/<td[^>]*>(.*?)<\/td>/gs)].map((m) => clean(m[1]));
    if (cells.length !== 8) {
      problems.push(`${entry.file}: a row has ${cells.length} cells instead of 8: ${cells.join(" | ")}`);
      continue;
    }
    const [name, acNo, winner, winnerParty, runnerUp, runnerUpParty, margin, rowStatus] = cells;
    if (!/^\d+$/.test(acNo) || !/^\d+$/.test(margin)) {
      problems.push(`${entry.file}: row "${name}" has a non-numeric number or margin`);
      continue;
    }
    results.push({
      ac_no: Number(acNo),
      name,
      winner,
      winner_party: winnerParty,
      runner_up: runnerUp,
      runner_up_party: runnerUpParty,
      margin: Number(margin),
      status: rowStatus,
      source: "ECI results page via Wayback Machine",
      source_url: entry.snapshot_url,
      snapshot_date: snapshotDate(entry.snapshot_timestamp),
    });
  }
}

// --- 2. Checks on the rows themselves
const byNo = new Map();
for (const r of results) {
  if (byNo.has(r.ac_no)) problems.push(`Constituency ${r.ac_no} appears more than once`);
  byNo.set(r.ac_no, r);
  if (r.status !== "Result Declared") problems.push(`${r.ac_no} ${r.name}: status is "${r.status}", not "Result Declared"`);
  for (const k of ["name", "winner", "winner_party", "runner_up", "runner_up_party"]) {
    if (!r[k]) problems.push(`${r.ac_no} ${r.name}: ${k} is empty`);
  }
  if (r.margin <= 0) problems.push(`${r.ac_no} ${r.name}: margin is ${r.margin}`);
}
for (let n = 1; n <= EXPECTED_SEATS; n++) if (!byNo.has(n)) problems.push(`Constituency ${n} is missing`);
if (results.length !== EXPECTED_SEATS) problems.push(`Found ${results.length} rows, expected ${EXPECTED_SEATS}`);

// --- 3. Compare seats won per party with ECI's own party-wise page
const partyEntry = manifest.files.find((f) => f.file === "partywiseresult-S10.htm");
const partyHtml = readSource(partyEntry);
const officialTotals = {};
for (const m of partyHtml.matchAll(/<tr[^>]*>\s*<td[^>]*>([^<]+)<\/td>\s*<td[^>]*>\s*(?:<a[^>]*>)?\s*(\d+)\s*(?:<\/a>)?\s*<\/td>\s*<td[^>]*>\s*(?:<a[^>]*>)?\s*(\d+)\s*(?:<\/a>)?\s*<\/td>\s*<td[^>]*>\s*(?:<a[^>]*>)?\s*(\d+)/g)) {
  const party = clean(m[1]);
  if (party !== "Total") officialTotals[party] = Number(m[2]);
}
const ourTotals = {};
for (const r of results) ourTotals[r.winner_party] = (ourTotals[r.winner_party] || 0) + 1;
const allParties = [...new Set([...Object.keys(officialTotals), ...Object.keys(ourTotals)])].sort();
if (Object.keys(officialTotals).length === 0) problems.push("Could not read the party totals from partywiseresult-S10.htm");
for (const p of allParties) {
  if (officialTotals[p] !== ourTotals[p]) {
    problems.push(`Party totals differ for "${p}": ECI party-wise page says ${officialTotals[p] ?? 0}, constituency rows give ${ourTotals[p] ?? 0}`);
  }
}

if (problems.length) {
  console.error(`Stopped: ${problems.length} problem(s), nothing written.\n- ${problems.join("\n- ")}`);
  process.exit(1);
}

// --- 4. Write the data, sorted by constituency number
results.sort((a, b) => a.ac_no - b.ac_no);
const lastUpdated = [...new Set(manifest.files.map((f) => f.page_last_updated))];
const out = {
  title: "Karnataka Legislative Assembly election 2023: results by constituency",
  source: "ECI results page via Wayback Machine",
  source_note:
    "Counting-day results published by the Election Commission of India at results.eci.gov.in, read from copies saved by the Internet Archive Wayback Machine. ECI's pages say: \"The final data for each AC/PC will be shared in Form-20.\"",
  data_as_of: "2023-05-14",
  data_as_of_note: `Every source page says it was last updated at ${lastUpdated.join(" / ")}.`,
  generated_by: "scripts/build-election-results-2023.mjs",
  sources_manifest: `${SOURCE_DIR}/manifest.json`,
  seats_won_by_party: Object.fromEntries(Object.entries(ourTotals).sort((a, b) => b[1] - a[1])),
  results,
};
writeFileSync(OUTPUT, JSON.stringify(out, null, 2) + "\n");
console.log(`Wrote ${OUTPUT}: ${results.length} constituencies.`);
console.log("Seats won (constituency rows = ECI party-wise page):");
for (const [p, n] of Object.entries(out.seats_won_by_party)) console.log(`  ${String(n).padStart(3)}  ${p}`);
