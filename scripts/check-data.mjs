// Checks the constituency data files and the election results in public/data.
// Run it anytime with:   npm run check:data
//
// It prints a ✅ or ❌ for each check, the file sizes, every party name used in
// the election results (to check spelling), and 10 random seats with their full
// results (at least 2 of them by-election seats) to check by hand. If any check fails, it ends with an error
// code, so it can also be used automatically later (for example before a push).

import { readFileSync, statSync } from "node:fs";
import { gzipSync } from "node:zlib";
import { BASE_MAP_COLOUR, VISION_TYPES, colourGap, contrast, mapFill } from "./colour-checks.mjs";

// Other files can be checked by passing their paths:
//   node scripts/check-data.mjs <assembly file> <lok sabha file> <results file>
const ASSEMBLY = process.argv[2] ?? "public/data/karnataka-assembly.geojson";
const LOK_SABHA = process.argv[3] ?? "public/data/karnataka-loksabha.geojson";
const RESULTS = process.argv[4] ?? "public/data/karnataka-assembly-2023-results.json";
// The by-election seats are found from the saved ECI pages themselves (one
// candidateswise-S10<number>.htm page per seat), not from the build script.
const BYELECTION_MANIFEST = "data/sources/eci-wayback-byelections/manifest.json";
const LS_RESULTS = process.argv[5] ?? "public/data/karnataka-loksabha-2024-results.json";

let failures = 0;
function check(ok, message) {
  console.log(`${ok ? "✅" : "❌"} ${message}`);
  if (!ok) failures++;
}

function load(path) {
  try {
    return JSON.parse(readFileSync(path, "utf8")).features ?? [];
  } catch (error) {
    check(false, `${path} could not be read: ${error.message}`);
    return [];
  }
}

// Are these numbers exactly 1, 2, 3 ... expected, each once?
function checkNumbers(label, numbers, expected) {
  const counts = new Map();
  for (const n of numbers) counts.set(n, (counts.get(n) ?? 0) + 1);
  const missing = [];
  for (let n = 1; n <= expected; n++) if (!counts.has(n)) missing.push(n);
  const duplicates = [...counts].filter(([, c]) => c > 1).map(([n]) => n);
  const outOfRange = [...counts.keys()].filter(
    (n) => !Number.isInteger(n) || n < 1 || n > expected,
  );

  check(numbers.length === expected, `${label}: ${numbers.length} constituencies (expected ${expected})`);
  check(missing.length === 0, `${label}: no missing numbers${missing.length ? ` — missing ${missing.join(", ")}` : ""}`);
  check(duplicates.length === 0, `${label}: no duplicate numbers${duplicates.length ? ` — duplicated ${duplicates.join(", ")}` : ""}`);
  check(outOfRange.length === 0, `${label}: all numbers between 1 and ${expected}${outOfRange.length ? ` — bad: ${outOfRange.join(", ")}` : ""}`);
}

const isFilled = (value) => typeof value === "string" && value.trim() !== "";

const assembly = load(ASSEMBLY).map((f) => f.properties ?? {});
const lokSabha = load(LOK_SABHA).map((f) => f.properties ?? {});

console.log("\nAssembly constituencies");
checkNumbers("Assembly", assembly.map((p) => p.ac_no), 224);
const noName = assembly.filter((p) => !isFilled(p.name)).map((p) => p.ac_no);
const noDistrict = assembly.filter((p) => !isFilled(p.district)).map((p) => p.ac_no);
check(noName.length === 0, `Every assembly constituency has a name${noName.length ? ` — missing for ${noName.join(", ")}` : ""}`);
check(noDistrict.length === 0, `Every assembly constituency has a district${noDistrict.length ? ` — missing for ${noDistrict.join(", ")}` : ""}`);

console.log("\nLok Sabha constituencies");
checkNumbers("Lok Sabha", lokSabha.map((p) => p.pc_no), 28);
const pcName = new Map(lokSabha.map((p) => [p.pc_no, p.name]));
const unknownSeat = assembly.filter((p) => !pcName.has(p.pc_no)).map((p) => p.ac_no);
check(unknownSeat.length === 0, `Every assembly constituency belongs to a Lok Sabha seat in the Lok Sabha file${unknownSeat.length ? ` — not for ${unknownSeat.join(", ")}` : ""}`);

