// Makes docs/i18n/kannada-place-names.md: every constituency and district name
// in English (as ECI writes it) next to our Kannada name, and Wikidata's Kannada
// label where there is one, so a Kannada speaker can check each name.
//
// Run: npm run i18n:places
// (After npm run data:wikidata-kannada, to compare with a fresh Wikidata copy.)

import { readFileSync, writeFileSync } from "node:fs";

const read = (path) => JSON.parse(readFileSync(path, "utf8"));
const names = read("data/kannada-names.json");
const constituencies = read("lib/constituencies.json");
const lokSabha = read("lib/loksabha.json");
const districts = read("public/data/karnataka-districts.geojson").features.map((f) => f.properties);
const wikidata = (file) => read(`data/sources/wikidata-kannada-labels/${file}.json`);
const wdManifest = read("data/sources/wikidata-kannada-labels/manifest.json");

// Compare English names by their letters only, ignoring Wikidata's endings
const key = (en) =>
  String(en)
    .toLowerCase()
    .replace(/\b(assembly|lok sabha|vidhan sabha)?\s*constituency\b|\bdistrict\b/g, "")
    .replace(/[^a-z]/g, "");
// Kannada labels on Wikidata often add "ವಿಧಾನಸಭಾ ಕ್ಷೇತ್ರ", "ಜಿಲ್ಲೆ" or a number
const tidyKannada = (kn) =>
  kn
    ?.replace(/\(.*?\)/g, "")
    .replace(/ವಿಧಾನ ?ಸಭಾ ಕ್ಷೇತ್ರ|ಲೋಕ ?ಸಭೆ (ಚುನಾವಣಾ )?ಕ್ಷೇತ್ರ|ಲೋಕ ?ಸಭಾ ಕ್ಷೇತ್ರ|ಜಿಲ್ಲೆ/g, "")
    .trim() || null;
const same = (a, b) => a.replace(/[\s.\-]/g, "") === b.replace(/[\s.\-]/g, "");

// The few places where Wikidata spells the English name differently from ECI
const WIKIDATA_SPELLING = {
  // ECI name: Wikidata's English name
  chikkodi: "chikodi",
  belgaum: "belagavi",
  gulbarga: "kalaburagi",
  bangalorenorth: "bengalurunorth",
  bangaloresouth: "bengalurusouth",
  chikkballapur: "chikballapur",
  kalaburagi: "kalaburgi",
  chikkamagaluru: "chikmagalur",
  shivamogga: "shimoga",
  tumakuru: "tumkur",
  bagalkote: "bagalkot",
  vijayapura: "vijaypura",
  davanagere: "davangere",
  hadagalli: "hadagali",
  khanapur: "khanapurkarnataka",
  raybag: "raibag",
  sindgi: "sindagi",
};
function wikidataFinder(rows) {
  const byKey = new Map(rows.map((r) => [key(r.en), tidyKannada(r.kn)]));
  return (english) => {
    const k = key(english);
    return byKey.get(k) ?? byKey.get(WIKIDATA_SPELLING[k]) ?? null;
  };
}
const wdAssembly = wikidataFinder(wikidata("assembly"));
const wdLokSabha = wikidataFinder(wikidata("lokSabha"));
const wdDistricts = wikidataFinder(wikidata("districts"));

// For a table cell: "\" first, so the ones added for "|" aren't doubled
const cell = (text) => (text ? String(text).replace(/\\/g, "\\\\").replace(/\|/g, "\\|") : "—");
let differ = 0;
let agree = 0;
function compare(ours, theirs) {
  if (!theirs) return "";
  if (same(ours, theirs)) {
    agree++;
    return "✓ same";
  }
  differ++;
  return `⚠️ ${cell(theirs)}`;
}

const acRows = constituencies.map((c) => {
  const note = names.notes?.assembly?.[c.ac_no] ?? "";
  return `| ${c.ac_no} | ${cell(c.name)} | ${cell(c.name_kn)} | ${compare(c.name_kn, wdAssembly(c.name))} | ${cell(c.district_kn)} | ${note} |`;
});
const pcRows = lokSabha.map((s) => {
  const note = names.notes?.lokSabha?.[s.pc_no] ?? "";
  return `| ${s.pc_no} | ${cell(s.name)} | ${cell(s.name_kn)} | ${compare(s.name_kn, wdLokSabha(s.name))} | ${note} |`;
});
const districtRows = [...districts]
  .sort((a, b) => a.name_en.localeCompare(b.name_en))
  .map((d, i) => `| ${i + 1} | ${cell(d.name_en)} | ${cell(d.name_kn)} | ${compare(d.name_kn, wdDistricts(d.name_en))} | ${names.notes?.districts?.[d.name_en] ?? ""} |`);

const lines = [
  "# Kannada names for constituencies and districts",
  "",
  "> **Status: needs review.** These Kannada names are **not official**. They were",
  "> written by Claude (AI) because no official Kannada list could be downloaded",
  "> from here. Please check every name and mark corrections.",
  "",
  "Made by `npm run i18n:places` from `data/kannada-names.json` (constituencies) and",
  "`public/data/karnataka-districts.geojson` (districts, from OpenStreetMap). To fix a",
  "name, change it in `data/kannada-names.json`, then run `npm run data:index` and",
  "`npm run check:data`.",
  "",
  "**Columns:** the English name is exactly as the Election Commission of India (ECI)",
  "writes it. *Wikidata* is the Kannada label volunteers wrote on Wikidata, a free",
  "public database: ✓ means it agrees with ours, ⚠️ shows its different spelling, and",
  `— means it has none. (Wikidata copy from ${wdManifest.downloaded_on}; it is not official either.)`,
  "",
  `**Summary:** ${constituencies.length} assembly constituencies, ${lokSabha.length} Lok Sabha constituencies, ${districts.length} districts.`,
  `Wikidata agrees on ${agree} names and differs on ${differ}; the rest have no Kannada label there.`,
  "",
  "**The best official source to check against** is the Karnataka Legislative Assembly's",
  "bilingual member list, which gives each constituency's number with its Kannada and",
  `English name: ${names._about.official_source_to_try}`,
  "(It doesn't open from outside India. If you can download it, I can compare every name automatically.)",
  "",
  "People's names (MLAs, MPs, candidates) are not translated: they stay exactly as ECI writes them in English.",
  "",
  "## Lok Sabha constituencies (28)",
  "",
  "| No. | English (ECI) | ಕನ್ನಡ (ours) | Wikidata | Note |",
  "| --- | --- | --- | --- | --- |",
  ...pcRows,
  "",
  "## Districts (31)",
  "",
  "From OpenStreetMap's Kannada names (`name:kn`), checked when the district map was made.",
  "",
  "| # | English | ಕನ್ನಡ (ours) | Wikidata | Note |",
  "| --- | --- | --- | --- | --- |",
  ...districtRows,
  "",
  "## Assembly constituencies (224)",
  "",
  "| No. | English (ECI) | ಕನ್ನಡ (ours) | Wikidata | District | Note |",
  "| --- | --- | --- | --- | --- | --- |",
  ...acRows,
  "",
];
writeFileSync("docs/i18n/kannada-place-names.md", lines.join("\n"));
console.log(`Wrote docs/i18n/kannada-place-names.md — Wikidata agrees on ${agree}, differs on ${differ}`);
