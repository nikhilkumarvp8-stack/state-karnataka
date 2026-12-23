// Downloads Wikidata's Kannada labels for Karnataka's assembly constituencies,
// Lok Sabha constituencies and districts, to cross-check our own Kannada names
// (data/kannada-names.json and the district map). Wikidata is public domain
// (CC0), so the snapshot is kept on GitHub in data/sources/wikidata-kannada-labels/.
//
// These labels are written by volunteers, not by the government: they are only
// used to point out names worth a second look, never copied onto the site.
//
// Run: npm run data:wikidata-kannada

import { createHash } from "node:crypto";
import { mkdirSync, writeFileSync } from "node:fs";

const DIR = "data/sources/wikidata-kannada-labels";
const ENDPOINT = "https://query.wikidata.org/sparql";

// Wikidata's "constituency of the Karnataka Legislative Assembly" is Q54375457.
// Lok Sabha seats: items of the same type as Chikodi Lok Sabha constituency
// (Q3939251) located in Karnataka (Q1185). Districts: "district of India" (Q1149652)
// in Karnataka, or in one of its four divisions.
const queries = {
  assembly: `SELECT ?item ?en ?kn WHERE { ?item wdt:P31 wd:Q54375457 .
    OPTIONAL { ?item rdfs:label ?en FILTER(LANG(?en)="en") }
    OPTIONAL { ?item rdfs:label ?kn FILTER(LANG(?kn)="kn") } }`,
  lokSabha: `SELECT ?item ?en ?kn WHERE { wd:Q3939251 wdt:P31 ?type . ?item wdt:P31 ?type ; wdt:P131 wd:Q1185 .
    OPTIONAL { ?item rdfs:label ?en FILTER(LANG(?en)="en") }
    OPTIONAL { ?item rdfs:label ?kn FILTER(LANG(?kn)="kn") } }`,
  districts: `SELECT ?item ?en ?kn WHERE { ?item wdt:P31 wd:Q1149652 . { ?item wdt:P131 wd:Q1185 } UNION { ?item wdt:P131 ?division . ?division wdt:P131 wd:Q1185 }
    OPTIONAL { ?item rdfs:label ?en FILTER(LANG(?en)="en") }
    OPTIONAL { ?item rdfs:label ?kn FILTER(LANG(?kn)="kn") } }`,
};

mkdirSync(DIR, { recursive: true });
const manifest = {
  source: "Wikidata Query Service (query.wikidata.org)",
  licence: "CC0 1.0 (public domain)",
  purpose: "Cross-check only; not shown on the site.",
  downloaded_on: new Date().toISOString().slice(0, 10),
  files: [],
};

for (const [name, query] of Object.entries(queries)) {
  const url = `${ENDPOINT}?query=${encodeURIComponent(query)}`;
  const res = await fetch(url, {
    headers: { accept: "application/sparql-results+json", "user-agent": "StateKarnatakaDataCheck/1.0" },
  });
  if (!res.ok) throw new Error(`${name}: Wikidata answered ${res.status}`);
  const rows = (await res.json()).results.bindings
    .map((b) => ({
      id: b.item.value.split("/").pop(),
      en: b.en?.value ?? null,
      kn: b.kn?.value ?? null,
    }))
    .sort((a, b) => (a.en ?? "").localeCompare(b.en ?? ""));
  const text = JSON.stringify(rows, null, 1) + "\n";
  writeFileSync(`${DIR}/${name}.json`, text);
  manifest.files.push({
    file: `${name}.json`,
    query,
    rows: rows.length,
    with_kannada: rows.filter((r) => r.kn).length,
    sha256: createHash("sha256").update(text).digest("hex"),
  });
  console.log(`${name}: ${rows.length} items, ${rows.filter((r) => r.kn).length} with Kannada labels`);
}
writeFileSync(`${DIR}/manifest.json`, JSON.stringify(manifest, null, 2) + "\n");