console.log("\nWeb addresses (lib/constituencies.json)");
let index = [];
try {
  index = JSON.parse(readFileSync("lib/constituencies.json", "utf8"));
} catch (error) {
  check(false, `lib/constituencies.json could not be read: ${error.message}`);
}
const indexByNo = new Map(index.map((c) => [c.ac_no, c]));
const mismatched = assembly
  .filter((p) => indexByNo.get(p.ac_no)?.name !== p.name)
  .map((p) => p.ac_no);
const slugs = index.map((c) => c.slug);
check(index.length === assembly.length && mismatched.length === 0,
  `Every constituency has a web address${mismatched.length ? ` — missing or outdated for ${mismatched.join(", ")} (run npm run data:index)` : ""}`);
check(new Set(slugs).size === slugs.length, "No two constituencies share a web address");
check(slugs.every((s) => /^[a-z0-9]+(-[a-z0-9]+)*$/.test(s)), "Every web address uses only a–z, 0–9 and hyphens");

// " — 1; 2; 3": up to 10 problem items, for a failed check's message
const listOf = (bad) => (bad.length ? ` — ${bad.slice(0, 10).join("; ")}${bad.length > 10 ? ` and ${bad.length - 10} more` : ""}` : "");

console.log("\nKannada names (data/kannada-names.json, district map)");
// Kannada letters, plus the spaces, dots and hyphens used in names like "ಕೆ.ಆರ್. ಪುರ"
const isKannada = (value) => isFilled(value) && /^[\u0C80-\u0CFF .\-]+$/.test(value) && /[\u0C80-\u0CFF]/.test(value);
let kannadaNames = { assembly: {}, lokSabha: {}, _about: {} };
try {
  kannadaNames = JSON.parse(readFileSync("data/kannada-names.json", "utf8"));
} catch (error) {
  check(false, `data/kannada-names.json could not be read: ${error.message}`);
}
const badAcKannada = assembly.filter((p) => !isKannada(kannadaNames.assembly?.[p.ac_no])).map((p) => p.ac_no);
check(badAcKannada.length === 0, `Every assembly constituency has a Kannada name, in Kannada letters${listOf(badAcKannada)}`);
const badPcKannada = lokSabha.filter((p) => !isKannada(kannadaNames.lokSabha?.[p.pc_no])).map((p) => p.pc_no);
check(badPcKannada.length === 0, `Every Lok Sabha constituency has a Kannada name, in Kannada letters${listOf(badPcKannada)}`);
const extraNumbers = [
  ...Object.keys(kannadaNames.assembly ?? {}).filter((n) => !assembly.some((p) => String(p.ac_no) === n)).map((n) => `assembly ${n}`),
  ...Object.keys(kannadaNames.lokSabha ?? {}).filter((n) => !lokSabha.some((p) => String(p.pc_no) === n)).map((n) => `Lok Sabha ${n}`),
];
check(extraNumbers.length === 0, `No Kannada names for constituencies that don't exist${listOf(extraNumbers)}`);
const districtMap = load("public/data/karnataka-districts.geojson").map((f) => f.properties ?? {});
const badDistrictKannada = districtMap.filter((d) => !isKannada(d.name_kn)).map((d) => d.name_en);
check(districtMap.length === 31 && badDistrictKannada.length === 0,
  `All 31 districts have a Kannada name, in Kannada letters (found ${districtMap.length})${listOf(badDistrictKannada)}`);
const staleKannada = index
  .filter((c) => c.name_kn !== kannadaNames.assembly?.[c.ac_no] || c.pc_name_kn !== kannadaNames.lokSabha?.[c.pc_no] || !isKannada(c.district_kn))
  .map((c) => c.ac_no);
let lokSabhaIndex = [];
try {
  lokSabhaIndex = JSON.parse(readFileSync("lib/loksabha.json", "utf8"));
} catch (error) {
  check(false, `lib/loksabha.json could not be read: ${error.message}`);
}
const staleLsKannada = lokSabhaIndex.filter((s) => s.name_kn !== kannadaNames.lokSabha?.[s.pc_no]).map((s) => `Lok Sabha ${s.pc_no}`);
check(staleKannada.length === 0 && staleLsKannada.length === 0,
  `The site's lists use these Kannada names${listOf([...staleKannada, ...staleLsKannada])}${staleKannada.length + staleLsKannada.length ? " (run npm run data:index)" : ""}`);
