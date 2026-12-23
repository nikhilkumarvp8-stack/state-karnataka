// The list of Karnataka's 28 Lok Sabha constituencies and their web-address slugs.
// lib/loksabha.json is made by scripts/build-constituency-index.mjs.
import list from "./loksabha.json";

export type LokSabhaSeat = {
  pc_no: number;
  slug: string;
  name: string; // as the Election Commission of India writes it
  name_kn: string; // Kannada name, from data/kannada-names.json (needs review)
  reserved: "SC" | "ST" | null;
  label: [number, number]; // [longitude, latitude] where the name goes on the map
  bbox: [number, number, number, number]; // [west, south, east, north] around the shape
  ac_nos: number[]; // the 8 assembly constituencies inside it
};

export const lokSabhaSeats = list as LokSabhaSeat[];

const bySlug = new Map(lokSabhaSeats.map((s) => [s.slug, s]));
const byNumber = new Map(lokSabhaSeats.map((s) => [s.pc_no, s]));

// Only exact, known slugs are accepted. Anything else (typos, odd characters,
// attempts to inject code) simply isn't in the list, so it gets "not found".
export function findLokSabhaBySlug(slug: string): LokSabhaSeat | undefined {
  return bySlug.get(slug);
}

export function findLokSabhaByNumber(pcNo: number): LokSabhaSeat | undefined {
  return byNumber.get(pcNo);
}

// The web address of one Lok Sabha constituency, e.g. "/explore/lok-sabha/mysore"
export const LOK_SABHA_PATH = "/explore/lok-sabha";
export function lokSabhaPath(s: LokSabhaSeat): string {
  return `${LOK_SABHA_PATH}/${s.slug}`;
}
