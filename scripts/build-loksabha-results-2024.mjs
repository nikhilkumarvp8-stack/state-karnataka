// Builds public/data/karnataka-loksabha-2024-results.json: the 2024 Lok Sabha
// result for each of Karnataka's 28 seats.
//
// Run with: npm run data:loksabha2024
// (If ECI's spreadsheets are downloaded again, first run
//  python scripts/convert-eci-xls.py data/sources/eci-statistical-ge2024)
//
// Main source: ECI's official Statistical Report for the 2024 Lok Sabha election
// (data/sources/eci-statistical-ge2024; CSV copies in its csv/ folder):
//   4  List of Successful Candidate   winner, runner-up, votes, margin, valid votes
//   33 Constituency Wise Detailed Result   every candidate's votes (to check 4)
//   7  Constituency Wise Summary      seat numbers and names, contestant counts
//   3  List of Political Parties      full party names for the short codes
//   1  Schedule                       counting date
// Cross-check: ECI's counting-day results pages saved by the Wayback Machine
// (data/sources/eci-wayback-ge2024).
//
// Every value is copied from those files. If any check fails, nothing is written.

import { createHash } from "node:crypto";
import { readFileSync, writeFileSync, existsSync } from "node:fs";
import path from "node:path";

const STAT_DIR = "data/sources/eci-statistical-ge2024";
const WAYBACK_DIR = "data/sources/eci-wayback-ge2024";
const MAP_FILE = "public/data/karnataka-loksabha.geojson";
const OUTPUT = "public/data/karnataka-loksabha-2024-results.json";
const STATE = "Karnataka";
const SEATS = 28;

const problems = [];
const fail = (msg) => problems.push(msg);
const sha256 = (buf) => createHash("sha256").update(buf).digest("hex");
const simple = (s) => String(s).toLowerCase().replace(/[^a-z]/g, "");

// --- Read the CSV copies, after checking they really came from the originals ---
const manifest = JSON.parse(readFileSync(path.join(STAT_DIR, "manifest.json"), "utf8"));
const conversions = JSON.parse(readFileSync(path.join(STAT_DIR, "csv", "conversions.json"), "utf8")).conversions;

function parseCsv(text) {
  const rows = [];
  let row = [];
  let field = "";
  let quoted = false;
  for (let i = 0; i < text.length; i++) {
    const ch = text[i];
    if (quoted) {
      if (ch === '"' && text[i + 1] === '"') {
        field += '"';
        i++;
      } else if (ch === '"') quoted = false;
      else field += ch;
    } else if (ch === '"') quoted = true;
    else if (ch === ",") {
      row.push(field);
      field = "";
    } else if (ch === "\n") {
      row.push(field);
      rows.push(row);
      row = [];
      field = "";
    } else field += ch;
  }
  if (field || row.length) rows.push([...row, field]);
  return rows.map((r) => r.map((c) => c.trim()));
}

function readReport(original) {
  const file = manifest.files.find((f) => f.file === original);
  const conv = conversions.find((c) => c.original === original);
  if (!file || !conv) throw new Error(`${original} is missing from manifest.json or csv/conversions.json`);
  if (sha256(readFileSync(path.join(STAT_DIR, original))) !== file.sha256) throw new Error(`${original} has changed since it was downloaded`);
  if (conv.original_sha256 !== file.sha256) throw new Error(`csv copy of ${original} was made from a different file`);
  const csvBuf = readFileSync(path.join(STAT_DIR, conv.csv));
  if (sha256(csvBuf) !== conv.csv_sha256) throw new Error(`${conv.csv} has changed since it was converted`);
  return { rows: parseCsv(csvBuf.toString("utf8")), url: file.file_url, title: file.title };
}

const num = (s) => {
  if (!/^\d+$/.test(String(s))) fail(`expected a whole number, found "${s}"`);
  return Number(s);
};

const winners = readReport("4-List-Of-Successful-Candidate.xls");
const detailed = readReport("33-Constituency-Wise-Detailed-Result.xls");
const summary = readReport("7-Constituency-(PC)-Wise-Summary.xls");
const parties = readReport("3-List-Of-Political-Parties-Participated.xlsx");
const schedule = readReport("1-The-Schedule-of-GE-to-Lok-Sabha.xls");