if (kannadaNames._about?.status === "needs review") {
  console.log("  ⚠️  Kannada constituency names are not official yet and still need review by a Kannada speaker");
  console.log("     (see docs/i18n/kannada-place-names.md). This is a reminder, not a failure.");
}

console.log("\nElection results 2023 (" + RESULTS + ")");
let election = { results: [] };
try {
  election = JSON.parse(readFileSync(RESULTS, "utf8"));
} catch (error) {
  check(false, `${RESULTS} could not be read: ${error.message}`);
}
const rows = election.results ?? [];
checkNumbers("Election results", rows.map((r) => r.ac_no), 224);

const mapNumbers = new Set(assembly.map((p) => p.ac_no));
const notOnMap = rows.filter((r) => !mapNumbers.has(r.ac_no)).map((r) => r.ac_no);
const noResult = [...mapNumbers].filter((n) => !rows.some((r) => r.ac_no === n));
check(notOnMap.length === 0 && noResult.length === 0,
  `Every result's constituency number is on the map, and every map constituency has a result${notOnMap.length ? ` — not on map: ${notOnMap.join(", ")}` : ""}${noResult.length ? ` — no result: ${noResult.join(", ")}` : ""}`);
const mapName = new Map(assembly.map((p) => [p.ac_no, p.name]));
const simple = (s) => String(s).toLowerCase().replace(/[^a-z]/g, "");
const spelledDifferently = rows.filter((r) => mapName.has(r.ac_no) && simple(mapName.get(r.ac_no)) !== simple(r.name));
if (spelledDifferently.length) {
  console.log(`ℹ️  ${spelledDifferently.length} names are spelled differently on the map and in ECI's results (same numbers, so same seats):`);
  for (const r of spelledDifferently) console.log(`      ${r.ac_no}: map "${mapName.get(r.ac_no)}", ECI "${r.name}"`);
}

// A source address must be a Wayback Machine copy of ECI's results site, and its
// snapshot date must be a real date that matches the timestamp in the address.
const WAYBACK = /^https:\/\/web\.archive\.org\/web\/(\d{4})(\d{2})(\d{2})\d{6}\/https:\/\/results\.eci\.gov\.in\//;
const isRealDate = (d) => typeof d === "string" && /^\d{4}-\d{2}-\d{2}$/.test(d) && new Date(d + "T00:00:00Z").toISOString().startsWith(d);
function sourceProblem(url, date) {
  const m = typeof url === "string" && url.match(WAYBACK);
  if (!m) return "source URL is missing or not an ECI results page on the Wayback Machine";
  if (!isRealDate(date)) return "snapshot date is missing or not a real date";
  if (`${m[1]}-${m[2]}-${m[3]}` !== date) return `snapshot date ${date} does not match the address (${m[1]}-${m[2]}-${m[3]})`;
  return null;
}

const missingWinner = rows.filter((r) => !isFilled(r.winner) || !isFilled(r.winner_party)).map((r) => r.ac_no);
check(missingWinner.length === 0, `Every row has a winner and a party${listOf(missingWinner)}`);
const missingRunnerUp = rows.filter((r) => !isFilled(r.runner_up) || !isFilled(r.runner_up_party)).map((r) => r.ac_no);
check(missingRunnerUp.length === 0, `Every row has a runner-up and a party${listOf(missingRunnerUp)}`);
const badSource = rows.map((r) => [r.ac_no, sourceProblem(r.source_url, r.snapshot_date)]).filter(([, p]) => p).map(([n, p]) => `${n}: ${p}`);
check(badSource.length === 0, `Every row has a source URL and a snapshot date that agree${listOf(badSource)}`);
check(isRealDate(election.data_as_of), `The file has a data_as_of date (${election.data_as_of ?? "missing"})`);

