// Adds a "current_mla" section to every Karnataka seat that has had an assembly
// by-election since the 2023 general election. The 2023 result itself is kept
// unchanged; current_mla sits next to it.
//
// Run with: npm run data:byelections   (after npm run data:results2023)
//
// Sources (see the manifest.json in each folder):
// - data/sources/eci-wayback-byelections/: ECI results pages (results.eci.gov.in)
//   saved by the Wayback Machine. For each seat:
//     candidateswise-S10<no>.htm   winner ("won") and ECI's own margin
//     ConstituencywiseS10<no>.htm  every candidate's votes, used to check it
//     index.htm                    the round's overview page, used to check it
// - data/sources/eci-statistical-byelections-2026/: ECI's official statistical
//   report spreadsheets (index cards), used to check the 2026 seats and to read
//   their poll and declaration dates.
//
// Every value comes from those files. If any check fails, nothing is written.

import { createHash } from "node:crypto";
import { readFileSync, writeFileSync } from "node:fs";
import path from "node:path";
import { inflateRawSync } from "node:zlib";

const RESULTS_FILE = "public/data/karnataka-assembly-2023-results.json";
const WAYBACK_DIR = "data/sources/eci-wayback-byelections";
const SHEETS_DIR = "data/sources/eci-statistical-byelections-2026";

// Which seat is in which ECI results round. This list was found by reading each
// round's overview page (index.htm); the script checks it against those pages.
const SEATS = [
  { ac_no: 36, folder: "AcResultByeJune2024" },
  { ac_no: 83, folder: "ResultAcByeNov2024" },
  { ac_no: 95, folder: "ResultAcByeNov2024" },
  { ac_no: 185, folder: "ResultAcByeNov2024" },
  { ac_no: 24, folder: "ResultAcByeMay2026", sheet: true },
  { ac_no: 107, folder: "ResultAcByeMay2026", sheet: true },
];

const problems = [];
const fail = (msg) => problems.push(msg);

const waybackManifest = JSON.parse(readFileSync(path.join(WAYBACK_DIR, "manifest.json"), "utf8"));
const sheetsManifest = JSON.parse(readFileSync(path.join(SHEETS_DIR, "manifest.json"), "utf8"));

function sha256(buf) {
  return createHash("sha256").update(buf).digest("hex");
}

function readChecked(dir, entry) {
  const buf = readFileSync(path.join(dir, entry.file));
  if (sha256(buf) !== entry.sha256) throw new Error(`${entry.file} has changed since it was downloaded (fingerprint mismatch)`);
  return buf;
}