// Check each sheet still has the columns this script expects.
function expectHeader(report, rowText, label) {
  if (!report.rows.some((r) => r.join("|").replace(/\s+/g, " ").startsWith(rowText))) {
    throw new Error(`${label}: header row "${rowText}" not found — the file layout has changed`);
  }
}
expectHeader(winners, "SL. NO.|State|Const No.|Constituency|Constituency Type|Total Valid Votes|Winner Name|Social Category|Gender|Party|Party Symbol|Vote Secured|Runner Up Name|Social Category|Gender|Party|Party Symbol|Vote Secured|Margin", "File 4");
expectHeader(detailed, "State Name|PC Name|Candidate Name|Gender|Age|Category|Party Name|Party Symbol|Total Votes Polled In The Constituency|Valid Votes|General|Postal|Total", "File 33");
expectHeader(summary, "PC No|PC Name|No Of AC Segments|PS|Total Electors|Avg. No. of Electors Per PS|Nominations|Contestants", "File 7");
expectHeader(parties, "Sr. No.|PARTY TYPE|ABBREVIATION|PARTY SYMBOL|PARTY NAME", "File 3");

// Full party names: short code -> name, from file 3
const partyName = new Map();
for (const r of parties.rows) if (/^\d+$/.test(r[0]) && r[2]) partyName.set(r[2], r[4]);
// The list holds registered parties; independents are not a party, so ECI's own
// abbreviations list (1A) is used for "IND" if needed.
const abbreviations = readReport("1A-Other-Abbreviations-And-Description.xlsx");
for (const r of abbreviations.rows) if (r[0] === "IND" && r[1]) partyName.set("IND", r[1]);
const fullParty = (code) => {
  if (!partyName.has(code)) fail(`party code "${code}" is not in ECI's party list`);
  return partyName.get(code) ?? null;
};

// Counting date, from file 1 (every phase was counted on the same day)
const countingDates = new Set(schedule.rows.filter((r) => /^\d+$/.test(r[0]) && /\d{4}$/.test(r[4] || "")).map((r) => r[4]));
if (countingDates.size !== 1) fail(`expected one counting date in the schedule, found: ${[...countingDates].join(", ")}`);
const [countingDateText] = countingDates;
const MONTHS = { Jan: "01", Feb: "02", Mar: "03", Apr: "04", May: "05", Jun: "06", Jul: "07", Aug: "08", Sep: "09", Oct: "10", Nov: "11", Dec: "12" };
const dm = String(countingDateText).match(/^(\d{2}) ([A-Z][a-z]{2}) (\d{4})$/);
const countingDate = dm ? `${dm[3]}-${MONTHS[dm[2]]}-${dm[1]}` : null;
if (!countingDate) fail(`counting date "${countingDateText}" not understood`);

// Seat numbers and names from file 7 (rows after the "Karnataka" heading)
const summaryRows = [];
{
  const at = summary.rows.findIndex((r) => r[0] === STATE && !r[1]);
  for (let i = at + 1; i < summary.rows.length && /^\d+$/.test(summary.rows[i][0]); i++) summaryRows.push(summary.rows[i]);
}

// --- Build one result per seat from file 4 ------------------------------------
const results = [];
for (const r of winners.rows.filter((x) => x[1] === STATE)) {
  const [, , pcNo, name, type, valid, wName, , , wParty, , wVotes, rName, , , rParty, , rVotes, margin] = r;
  results.push({
    pc_no: num(pcNo),
    name,
    reserved: type === "GEN" ? null : type,
    winner: wName,
    winner_party: fullParty(wParty),
    winner_party_short: wParty,
    winner_votes: num(wVotes),
    runner_up: rName,
    runner_up_party: fullParty(rParty),
    runner_up_party_short: rParty,
    runner_up_votes: num(rVotes),
    margin: num(margin),
    total_valid_votes: num(valid),
    source: "ECI Statistical Report, General Election to Lok Sabha 2024",
    source_url: winners.url,
    cross_checked_with: [detailed.url],
  });
}