const badMargin = rows.filter((r) => !Number.isInteger(r.margin) || r.margin <= 0).map((r) => `${r.ac_no}: ${r.margin}`);
check(badMargin.length === 0, `Every margin is a whole number above 0${listOf(badMargin)}`);
// The 2023 pages give ECI's margin (winner minus runner-up) rather than each
// candidate's votes, so a positive margin is what shows the winner got more votes.
const sameWinnerAndRunnerUp = rows.filter((r) => simple(r.winner) === simple(r.runner_up)).map((r) => r.ac_no);
check(sameWinnerAndRunnerUp.length === 0, `Winner has more votes than runner-up in every 2023 row (margin above 0, and they are different people)${listOf(sameWinnerAndRunnerUp)}`);

console.log("\nBy-election seats (current_mla)");
let byelectionSeats = [];
try {
  byelectionSeats = [...new Set(JSON.parse(readFileSync(BYELECTION_MANIFEST, "utf8")).files
    .map((f) => f.file.match(/candidateswise-S10(\d+)\.htm$/)?.[1])
    .filter(Boolean)
    .map(Number))].sort((a, b) => a - b);
} catch (error) {
  check(false, `${BYELECTION_MANIFEST} could not be read: ${error.message}`);
}
const withCurrent = rows.filter((r) => r.current_mla).map((r) => r.ac_no).sort((a, b) => a - b);
check(byelectionSeats.length > 0 && withCurrent.join(",") === byelectionSeats.join(","),
  `Every by-election seat has a current_mla, and no other seat does (by-election seats: ${byelectionSeats.join(", ") || "none found"}; with current_mla: ${withCurrent.join(", ") || "none"})`);
const currentProblems = [];
for (const r of rows.filter((x) => x.current_mla)) {
  const m = r.current_mla;
  const add = (msg) => currentProblems.push(`${r.ac_no}: ${msg}`);
  if (!isFilled(m.name) || !isFilled(m.party)) add("no winner or party");
  if (!isFilled(m.runner_up) || !isFilled(m.runner_up_party)) add("no runner-up or party");
  if (!isFilled(m.by_election)) add("no by-election name");
  const sp = sourceProblem(m.source_url, m.snapshot_date);
  if (sp) add(sp);
  if (m.source_url === r.source_url) add("uses the 2023 source instead of its own");
  if (!Number.isInteger(m.margin) || m.margin <= 0) add(`margin ${m.margin}`);
  if (!(m.votes > m.runner_up_votes)) add(`winner votes ${m.votes} not higher than runner-up ${m.runner_up_votes}`);
  else if (m.votes - m.runner_up_votes !== m.margin) add(`margin ${m.margin} is not ${m.votes} - ${m.runner_up_votes}`);
  for (const k of ["poll_date", "result_declared_on"]) if (m[k] !== null && !isRealDate(m[k])) add(`${k} "${m[k]}" is not a real date`);
}
check(currentProblems.length === 0, `Every current_mla has a winner, party, runner-up, by-election, its own source URL and snapshot date, and a margin equal to winner minus runner-up votes${listOf(currentProblems)}`);
const noDates = rows.filter((r) => r.current_mla && (!r.current_mla.poll_date || !r.current_mla.result_declared_on)).map((r) => r.ac_no);
if (noDates.length) console.log(`ℹ️  Poll and declaration dates not in the saved sources (left empty, not guessed) for: ${noDates.join(", ")}`);

