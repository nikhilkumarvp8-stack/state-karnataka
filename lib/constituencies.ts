// The list of all 224 assembly constituencies and their web-address slugs.
// lib/constituencies.json is made by scripts/build-constituency-index.mjs.
import list from "./constituencies.json";

export type ConstituencyLink = {
  ac_no: number;
  slug: string;
  name: string;
  district: string;
  pc_name: string;
};

export const constituencies: ConstituencyLink[] = list;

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
