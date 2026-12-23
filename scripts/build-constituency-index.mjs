// Makes two small lists with web-address "slugs":
//   lib/constituencies.json  all 224 assembly constituencies
//                            ("Ron" -> "ron", "K.R.Pura" -> "k-r-pura")
//   lib/loksabha.json        all 28 Lok Sabha constituencies
//                            ("Bangalore Central" -> "bangalore-central"), with the
//                            assembly constituencies inside each one
//
// The website uses these lists to know which addresses like /explore/ron and
// /explore/lok-sabha/bangalore-central exist. Run it again only if the boundary
// files in public/data change:
//   npm run data:index

import { readFileSync, writeFileSync } from "node:fs";

const INPUT = "public/data/karnataka-assembly.geojson";
const OUTPUT = "lib/constituencies.json";
const LS_INPUT = "public/data/karnataka-loksabha.geojson";
const DISTRICTS = "public/data/karnataka-districts.geojson";

// Kannada district names, hand-checked in our district map (name_kn)
const districtKannada = new Map(
  JSON.parse(readFileSync(DISTRICTS, "utf8")).features.map((f) => [f.properties.name_en, f.properties.name_kn]),
);
const LS_OUTPUT = "lib/loksabha.json";

// Kannada constituency names, by number. Not official yet: see the "_about"
// note in that file and docs/i18n/kannada-place-names.md.
const KANNADA_NAMES = JSON.parse(readFileSync("data/kannada-names.json", "utf8"));

// "C.V. Raman Nagar" -> "c-v-raman-nagar": lower case, and every run of
// characters that isn't a letter or number becomes a single hyphen.
function slugify(name) {
  return name
    .normalize("NFKD")
    .replace(/[\u0300-\u036f]/g, "") // drop accents, if any
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/^-+|-+$/g, "");
}

// [west, south, east, north] around a constituency's shape, rounded to ~11 m
function boundingBox(geometry) {
  const rings = geometry.type === "Polygon" ? geometry.coordinates : geometry.coordinates.flat();
  let w = Infinity, s = Infinity, e = -Infinity, n = -Infinity;
  for (const ring of rings) for (const [lon, lat] of ring) {
    w = Math.min(w, lon); e = Math.max(e, lon); s = Math.min(s, lat); n = Math.max(n, lat);
  }
  const r = (x) => Math.round(x * 1e4) / 1e4;
  return [r(w), r(s), r(e), r(n)];
}

const features = JSON.parse(readFileSync(INPUT, "utf8")).features;
const list = features
  .map(({ properties: p, geometry }) => ({
    ac_no: p.ac_no,
    slug: slugify(p.name),
    name: p.name,
    name_kn: KANNADA_NAMES.assembly[p.ac_no] ?? null,
    reserved: p.reserved,
    district: p.district,
    district_kn: districtKannada.get(p.district) ?? null,
    pc_no: p.pc_no,
    pc_name: p.pc_name,
    pc_name_kn: KANNADA_NAMES.lokSabha[p.pc_no] ?? null,
    pc_reserved: p.pc_reserved,
    // Where to write the name on the map, and the box around the shape
    // (for zooming to it). With these here, the map never has to read the
    // big boundary file on the page's main thread.
    label: [p.label_lon, p.label_lat],
    bbox: boundingBox(geometry),
  }))
  .sort((a, b) => a.ac_no - b.ac_no);

const noKannada = [...new Set(list.filter((c) => !c.district_kn).map((c) => c.district))];
if (noKannada.length) throw new Error(`No Kannada name on the district map for: ${noKannada.join(", ")}`);
const noKannadaName = list.filter((c) => !c.name_kn || !c.pc_name_kn).map((c) => c.ac_no);
if (noKannadaName.length) throw new Error(`No Kannada name in data/kannada-names.json for constituencies: ${noKannadaName.join(", ")}`);

// Every slug must be unique and non-empty, or two constituencies would share an address
const seen = new Map();
for (const c of list) {
  if (!c.slug) throw new Error(`Constituency ${c.ac_no} has an empty slug`);
  // /explore/lok-sabha is the Lok Sabha map, so no assembly constituency may use that slug
  if (c.slug === "lok-sabha") throw new Error(`Constituency ${c.ac_no} would clash with /explore/lok-sabha`);
  if (seen.has(c.slug)) {
    throw new Error(`Slug "${c.slug}" is used by both ${seen.get(c.slug)} and ${c.ac_no}`);
  }
  seen.set(c.slug, c.ac_no);
}

writeFileSync(OUTPUT, JSON.stringify(list) + "\n");
console.log(`Wrote ${list.length} constituencies with unique slugs to ${OUTPUT}`);

// ---- Lok Sabha constituencies ------------------------------------------------
const lsFeatures = JSON.parse(readFileSync(LS_INPUT, "utf8")).features;
const lsList = lsFeatures
  .map(({ properties: p, geometry }) => ({
    pc_no: p.pc_no,
    slug: slugify(p.name),
    name: p.name,
    name_kn: KANNADA_NAMES.lokSabha[p.pc_no] ?? null,
    reserved: p.reserved,
    label: [p.label_lon, p.label_lat],
    bbox: boundingBox(geometry),
    // The assembly constituencies that make up this seat, by number
    ac_nos: list.filter((c) => c.pc_no === p.pc_no).map((c) => c.ac_no),
  }))
  .sort((a, b) => a.pc_no - b.pc_no);

const lsSeen = new Map();
for (const s of lsList) {
  if (!s.slug) throw new Error(`Lok Sabha seat ${s.pc_no} has an empty slug`);
  if (lsSeen.has(s.slug)) throw new Error(`Lok Sabha slug "${s.slug}" is used by both ${lsSeen.get(s.slug)} and ${s.pc_no}`);
  lsSeen.set(s.slug, s.pc_no);
  if (!s.name_kn) throw new Error(`No Kannada name in data/kannada-names.json for Lok Sabha seat ${s.pc_no}`);
  if (s.ac_nos.length === 0) throw new Error(`Lok Sabha seat ${s.pc_no} has no assembly constituencies`);
}
const covered = lsList.reduce((t, s) => t + s.ac_nos.length, 0);
if (lsList.length !== 28 || covered !== list.length) {
  throw new Error(`expected 28 Lok Sabha seats covering all ${list.length} assembly constituencies, found ${lsList.length} covering ${covered}`);
}

writeFileSync(LS_OUTPUT, JSON.stringify(lsList) + "\n");
console.log(`Wrote ${lsList.length} Lok Sabha constituencies with unique slugs to ${LS_OUTPUT}`);