const partyCount = new Map();
const countParty = (name, role) => {
  const entry = partyCount.get(name) ?? { winner: 0, runnerUp: 0, byeWinner: 0, byeRunnerUp: 0, lsWinner: 0, lsRunnerUp: 0 };
  entry[role]++;
  partyCount.set(name, entry);
};
console.log("\nLok Sabha results 2024 (" + LS_RESULTS + ")");
let lsElection = { results: [] };
try {
  lsElection = JSON.parse(readFileSync(LS_RESULTS, "utf8"));
} catch (error) {
  check(false, `${LS_RESULTS} could not be read: ${error.message}`);
}
const lsRows = lsElection.results ?? [];
checkNumbers("Lok Sabha results", lsRows.map((r) => r.pc_no), 28);
const lsMap = new Map(lokSabha.map((p) => [p.pc_no, p.name]));
const lsNotOnMap = lsRows.filter((r) => !lsMap.has(r.pc_no)).map((r) => r.pc_no);
const lsNameDiff = lsRows.filter((r) => lsMap.has(r.pc_no) && simple(lsMap.get(r.pc_no)) !== simple(r.name)).map((r) => `${r.pc_no}: map "${lsMap.get(r.pc_no)}", ECI "${r.name}"`);
check(lsNotOnMap.length === 0 && lsRows.length === lokSabha.length, `Every Lok Sabha result's number is on the map${listOf(lsNotOnMap)}`);
if (lsNameDiff.length) console.log(`ℹ️  Names spelled differently on the map and by ECI (same numbers):\n      ${lsNameDiff.join("\n      ")}`);
const ECI_REPORT = /^https:\/\/www\.eci\.gov\.in\/eci-backend\/public\/all_files\/GE-2024-statistical-report\//;
const lsProblems = [];
for (const r of lsRows) {
  const add = (msg) => lsProblems.push(`${r.pc_no}: ${msg}`);
  if (!isFilled(r.winner) || !isFilled(r.winner_party)) add("no winner or party");
  if (!isFilled(r.runner_up) || !isFilled(r.runner_up_party)) add("no runner-up or party");
  if (!ECI_REPORT.test(r.source_url ?? "")) add("source URL is not ECI's 2024 statistical report");
  if (!Number.isInteger(r.margin) || r.margin <= 0) add(`margin ${r.margin}`);
  if (!(r.winner_votes > r.runner_up_votes)) add(`winner votes ${r.winner_votes} not higher than runner-up ${r.runner_up_votes}`);
  else if (r.winner_votes - r.runner_up_votes !== r.margin) add(`margin ${r.margin} is not ${r.winner_votes} - ${r.runner_up_votes}`);
  if (!(r.total_valid_votes >= r.winner_votes + r.runner_up_votes)) add("total valid votes smaller than winner + runner-up");
}
check(lsProblems.length === 0, `Every Lok Sabha row has winner, runner-up, parties, ECI source, votes, valid votes, and margin = winner minus runner-up${listOf(lsProblems)}`);
check(isRealDate(lsElection.data_as_of), `The Lok Sabha file has a data_as_of date (${lsElection.data_as_of ?? "missing"})`);
const lsCross = lsElection.counting_day_cross_check ?? [];
const lsDiffers = lsCross.filter((c) => c.result === "DIFFERS").map((c) => c.pc_no);
check(lsDiffers.length === 0, `No seat differs from ECI's counting-day page (${lsCross.filter((c) => c.result === "matches").length} of 28 matched; ${lsCross.filter((c) => c.result !== "matches").length} had no usable saved copy)${listOf(lsDiffers)}`);
for (const r of lsRows) {
  countParty(r.winner_party, "lsWinner");
  countParty(r.runner_up_party, "lsRunnerUp");
}

console.log("\nEvery party name used in the results (check the spelling is consistent)");
for (const r of rows) {
  countParty(r.winner_party, "winner");
  countParty(r.runner_up_party, "runnerUp");
  if (r.current_mla) {
    countParty(r.current_mla.party, "byeWinner");
    countParty(r.current_mla.runner_up_party, "byeRunnerUp");
  }
}
console.table([...partyCount].sort((a, b) => a[0].localeCompare(b[0])).map(([party, c]) => ({
  Party: party,
  "Won 2023": c.winner,
  "Runner-up 2023": c.runnerUp,
  "Won by-election": c.byeWinner,
  "Runner-up by-election": c.byeRunnerUp,
  "Won Lok Sabha 2024": c.lsWinner,
  "Runner-up Lok Sabha 2024": c.lsRunnerUp,
})));
// Two names that only differ in capitals, spaces or punctuation are probably the
// same party spelled two ways.
const bySimple = new Map();
for (const name of partyCount.keys()) bySimple.set(simple(name), [...(bySimple.get(simple(name)) ?? []), name]);
const clashes = [...bySimple.values()].filter((names) => names.length > 1);
check(clashes.length === 0, `No party is spelled two different ways${clashes.length ? ` — ${clashes.map((n) => n.join(" / ")).join("; ")}` : ""}`);
const oddSpacing = [...partyCount.keys()].filter((n) => n !== n.trim() || /\s{2,}/.test(n));
check(oddSpacing.length === 0, `No party name has extra spaces${oddSpacing.length ? ` — ${oddSpacing.map((n) => JSON.stringify(n)).join(", ")}` : ""}`);