// --- Checks --------------------------------------------------------------------
const numbers = results.map((r) => r.pc_no).sort((a, b) => a - b);
if (results.length !== SEATS) fail(`file 4 has ${results.length} ${STATE} seats, expected ${SEATS}`);
for (let n = 1; n <= SEATS; n++) if (!numbers.includes(n)) fail(`seat ${n} is missing`);
if (new Set(numbers).size !== numbers.length) fail("a seat number appears twice");

const candidatesByPc = new Map();
for (const r of detailed.rows.filter((x) => x[0] === STATE)) {
  const list = candidatesByPc.get(r[1]) ?? [];
  list.push({ name: r[2], party: r[6], valid: num(r[9]), total: num(r[12]) });
  candidatesByPc.set(r[1], list);
}

for (const r of results) {
  const label = `${r.pc_no} ${r.name}`;
  if (r.winner_votes - r.runner_up_votes !== r.margin) fail(`${label}: margin ${r.margin} is not ${r.winner_votes} - ${r.runner_up_votes}`);
  if (r.margin <= 0) fail(`${label}: margin is not above 0`);
  if (r.winner_votes > r.total_valid_votes) fail(`${label}: winner has more votes than the total valid votes`);

  // File 7: same number and name
  const s = summaryRows.find((x) => Number(x[0]) === r.pc_no);
  if (!s || s[1] !== r.name) fail(`${label}: file 7 has "${s?.[1]}" for this number`);

  // File 33: every candidate's votes in this seat
  const all = candidatesByPc.get(r.name);
  if (!all) {
    fail(`${label}: not found in file 33`);
    continue;
  }
  const people = all.filter((c) => c.party !== "NOTA").sort((a, b) => b.total - a.total);
  const [first, second] = people;
  if (first.name !== r.winner || first.party !== r.winner_party_short || first.total !== r.winner_votes) fail(`${label}: file 33's top candidate (${first.name}, ${first.party}, ${first.total}) differs from file 4`);
  if (second.name !== r.runner_up || second.party !== r.runner_up_party_short || second.total !== r.runner_up_votes) fail(`${label}: file 33's second candidate (${second.name}, ${second.party}, ${second.total}) differs from file 4`);
  if (second.total === first.total) fail(`${label}: tie for first place`);
  const sumWithoutNota = people.reduce((t, c) => t + c.total, 0);
  if (sumWithoutNota !== r.total_valid_votes) fail(`${label}: candidates' votes add up to ${sumWithoutNota}, not the ${r.total_valid_votes} valid votes`);
  if (!all.every((c) => c.valid === r.total_valid_votes)) fail(`${label}: file 33's valid-votes column differs from file 4`);
  if (s && Number(s[7]) !== people.length) fail(`${label}: file 7 says ${s[7]} contestants, file 33 lists ${people.length}`);
}

// --- Cross-check with ECI's counting-day pages (Wayback Machine) ---------------
// These were saved at different moments; a page saved before counting finished
// can show earlier figures. Pages whose "Last Updated" is the final update must
// agree exactly; others are reported, not used.
const crossCheck = [];
const wbManifestPath = path.join(WAYBACK_DIR, "manifest.json");
if (existsSync(wbManifestPath)) {
  const wb = JSON.parse(readFileSync(wbManifestPath, "utf8"));
  for (const r of results) {
    const entry = wb.files.find((f) => f.file === `candidateswise-S10${r.pc_no}.htm`);
    if (!entry) {
      crossCheck.push({ pc_no: r.pc_no, result: "no usable saved copy" });
      continue;
    }
    const buf = readFileSync(path.join(WAYBACK_DIR, entry.file));
    if (sha256(buf) !== entry.sha256) throw new Error(`${entry.file} has changed since it was downloaded`);
    const text = buf.toString("utf8").replace(/<(script|style)[^>]*>[\s\S]*?<\/\1>/gi, "").replace(/<[^>]+>/g, "\n").replace(/&amp;/g, "&");
    const t = text.split("\n").map((x) => x.replace(/\s+/g, " ").trim()).filter(Boolean);
    const i = t.findIndex((x, k) => x === "won" && /^\(\s*\+\s*\d+\)$/.test(t[k + 2] || ""));
    const page = i < 0 ? null : { votes: Number(t[i + 1]), margin: Number(t[i + 2].replace(/\D/g, "")), name: t[i + 3], party: t[i + 4] };
    const matches = page && simple(page.name) === simple(r.winner) && page.party === r.winner_party && page.votes === r.winner_votes && page.margin === r.margin;
    const final = entry.page_last_updated === wb.final_update;
    if (final && !matches) fail(`${r.pc_no} ${r.name}: ECI's final counting-day page differs (${JSON.stringify(page)})`);
    crossCheck.push({ pc_no: r.pc_no, result: matches ? "matches" : final ? "DIFFERS" : "saved before counting finished", page_last_updated: entry.page_last_updated, snapshot_url: entry.snapshot_url });
    if (matches) r.cross_checked_with.push(entry.snapshot_url);
  }
}

