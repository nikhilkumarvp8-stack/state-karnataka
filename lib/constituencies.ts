// The list of all 224 assembly constituencies and their web-address slugs.
// lib/constituencies.json is made by scripts/build-constituency-index.mjs.
import list from "./constituencies.json";

export type ConstituencyLink = {
  ac_no: number;
  slug: string;
  name: string; // as the Election Commission of India writes it
  name_kn: string; // Kannada name, from data/kannada-names.json (needs review)
  reserved: "SC" | "ST" | null;
  district: string;
  district_kn: string; // the district's Kannada name, from our district map
  pc_no: number;
  pc_name: string;
  pc_name_kn: string;
  pc_reserved: "SC" | "ST" | null;
  label: [number, number]; // [longitude, latitude] where the name goes on the map
  bbox: [number, number, number, number]; // [west, south, east, north] around the shape
};

export const constituencies = list as ConstituencyLink[];

const bySlug = new Map(constituencies.map((c) => [c.slug, c]));
const byNumber = new Map(constituencies.map((c) => [c.ac_no, c]));

// Only exact, known slugs are accepted. Anything else (typos, odd characters,
// attempts to inject code) simply isn't in the list, so it gets "not found".
export function findBySlug(slug: string): ConstituencyLink | undefined {
  return bySlug.get(slug);
}

export function findByNumber(acNo: number): ConstituencyLink | undefined {
  return byNumber.get(acNo);
}

// The web address of one constituency, e.g. "/explore/ron"
export function constituencyPath(c: ConstituencyLink): string {
  return `/explore/${c.slug}`;
}

// The name to show in the page's language. Official names are English (ECI);
// the Kannada ones are our own and still need review (data/kannada-names.json).
export function placeName(item: { name: string; name_kn: string }, locale: string): string {
  return locale === "kn" ? item.name_kn : item.name;
}