console.log("\nParty colours on the map (lib/party-colours.json, lib/seat-results.json)");
let colours = {};
let panel = { legend: [], mla: {} };
try {
  colours = JSON.parse(readFileSync("lib/party-colours.json", "utf8"));
  panel = JSON.parse(readFileSync("lib/seat-results.json", "utf8"));
} catch (error) {
  check(false, `party colours or seat results could not be read: ${error.message}`);
}
// Seats per party, counted again here from the results file (current MLA where
// there was a by-election), and compared with the legend the site shows
const heldNow = new Map();
for (const r of rows) {
  const party = r.current_mla ? r.current_mla.party : r.winner_party;
  heldNow.set(party, (heldNow.get(party) ?? 0) + 1);
}
const legendTotal = (panel.legend ?? []).reduce((t, p) => t + p.seats, 0);
check(legendTotal === 224, `Legend seat counts add up to 224 (${legendTotal})`);
const legendWrong = [...new Set([...heldNow.keys(), ...(panel.legend ?? []).map((p) => p.party)])].filter(
  (party) => heldNow.get(party) !== (panel.legend ?? []).find((p) => p.party === party)?.seats,
);
check(legendWrong.length === 0, `Legend counts match a fresh count from the results (${[...heldNow].map(([p, n]) => `${p} ${n}`).join(", ")})${listOf(legendWrong)}`);
const lsHeld = new Map();
for (const r of lsRows) lsHeld.set(r.winner_party, (lsHeld.get(r.winner_party) ?? 0) + 1);
const lsLegend = panel.legend_lok_sabha ?? [];
const lsLegendTotal = lsLegend.reduce((t, p) => t + p.seats, 0);
const lsLegendWrong = [...new Set([...lsHeld.keys(), ...lsLegend.map((p) => p.party)])].filter(
  (party) => lsHeld.get(party) !== lsLegend.find((p) => p.party === party)?.seats,
);
check(lsLegendTotal === 28 && lsLegendWrong.length === 0, `Lok Sabha legend counts add up to 28 and match a fresh count (${[...lsHeld].map(([p, n]) => `${p} ${n}`).join(", ")})${listOf(lsLegendWrong)}`);
let lsIndex = [];
try {
  lsIndex = JSON.parse(readFileSync("lib/loksabha.json", "utf8"));
} catch (error) {
  check(false, `lib/loksabha.json could not be read: ${error.message}`);
}
const lsSlugs = lsIndex.map((s) => s.slug);
const acsInSeats = lsIndex.flatMap((s) => s.ac_nos).sort((a, b) => a - b);
check(lsIndex.length === 28 && new Set(lsSlugs).size === 28 && lsSlugs.every((s) => /^[a-z0-9]+(-[a-z0-9]+)*$/.test(s)), "Every Lok Sabha constituency has its own web address (a–z, 0–9, hyphens)");
check(acsInSeats.length === 224 && acsInSeats.every((n, i) => n === i + 1) && lsIndex.every((s) => s.ac_nos.every((n) => indexByNo.get(n)?.pc_no === s.pc_no)), "Every assembly constituency is listed in exactly one Lok Sabha seat, the right one");
const holders = [...new Set([...heldNow.keys(), ...lsRows.map((r) => r.winner_party)])];
const uncoloured = holders.filter((p) => !colours[p]);
check(uncoloured.length === 0, `Every party holding a seat has a colour chosen${listOf(uncoloured)}`);
const lowContrast = Object.entries(colours)
  .map(([party, c]) => [party, contrast(c.fill, c.text)])
  .filter(([, ratio]) => ratio < 4.5)
  .map(([party, ratio]) => `${party} ${ratio.toFixed(1)}`);
