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

const features = JSON.parse(readFileSync(INPUT, "utf8")).features;
const list = features
  .map(({ properties: p }) => ({
    ac_no: p.ac_no,
    slug: slugify(p.name),
    name: p.name,
    district: p.district,
    pc_name: p.pc_name,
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

writeFileSync(OUTPUT, JSON.stringify(list, null, 1) + "\n");
console.log(`Wrote ${list.length} constituencies with unique slugs to ${OUTPUT}`);