// --- Seats per party vs ECI's party-wise counting page --------------------------
{
  const wb = existsSync(wbManifestPath) ? JSON.parse(readFileSync(wbManifestPath, "utf8")) : null;
  const entry = wb?.files.find((f) => f.file === "partywiseresult-S10.htm");
  if (!entry) fail("ECI party-wise counting page (partywiseresult-S10.htm) is missing");
  else {
    const buf = readFileSync(path.join(WAYBACK_DIR, entry.file));
    if (sha256(buf) !== entry.sha256) throw new Error(`${entry.file} has changed since it was downloaded`);
    const t = buf.toString("utf8").replace(/<(script|style)[^>]*>[\s\S]*?<\/\1>/gi, "").replace(/<[^>]+>/g, "\n").split("\n").map((x) => x.replace(/\s+/g, " ").trim()).filter(Boolean);
    const pageWon = {};
    // Table: "Party | Won | Leading | Total" heading, then "Name - CODE | won | leading | total"
    // rows, then a "Total" row.
    const head = t.findIndex((x, k) => x === "Party" && t[k + 1] === "Won" && t[k + 2] === "Leading" && t[k + 3] === "Total");
    for (let i = head + 4; head >= 0 && i < t.length && t[i] !== "Total"; i += 4) {
      const m = t[i].match(/ - ([A-Z()0-9]+)$/);
      if (!m || !/^\d+$/.test(t[i + 1])) {
        fail(`party-wise page: unexpected row "${t[i]}"`);
        break;
      }
      pageWon[m[1]] = Number(t[i + 1]);
    }
    const ourWon = {};
    for (const r of results) ourWon[r.winner_party_short] = (ourWon[r.winner_party_short] ?? 0) + 1;
    const keys = [...new Set([...Object.keys(pageWon), ...Object.keys(ourWon)])];
    if (keys.length === 0) fail("could not read seats per party from the party-wise page");
    for (const k of keys) if (pageWon[k] !== ourWon[k]) fail(`seats won by ${k}: ECI party-wise page says ${pageWon[k] ?? 0}, report gives ${ourWon[k] ?? 0}`);
    if (!problems.length) console.log("Seats per party match ECI's party-wise counting page:", JSON.stringify(pageWon));
  }
}

// --- Compare with the map -----------------------------------------------------
const mapSeats = JSON.parse(readFileSync(MAP_FILE, "utf8")).features.map((f) => f.properties);
const nameDifferences = [];
for (const r of results) {
  const m = mapSeats.find((p) => p.pc_no === r.pc_no);
  if (!m) fail(`${r.pc_no} ${r.name}: not on the map`);
  else if (simple(m.name) !== simple(r.name)) nameDifferences.push(`${r.pc_no}: map "${m.name}", ECI "${r.name}"`);
}

if (problems.length) {
  console.error(`Stopped: ${problems.length} problem(s), nothing written.\n- ${problems.join("\n- ")}`);
  process.exit(1);
}