check(lowContrast.length === 0, `Label text on every party colour has contrast of at least 4.5:1${listOf(lowContrast)}`);
// Every pair of party colours, and every colour against the plain base map, must
// look clearly different (ΔE of at least 10) for normal vision and the three
// main kinds of colour blindness, as label swatches and as see-through map fills
const MIN_GAP = 10;
let closest = { gap: Infinity };
const entries = Object.entries(colours);
for (const vision of VISION_TYPES) {
  for (let i = 0; i < entries.length; i++) {
    const others = [...entries.slice(i + 1), ["the base map", { fill: BASE_MAP_COLOUR, base: true }]];
    for (const [otherParty, other] of others) {
      const pairs = other.base
        ? [[mapFill(entries[i][1].fill), other.fill]]
        : [[entries[i][1].fill, other.fill], [mapFill(entries[i][1].fill), mapFill(other.fill)]];
      for (const [a, b] of pairs) {
        const gap = colourGap(a, b, vision);
        if (gap < closest.gap) closest = { gap, pair: `${entries[i][0]} / ${otherParty}`, vision };
      }
    }
  }
}
check(closest.gap >= MIN_GAP, `All party colours look clearly different, also with colour blindness (closest: ${closest.pair}, ${closest.vision}, ΔE ${closest.gap.toFixed(1)}; needs ${MIN_GAP}+)`);

console.log("\nWhen the data was last checked against ECI (data/checked.json)");
let checkedOn = null;
try {
  checkedOn = JSON.parse(readFileSync("data/checked.json", "utf8")).checked_on;
} catch (error) {
  check(false, `data/checked.json could not be read: ${error.message}`);
}
const daysSinceCheck = isRealDate(checkedOn) ? Math.floor((Date.now() - Date.parse(`${checkedOn}T00:00:00Z`)) / 86_400_000) : null;
check(daysSinceCheck !== null && daysSinceCheck >= 0, `checked_on is a real date, not in the future (${checkedOn})`);
check(daysSinceCheck !== null && daysSinceCheck <= 183, `Checked against ECI in the last 6 months (${daysSinceCheck} days ago). If not: check ECI for new elections, then update data/checked.json`);
check(panel.checked_on === checkedOn, `The site shows the same checked date (lib/seat-results.json: ${panel.checked_on}; run npm run data:panel if not)`);
const missingMp = assembly.filter((p) => !panel.mp?.[p.pc_no]).map((p) => p.ac_no);
check(missingMp.length === 0, `Every one of the 224 assembly panels has an MP to show (for its Lok Sabha seat)${listOf(missingMp)}`);
const missingMla = assembly.filter((p) => !panel.mla?.[p.ac_no]).map((p) => p.ac_no);
check(missingMla.length === 0, `Every one of the 224 assembly panels has an MLA to show${listOf(missingMla)}`);
const badByElectionLine = Object.entries(panel.mla ?? {}).filter(([, m]) =>
  m.by_election ? !/^Won by-election, (January|February|March|April|May|June|July|August|September|October|November|December) \d{4}$/.test(m.elected) : !/^Elected [A-Z][a-z]+ \d{4}$/.test(m.elected),
).map(([n, m]) => `${n}: "${m.elected}"`);
check(badByElectionLine.length === 0, `By-election seats read "Won by-election, <month year>" and others "Elected <month year>" (${Object.values(panel.mla ?? {}).filter((m) => m.by_election).length} by-election seats)${listOf(badByElectionLine)}`);

