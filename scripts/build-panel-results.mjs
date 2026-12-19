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
const OUTPUT = "lib/seat-results.json";

const assembly = JSON.parse(readFileSync(ASSEMBLY, "utf8"));
const lokSabha = JSON.parse(readFileSync(LOK_SABHA, "utf8"));

const MONTHS = ["January", "February", "March", "April", "May", "June", "July", "August", "September", "October", "November", "December"];
const monthYear = (iso) => `${MONTHS[Number(iso.slice(5, 7)) - 1]} ${iso.slice(0, 4)}`;
const dayMonthYear = (iso) => `${Number(iso.slice(8, 10))} ${MONTHS[Number(iso.slice(5, 7)) - 1]} ${iso.slice(0, 4)}`;
// ECI pages write "08:55 am On 05/06/2024"
const isoFromPageUpdate = (s) => {
  const m = String(s).match(/On (\d{2})\/(\d{2})\/(\d{4})$/);
  if (!m) throw new Error(`cannot read the date in "${s}"`);
  return `${m[3]}-${m[2]}-${m[1]}`;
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
        elected: `Won by-election, ${m.result_declared_on ? dayMonthYear(m.result_declared_on) : byElectionMonth(m.by_election)}`,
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
    runner_up: r.runner_up,
    runner_up_party: r.runner_up_party,
    source_url: r.source_url,
    data_as_of: lokSabha.data_as_of,
  };
}

if (Object.keys(mla).length !== 224 || Object.keys(mp).length !== 28) {
  throw new Error(`expected 224 MLAs and 28 MPs, found ${Object.keys(mla).length} and ${Object.keys(mp).length}`);
}
writeFileSync(OUTPUT, JSON.stringify({ mla, mp }) + "\n");
console.log(`Wrote ${OUTPUT}: ${Object.keys(mla).length} MLAs, ${Object.keys(mp).length} MPs.`);