results.sort((a, b) => a.pc_no - b.pc_no);
const seatsWon = {};
for (const r of results) seatsWon[r.winner_party] = (seatsWon[r.winner_party] ?? 0) + 1;
writeFileSync(
  OUTPUT,
  JSON.stringify(
    {
      title: "Lok Sabha general election 2024: Karnataka results by constituency",
      source: "ECI Statistical Report, General Election to Lok Sabha 2024",
      source_page: manifest.report_page,
      source_note:
        "Winner, runner-up, votes, margin and total valid votes from ECI's file 4 (List of Successful Candidate), checked against file 33 (Constituency Wise Detailed Result). Total valid votes do not include NOTA. ECI notes these reports are prepared from Index Card data; the statutory forms held by Returning Officers are final.",
      data_as_of: countingDate,
      data_as_of_note: `Date of counting, from ECI's schedule (file 1): ${countingDateText}.`,
      generated_by: "scripts/build-loksabha-results-2024.mjs",
      sources_manifests: [`${STAT_DIR}/manifest.json`, `${WAYBACK_DIR}/manifest.json`],
      seats_won_by_party: Object.fromEntries(Object.entries(seatsWon).sort((a, b) => b[1] - a[1])),
      counting_day_cross_check: crossCheck,
      results,
    },
    null,
    2,
  ) + "\n",
);

// --- Party short names (e.g. "INC") for every party in Karnataka's results ------
// Taken from ECI's party list (file 3) and abbreviations list (1A, for "IND").
// A party ECI gives no short name for is simply left out, and shown by its
// full name on the site; no short names are made up.
{
  const SHORT_NAMES_OUTPUT = "public/data/karnataka-party-short-names.json";
  const assembly = JSON.parse(readFileSync("public/data/karnataka-assembly-2023-results.json", "utf8"));
  const used = new Set();
  for (const r of assembly.results) {
    used.add(r.winner_party).add(r.runner_up_party);
    if (r.current_mla) used.add(r.current_mla.party).add(r.current_mla.runner_up_party);
  }
  for (const r of results) used.add(r.winner_party).add(r.runner_up_party);
  const codeFor = new Map();
  for (const [code, name] of partyName) {
    if (!used.has(name)) continue;
    if (codeFor.has(name) && codeFor.get(name) !== code) throw new Error(`ECI lists two short names for ${name}`);
    codeFor.set(name, code);
  }
  const shortNames = Object.fromEntries([...codeFor].sort((x, y) => x[0].localeCompare(y[0])));
  const withoutShortName = [...used].filter((n) => !codeFor.has(n)).sort();
  writeFileSync(
    SHORT_NAMES_OUTPUT,
    JSON.stringify(
      {
        source: "ECI Statistical Report, General Election to Lok Sabha 2024: 3. List of Political Parties Participated, and 1(A). Other Abbreviations and Descriptions",
        source_urls: [parties.url, abbreviations.url],
        note: "Short names ECI uses, for every party in Karnataka's results on this site. Parties ECI gives no short name for are listed in without_short_name and shown by their full name.",
        short_names: shortNames,
        without_short_name: withoutShortName,
      },
      null,
      2,
    ) + "\n",
  );
  console.log(`Wrote ${SHORT_NAMES_OUTPUT}: ${codeFor.size} short names; none from ECI for: ${withoutShortName.join(", ") || "-"}`);
}

console.log(`Wrote ${OUTPUT}: ${results.length} seats, data as of ${countingDate}.`);
console.log("Seats won:", JSON.stringify(seatsWon));
const tally = crossCheck.reduce((a, c) => ((a[c.result] = (a[c.result] ?? 0) + 1), a), {});
console.log("Counting-day pages:", JSON.stringify(tally));
for (const c of crossCheck.filter((x) => x.result !== "matches")) console.log(`   ${c.pc_no}: ${c.result}${c.page_last_updated ? ` (page updated ${c.page_last_updated})` : ""}`);
if (nameDifferences.length) console.log(`Names spelled differently on the map (same numbers):\n   ${nameDifferences.join("\n   ")}`);