console.log("\nPIN codes (lib/pincode-index.json, public/data/karnataka-post-offices.json)");
let pinIndex = { pins: {} };
let postOffices = [];
try {
  pinIndex = JSON.parse(readFileSync("lib/pincode-index.json", "utf8"));
  postOffices = JSON.parse(readFileSync("public/data/karnataka-post-offices.json", "utf8")).offices;
} catch (error) {
  check(false, `PIN code files could not be read: ${error.message}`);
}
const pinKeys = Object.keys(pinIndex.pins);
const badPins = pinKeys.filter((p) => !/^5\d{5}$/.test(p));
check(pinKeys.length > 0 && badPins.length === 0, `Every PIN code has 6 digits and starts with 5 (${pinKeys.length} PIN codes)${listOf(badPins)}`);
const indexOffices = Object.values(pinIndex.pins).reduce((t, rows) => t + rows.length, 0);
check(indexOffices === postOffices.length, `The search lookup has every post office (${indexOffices} of ${postOffices.length})`);
const badSeat = postOffices.filter((o) => o.ac_no !== null && !indexByNo.has(o.ac_no)).map((o) => `${o.pincode} ${o.office}`);
check(badSeat.length === 0, `Every placed post office points to a real constituency${listOf(badSeat)}`);
const placedWrongly = postOffices.filter((o) => o.ac_no !== null && !["in its district", "near its district"].includes(o.location_check)).map((o) => `${o.pincode} ${o.office}`);
check(placedWrongly.length === 0, `Only locations in, or within 10 km of, India Post's own district are used (${postOffices.filter((o) => o.ac_no !== null).length} placed)${listOf(placedWrongly)}`);
const invented = postOffices.filter((o) => o.ac_no !== null && (o.lat === null || o.lon === null)).map((o) => `${o.pincode} ${o.office}`);
check(invented.length === 0, `No post office is placed without a location from India Post${listOf(invented)}`);
check(typeof pinIndex.attribution === "string" && pinIndex.attribution.includes("Government Open Data License"), "India Post's credit (attribution statement) is included with the data");
const unplacedPins = pinKeys.filter((p) => pinIndex.pins[p].every(([, , ac]) => !ac));
console.log(`ℹ️  ${pinKeys.length - unplacedPins.length} of ${pinKeys.length} PIN codes have at least one likely constituency; ${unplacedPins.length} have none (the site says so)`);

console.log("\nFile sizes (download size is what a phone actually fetches, compressed)");
for (const path of [ASSEMBLY, LOK_SABHA]) {
  try {
    const kb = (bytes) => `${(bytes / 1024).toFixed(0)} KB`;
    const size = statSync(path).size;
    const compressed = gzipSync(readFileSync(path)).length;
    console.log(`   ${path}: ${kb(size)} (about ${kb(compressed)} to download)`);
  } catch {
    console.log(`   ${path}: missing`);
  }
}

// Shuffle a copy fairly (Fisher–Yates)
function shuffle(list) {
  const copy = [...list];
  for (let i = copy.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [copy[i], copy[j]] = [copy[j], copy[i]];
  }
  return copy;
}

console.log("\n10 random seats to check by hand (at least 2 by-election seats)");
console.log("Open each source link and compare. Margins are in votes.");
const byeRows = shuffle(rows.filter((r) => r.current_mla)).slice(0, 2);
const otherRows = shuffle(rows.filter((r) => !byeRows.includes(r))).slice(0, 10 - byeRows.length);
const sample = [...byeRows, ...otherRows].sort((a, b) => a.ac_no - b.ac_no);
for (const r of sample) {
  const place = assembly.find((p) => p.ac_no === r.ac_no);
  console.log(`\n── ${r.ac_no} ${r.name}${place ? ` · ${place.district} district · Lok Sabha ${place.pc_no} ${pcName.get(place.pc_no) ?? "?"}` : ""}`);
  console.log(`   2023 winner:    ${r.winner} (${r.winner_party})`);
  console.log(`   2023 runner-up: ${r.runner_up} (${r.runner_up_party})`);
  console.log(`   2023 margin:    ${r.margin.toLocaleString("en-IN")} · ${r.status}`);
  console.log(`   Source:         ${r.source_url}`);
  console.log(`   Snapshot date:  ${r.snapshot_date} (ECI data as of ${election.data_as_of})`);
  if (r.current_mla) {
    const m = r.current_mla;
    console.log(`   ★ By-election (${m.by_election}) · current MLA`);
    console.log(`   Winner:         ${m.name} (${m.party}) · ${m.votes.toLocaleString("en-IN")} votes`);
    console.log(`   Runner-up:      ${m.runner_up} (${m.runner_up_party}) · ${m.runner_up_votes.toLocaleString("en-IN")} votes`);
    console.log(`   Margin:         ${m.margin.toLocaleString("en-IN")}`);
    console.log(`   Poll / result:  ${m.poll_date ?? "not in sources"} / ${m.result_declared_on ?? "not in sources"} (ECI page updated ${m.results_page_last_updated})`);
    console.log(`   Source:         ${m.source_url}`);
    console.log(`   Snapshot date:  ${m.snapshot_date}`);
  }
}

if (failures) {
  console.log(`\n❌ ${failures} check(s) failed.`);
  process.exit(1);
}
console.log("\n✅ All checks passed.");
