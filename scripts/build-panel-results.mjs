// Makes lib/seat-results.json: just what the constituency panel shows (current
// MLA and MP, runner-up, margin, when elected, source and date), taken from the
// two checked election files. The panel loads this small file only when the map
// is opened, so the rest of the site stays fast.
//
// Run with: npm run data:panel   (npm run data:results runs it too)
//
// Nothing here is typed in by hand: every name, number, date and link is copied
// from public/data/karnataka-assembly-2023-results.json and
// public/data/karnataka-loksabha-2024-results.json.

import { readFileSync, writeFileSync } from "node:fs";

const ASSEMBLY = "public/data/karnataka-assembly-2023-results.json";
const LOK_SABHA = "public/data/karnataka-loksabha-2024-results.json";
const SHORT_NAMES = "public/data/karnataka-party-short-names.json";
const COLOURS = "lib/party-colours.json";
const CHECKED = "data/checked.json"; // when the data was last checked against ECI
const OUTPUT = "lib/seat-results.json";

const assembly = JSON.parse(readFileSync(ASSEMBLY, "utf8"));
const lokSabha = JSON.parse(readFileSync(LOK_SABHA, "utf8"));
const shortNames = JSON.parse(readFileSync(SHORT_NAMES, "utf8")).short_names;
const colours = JSON.parse(readFileSync(COLOURS, "utf8"));
const checkedOn = JSON.parse(readFileSync(CHECKED, "utf8")).checked_on;
if (!/^\d{4}-\d{2}-\d{2}$/.test(checkedOn)) throw new Error(`${CHECKED}: checked_on must be a date like 2026-12-19`);

const MONTHS = ["January", "February", "March", "April", "May", "June", "July", "August", "September", "October", "November", "December"];
const monthYear = (iso) => `${MONTHS[Number(iso.slice(5, 7)) - 1]} ${iso.slice(0, 4)}`;
// ECI pages write "08:55 am On 05/06/2024"
const isoFromPageUpdate = (s) => {
  const m = String(s).match(/On (\d{2})\/(\d{2})\/(\d{4})$/);
  if (!m) throw new Error(`cannot read the date in "${s}"`);
  return `${m[3]}-${m[2]}-${m[1]}`;
};
// "2024-11-23" or "November 2024" -> "2024-11", so the site can write the month in any language
const isoMonth = (text) => {
  const iso = String(text).match(/^(\d{4})-(\d{2})/);
  if (iso) return `${iso[1]}-${iso[2]}`;
  const [month, year] = String(text).split(" ");
  const index = MONTHS.indexOf(month);
  if (index < 0 || !/^\d{4}$/.test(year)) throw new Error(`cannot read the month in "${text}"`);
  return `${year}-${String(index + 1).padStart(2, "0")}`;
};
// "Results November-2024" -> "November 2024"
const byElectionMonth = (s) => {
  const m = String(s).match(/^Results ([A-Z][a-z]+)-(\d{4})$/);
  if (!m || !MONTHS.includes(m[1])) throw new Error(`cannot read the by-election name "${s}"`);
  return `${m[1]} ${m[2]}`;
};

const mla = {};
for (const r of assembly.results) {
  const m = r.current_mla;
  mla[r.ac_no] = m
    ? {
        name: m.name,
        party: m.party,
        margin: m.margin,
        // Always "month year", e.g. "Won by-election, May 2026"
        elected: `Won by-election, ${m.result_declared_on ? monthYear(m.result_declared_on) : byElectionMonth(m.by_election)}`,
        by_election: true,
        elected_on: isoMonth(m.result_declared_on ?? byElectionMonth(m.by_election)),
        runner_up: m.runner_up,
        runner_up_party: m.runner_up_party,
        source_url: m.source_url,
        data_as_of: m.result_declared_on ?? isoFromPageUpdate(m.results_page_last_updated),
      }
    : {
        name: r.winner,
        party: r.winner_party,
        margin: r.margin,
        elected: `Elected ${monthYear(assembly.data_as_of)}`,
        by_election: false,
        elected_on: isoMonth(assembly.data_as_of),
        runner_up: r.runner_up,
        runner_up_party: r.runner_up_party,
        source_url: r.source_url,
        data_as_of: assembly.data_as_of,
      };
}

const mp = {};
for (const r of lokSabha.results) {
  mp[r.pc_no] = {
    name: r.winner,
    party: r.winner_party,
    margin: r.margin,
    elected: `Elected ${monthYear(lokSabha.data_as_of)}`,
    elected_on: isoMonth(lokSabha.data_as_of),
    runner_up: r.runner_up,
    runner_up_party: r.runner_up_party,
    source_url: r.source_url,
    data_as_of: lokSabha.data_as_of,
  };
}

if (Object.keys(mla).length !== 224 || Object.keys(mp).length !== 28) {
  throw new Error(`expected 224 MLAs and 28 MPs, found ${Object.keys(mla).length} and ${Object.keys(mp).length}`);
}

// ECI's short name for each party, where ECI has one (e.g. "INC")
for (const r of [...Object.values(mla), ...Object.values(mp)]) r.party_short = shortNames[r.party] ?? null;

// The map legend: seats held by each party's current MLAs, counted from the data.
// Biggest first; equal counts in alphabetical order.
const seats = new Map();
for (const r of Object.values(mla)) seats.set(r.party, (seats.get(r.party) ?? 0) + 1);
const legend = [...seats]
  .sort((a, b) => b[1] - a[1] || a[0].localeCompare(b[0]))
  .map(([party, count]) => ({ party, short: shortNames[party] ?? null, seats: count }));
const total = legend.reduce((t, p) => t + p.seats, 0);
if (total !== 224) throw new Error(`legend seats add up to ${total}, not 224`);

// The same for the Lok Sabha map: seats held by each party's MPs
const lsSeats = new Map();
for (const r of Object.values(mp)) lsSeats.set(r.party, (lsSeats.get(r.party) ?? 0) + 1);
const legendLokSabha = [...lsSeats]
  .sort((a, b) => b[1] - a[1] || a[0].localeCompare(b[0]))
  .map(([party, count]) => ({ party, short: shortNames[party] ?? null, seats: count }));
const lsTotal = legendLokSabha.reduce((t, p) => t + p.seats, 0);
if (lsTotal !== 28) throw new Error(`Lok Sabha legend seats add up to ${lsTotal}, not 28`);
// Every party that holds a seat must have a colour chosen on purpose
const noColour = [...new Set([...legend.map((p) => p.party), ...Object.values(mp).map((r) => r.party)])].filter((p) => !colours[p]);
if (noColour.length) throw new Error(`no colour chosen in ${COLOURS} for: ${noColour.join(", ")}`);

writeFileSync(OUTPUT, JSON.stringify({ checked_on: checkedOn, legend, legend_lok_sabha: legendLokSabha, mla, mp }) + "\n");
console.log(`Wrote ${OUTPUT}: ${Object.keys(mla).length} MLAs, ${Object.keys(mp).length} MPs.`);
console.log(`Seats held now: ${legend.map((p) => `${p.short ?? p.party} ${p.seats}`).join(", ")} (total ${total})`);
console.log(`Lok Sabha seats: ${legendLokSabha.map((p) => `${p.short ?? p.party} ${p.seats}`).join(", ")} (total ${lsTotal})`);