// Page HTML -> list of text pieces, one per piece of text between tags.
function textPieces(html) {
  return html
    .replace(/<(script|style)[^>]*>[\s\S]*?<\/\1>/gi, "")
    .split(/<[^>]+>/)
    .map((t) =>
      t
        .replace(/&nbsp;/g, " ")
        .replace(/&amp;/g, "&")
        .replace(/&quot;/g, '"')
        .replace(/&#39;|&apos;/g, "'")
        .replace(/\s+/g, " ")
        .trim(),
    )
    .filter(Boolean);
}

const toNumber = (s) => Number(String(s).replace(/[^\d]/g, ""));
const sameName = (a, b) => a.toLowerCase().replace(/[^a-z]/g, "") === b.toLowerCase().replace(/[^a-z]/g, "");
const isoFromDmy = (s) => {
  const m = String(s).match(/^(\d{2})[-/](\d{2})[-/](\d{4})$/);
  return m ? `${m[3]}-${m[2]}-${m[1]}` : null;
};

function waybackEntry(folder, page) {
  const entry = waybackManifest.files.find((f) => f.file === `${folder}/${page}`);
  if (!entry) throw new Error(`${folder}/${page} is not in the manifest`);
  return entry;
}

// --- Minimal .xlsx reader (an .xlsx file is a zip of XML files) ---------------
function unzip(buf) {
  const files = {};
  let eocd = buf.length - 22;
  while (eocd >= 0 && buf.readUInt32LE(eocd) !== 0x06054b50) eocd--;
  if (eocd < 0) throw new Error("not a zip file");
  let p = buf.readUInt32LE(eocd + 16);
  const count = buf.readUInt16LE(eocd + 10);
  for (let i = 0; i < count; i++) {
    const method = buf.readUInt16LE(p + 10);
    const size = buf.readUInt32LE(p + 20);
    const nameLen = buf.readUInt16LE(p + 28);
    const extraLen = buf.readUInt16LE(p + 30);
    const commentLen = buf.readUInt16LE(p + 32);
    const local = buf.readUInt32LE(p + 42);
    const name = buf.toString("utf8", p + 46, p + 46 + nameLen);
    const dataStart = local + 30 + buf.readUInt16LE(local + 26) + buf.readUInt16LE(local + 28);
    const data = buf.subarray(dataStart, dataStart + size);
    files[name] = method === 8 ? inflateRawSync(data) : data;
    p += 46 + nameLen + extraLen + commentLen;
  }
  return files;
}

function xlsxRows(buf) {
  const files = unzip(buf);
  const decode = (s) => s.replace(/&amp;/g, "&").replace(/&lt;/g, "<").replace(/&gt;/g, ">").replace(/&quot;/g, '"').replace(/&apos;/g, "'");
  const shared = [];
  if (files["xl/sharedStrings.xml"]) {
    for (const si of files["xl/sharedStrings.xml"].toString("utf8").matchAll(/<si>([\s\S]*?)<\/si>/g)) {
      shared.push(decode([...si[1].matchAll(/<t[^>]*>([\s\S]*?)<\/t>/g)].map((m) => m[1]).join("")));
    }
  }
  const sheet = files["xl/worksheets/sheet1.xml"].toString("utf8");
  return [...sheet.matchAll(/<row[^>]*>([\s\S]*?)<\/row>/g)].map((row) => {
    const cells = {};
    for (const c of row[1].matchAll(/<c r="([A-Z]+)\d+"([^>]*?)(?:\/>|>([\s\S]*?)<\/c>)/g)) {
      const v = (c[3] || "").match(/<v>([\s\S]*?)<\/v>/);
      const t = (c[3] || "").match(/<t[^>]*>([\s\S]*?)<\/t>/);
      const val = / t="s"/.test(c[2]) && v ? shared[Number(v[1])] : v ? v[1] : t ? decode(t[1]) : "";
      if (String(val).trim()) cells[c[1]] = String(val).trim();
    }
    return cells;
  });
}

// --- Read one seat from the ECI results pages --------------------------------
function readSeat({ ac_no, folder }) {
  const candEntry = waybackEntry(folder, `candidateswise-S10${ac_no}.htm`);
  const tableEntry = waybackEntry(folder, `ConstituencywiseS10${ac_no}.htm`);
  const indexEntry = waybackEntry(folder, "index.htm");
  const cand = textPieces(readChecked(WAYBACK_DIR, candEntry).toString("utf8"));
  const table = textPieces(readChecked(WAYBACK_DIR, tableEntry).toString("utf8"));
  const index = textPieces(readChecked(WAYBACK_DIR, indexEntry).toString("utf8"));
  const label = `AC ${ac_no} (${folder})`;

  // Heading, e.g. "Bye Election to Assembly Constituencies: Results June-2024"
  const heading = cand.find((t) => /^Bye Election to Assembly Constituencies: Results /.test(t));
  if (!heading) fail(`${label}: page heading not found`);

  // "36 - Shorapur" then "(Karnataka)"
  const titleAt = cand.findIndex((t) => new RegExp(`^${ac_no} - `).test(t));
  if (titleAt < 0 || cand[titleAt + 1] !== "(Karnataka)") fail(`${label}: constituency title not found`);
  const name = titleAt >= 0 ? cand[titleAt].replace(/^\d+ - /, "") : "";

  // Counting finished: "Status ... Round" then "23" then "/23"
  for (const [pieces, file] of [[cand, candEntry.file], [table, tableEntry.file]]) {
    const at = pieces.findIndex((t) => /^Status (as on|of EVM) Round/i.test(t));
    if (at < 0 || `/${pieces[at + 1]}` !== pieces[at + 2]) fail(`${file}: counting rounds not complete (${pieces.slice(at, at + 3).join(" ")})`);
  }

  // Candidate cards: "won"|"lost", votes, "(+ 18320)"|"( -18320)", name, party
  const cards = [];
  for (let i = 0; i < cand.length; i++) {
    if ((cand[i] === "won" || cand[i] === "lost") && /^\(\s*[+-]\s*\d+\)$/.test(cand[i + 2] || "")) {
      cards.push({ status: cand[i], votes: toNumber(cand[i + 1]), margin: Number(cand[i + 2].replace(/[()\s]/g, "")), name: cand[i + 3], party: cand[i + 4] });
    }
  }
  const won = cards.filter((c) => c.status === "won");
  if (won.length !== 1) fail(`${label}: expected exactly one "won" candidate, found ${won.length}`);
  const winner = won[0];

  // Full vote table: S.N., Candidate, Party, EVM, Postal, Total, %
  const rows = [];
  const start = table.indexOf("% of Votes");
  for (let i = start + 1; i + 6 < table.length && table[i] !== "Total"; i += 7) {
    const [sn, candidate, party, evm, postal, total] = table.slice(i, i + 6);
    if (!/^\d+$/.test(sn)) {
      fail(`${tableEntry.file}: unexpected table layout near "${sn}"`);
      break;
    }
    rows.push({ candidate, party, evm: toNumber(evm), postal: toNumber(postal), total: toNumber(total) });
  }
  const tableTotal = toNumber(table[table.indexOf("Total", start) + 3]);
  const candidates = rows.filter((r) => r.party !== "None of the Above").sort((a, b) => b.total - a.total);
  for (const r of rows) if (r.evm + r.postal !== r.total) fail(`${tableEntry.file}: ${r.candidate} EVM + postal does not equal total`);
  if (rows.reduce((s, r) => s + r.total, 0) !== tableTotal) fail(`${tableEntry.file}: candidate votes do not add up to the Total row`);

  const [first, second] = candidates;
  if (!winner || !first || !second) return null;
  if (!(sameName(first.candidate, winner.name) && first.party === winner.party && first.total === winner.votes)) {
    fail(`${label}: "won" candidate (${winner.name}) is not the top vote-getter in the vote table (${first.candidate})`);
  }
  if (winner.margin !== first.total - second.total) fail(`${label}: ECI margin ${winner.margin} is not winner minus runner-up (${first.total - second.total})`);
  if (second.total === first.total) fail(`${label}: tie for first place`);

  // Overview page: "SHORAPUR (36)", "Karnataka", "WON", winner, party
  const ov = index.findIndex((t) => new RegExp(`\\(${ac_no}\\)$`).test(t) && sameName(t.replace(/\(\d+\)$/, ""), name));
  if (ov < 0 || index[ov + 1] !== "Karnataka" || index[ov + 2] !== "WON" || !sameName(index[ov + 3], winner.name) || index[ov + 4] !== winner.party) {
    fail(`${label}: overview page does not show ${winner.name} (${winner.party}) as WON (${index.slice(ov, ov + 5).join(" | ")})`);
  }

  return {
    name,
    current_mla: {
      name: winner.name,
      party: winner.party,
      votes: winner.votes,
      margin: winner.margin,
      runner_up: second.candidate,
      runner_up_party: second.party,
      runner_up_votes: second.total,
      total_votes_including_nota: tableTotal,
      by_election: heading ? heading.replace(/^Bye Election to Assembly Constituencies: /, "") : null,
      poll_date: null,
      result_declared_on: null,
      results_page_last_updated: candEntry.page_last_updated,
      source: "ECI results page via Wayback Machine",
      source_url: candEntry.snapshot_url,
      snapshot_date: candEntry.snapshot_date,
      vote_table_source_url: tableEntry.snapshot_url,
      vote_table_snapshot_date: tableEntry.snapshot_date,
      cross_checked_with: [`ECI overview page: ${indexEntry.snapshot_url}`],
    },
  };
}

// --- Check a 2026 seat against ECI's statistical report spreadsheet -----------
function checkAgainstSheet(ac_no, seat) {
  const entry = sheetsManifest.files.find((f) => new RegExp(`^Karnataka-${ac_no}[-.]`).test(f.file));
  if (!entry) {
    fail(`AC ${ac_no}: ECI statistical report spreadsheet not found in ${SHEETS_DIR}/manifest.json`);
    return;
  }
  const rows = xlsxRows(readChecked(SHEETS_DIR, entry));
  const label = `AC ${ac_no} spreadsheet`;
  const titleRow = rows.find((r) => /^No\. and Name of Assembly Constituancy/.test(r.A || ""));
  if (!titleRow || !new RegExp(`Constituancy ${ac_no} \\(`).test(titleRow.A)) fail(`${label}: constituency number not found`);
  const field = (label2) => rows.find((r) => r.B === label2)?.F;
  const poll = isoFromDmy(field("Date(s) Of Poll"));
  const declared = isoFromDmy(field("Date Of Declaration Of result"));
  if (!poll || !declared) fail(`${label}: poll or declaration date missing`);

  const at = rows.findIndex((r) => /^SL\. No\./.test(r.A || ""));
  const people = rows.slice(at + 2).filter((r) => /^\d+(\.0)?$/.test(r.A || "")).map((r) => ({ name: r.B, party: r.F, total: Number(r.J) }));
  people.sort((a, b) => b.total - a.total);
  const m = seat.current_mla;
  const [a, b] = people;
  if (!a || !sameName(a.name, m.name) || a.party !== m.party || a.total !== m.votes) fail(`${label}: winner differs from results page (${a?.name}, ${a?.party}, ${a?.total})`);
  if (!b || !sameName(b.name, m.runner_up) || b.party !== m.runner_up_party || b.total !== m.runner_up_votes) fail(`${label}: runner-up differs from results page`);
  if (a && b && a.total - b.total !== m.margin) fail(`${label}: margin differs from results page`);

  m.poll_date = poll;
  m.result_declared_on = declared;
  m.cross_checked_with.push(`ECI statistical report spreadsheet: ${entry.file_url}`);
}

// --- Make sure no other Karnataka seat appears on the three overview pages ----
for (const folder of new Set(SEATS.map((s) => s.folder))) {
  const index = textPieces(readChecked(WAYBACK_DIR, waybackEntry(folder, "index.htm")).toString("utf8"));
  const karnatakaSeats = index
    .map((t, i) => (index[i + 1] === "Karnataka" && /\(\d+\)$/.test(t) ? Number(t.match(/\((\d+)\)$/)[1]) : null))
    .filter((n) => n !== null)
    .sort((x, y) => x - y);
  const listed = SEATS.filter((s) => s.folder === folder).map((s) => s.ac_no).sort((x, y) => x - y);
  if (karnatakaSeats.join(",") !== listed.join(",")) fail(`${folder}: overview page lists Karnataka seats ${karnatakaSeats.join(", ")}, but this script has ${listed.join(", ")}`);
}

// --- Build, check, write ------------------------------------------------------
const data = JSON.parse(readFileSync(RESULTS_FILE, "utf8"));
for (const r of data.results) delete r.current_mla; // start clean, so reruns give the same file

const changed = [];
for (const s of SEATS) {
  const seat = readSeat(s);
  if (!seat) continue;
  if (s.sheet) checkAgainstSheet(s.ac_no, seat);
  const row = data.results.find((r) => r.ac_no === s.ac_no);
  if (!row) {
    fail(`AC ${s.ac_no} is not in ${RESULTS_FILE}`);
    continue;
  }
  if (!sameName(row.name, seat.name)) fail(`AC ${s.ac_no}: 2023 name "${row.name}" differs from by-election page "${seat.name}"`);
  row.current_mla = seat.current_mla;
  changed.push(row);
}

if (problems.length) {
  console.error(`Stopped: ${problems.length} problem(s), nothing written.\n- ${problems.join("\n- ")}`);
  process.exit(1);
}

data.current_mla_note =
  "For seats that have had a by-election since 2023, current_mla holds the by-election winner (ECI results pages via the Wayback Machine, checked against ECI's overview pages and, for 2026, ECI's statistical report). Built by scripts/build-byelection-results.mjs.";
data.byelection_sources_manifests = [`${WAYBACK_DIR}/manifest.json`, `${SHEETS_DIR}/manifest.json`];
writeFileSync(RESULTS_FILE, JSON.stringify(data, null, 2) + "\n");

console.log(`Added current_mla to ${changed.length} seats in ${RESULTS_FILE}:`);
for (const r of changed.sort((a, b) => a.ac_no - b.ac_no)) {
  const m = r.current_mla;
  console.log(
    `  ${String(r.ac_no).padStart(3)} ${r.name.padEnd(18)} 2023: ${r.winner} (${r.winner_party})\n` +
      `      ${m.by_election}: ${m.name} (${m.party}), margin ${m.margin}, beat ${m.runner_up} (${m.runner_up_party})` +
      `${m.poll_date ? `; polled ${m.poll_date}, declared ${m.result_declared_on}` : ""}`,
  );
}
