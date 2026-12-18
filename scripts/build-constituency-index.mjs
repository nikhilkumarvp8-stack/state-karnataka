// Makes lib/constituencies.json: a small list of all 224 assembly constituencies
// with their web-address "slug" (e.g. "Ron" -> "ron", "K.R.Pura" -> "k-r-pura").
//
// The website uses this list to know which addresses like /explore/ron exist.
// Run it again only if public/data/karnataka-assembly.geojson changes:
//   npm run data:index

import { readFileSync, writeFileSync } from "node:fs";

const INPUT = "public/data/karnataka-assembly.geojson";
const OUTPUT = "lib/constituencies.json";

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
    reserved: p.reserved,
    district: p.district,
    pc_no: p.pc_no,
    pc_name: p.pc_name,
    pc_reserved: p.pc_reserved,
    // Where to write the name on the map, and the box around the shape
    // (for zooming to it). With these here, the map never has to read the
    // big boundary file on the page's main thread.
    label: [p.label_lon, p.label_lat],
    bbox: boundingBox(geometry),
  }))
  .sort((a, b) => a.ac_no - b.ac_no);

// Every slug must be unique and non-empty, or two constituencies would share an address
const seen = new Map();
for (const c of list) {
  if (!c.slug) throw new Error(`Constituency ${c.ac_no} has an empty slug`);
  if (seen.has(c.slug)) {
    throw new Error(`Slug "${c.slug}" is used by both ${seen.get(c.slug)} and ${c.ac_no}`);
  }
  seen.set(c.slug, c.ac_no);
}

writeFileSync(OUTPUT, JSON.stringify(list) + "\n");
console.log(`Wrote ${list.length} constituencies with unique slugs to ${OUTPUT}`);
