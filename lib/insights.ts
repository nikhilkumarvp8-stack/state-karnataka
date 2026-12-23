// Numbers for the Insights page. Every number is counted here from our verified
// data files, never typed by hand:
//   lib/seat-results.json        current MLAs and MPs (ECI results, by-elections included)
//   lib/constituencies.json      district and reserved category of each seat
//   public/data/karnataka-assembly-2023-results.json   the 2023 election itself
// If a total doesn't add up (224 assembly seats, 28 Lok Sabha seats), the build
// stops with an error, so a wrong chart can never go live.
import seatResults from "./seat-results.json";
import assembly2023 from "../public/data/karnataka-assembly-2023-results.json";
import { constituencies, findByNumber, type ConstituencyLink } from "./constituencies";

type Result = {
  name: string;
  party: string;
  party_short: string | null;
  margin: number;
  elected_on: string;
  by_election?: boolean;
  source_url: string;
  data_as_of: string;
};
type Row2023 = {
  ac_no: number;
  winner_party: string;
  margin: number;
  source_url: string;
  current_mla?: { party: string; source_url: string; result_declared_on?: string | null };
};

const results = seatResults as unknown as { checked_on: string; mla: Record<string, Result>; mp: Record<string, Result> };
const rows2023 = (assembly2023 as unknown as { data_as_of: string; results: Row2023[] }).results;

export const ASSEMBLY_SEATS = 224;
export const LOK_SABHA_SEATS = 28;

function mustEqual(actual: number, expected: number, what: string) {
  if (actual !== expected) throw new Error(`Insights: ${what} adds up to ${actual}, expected ${expected}`);
}

export type PartyCount = { party: string; short: string | null; seats: number };

// Most seats first; equal counts in name order, so the order never depends on chance
function countByParty(list: Result[]): PartyCount[] {
  const counts = new Map<string, PartyCount>();
  for (const r of list) {
    const entry = counts.get(r.party) ?? { party: r.party, short: r.party_short, seats: 0 };
    entry.seats++;
    counts.set(r.party, entry);
  }
  return [...counts.values()].sort((a, b) => b.seats - a.seats || a.party.localeCompare(b.party));
}

const mlaOf = (c: ConstituencyLink): Result => {
  const r = results.mla[String(c.ac_no)];
  if (!r) throw new Error(`Insights: no MLA in lib/seat-results.json for constituency ${c.ac_no}`);
  return r;
};
const latest = (dates: string[]) => dates.reduce((a, b) => (a > b ? a : b));

// ---- 1. Seats held now by party ------------------------------------------------
export function seatsNow() {
  mustEqual(constituencies.length, ASSEMBLY_SEATS, "the constituency list");
  const mlas = constituencies.map(mlaOf);
  const mps = Object.values(results.mp);
  const assembly = countByParty(mlas);
  const lokSabha = countByParty(mps);
  mustEqual(assembly.reduce((t, p) => t + p.seats, 0), ASSEMBLY_SEATS, "seats by party (assembly)");
  mustEqual(lokSabha.reduce((t, p) => t + p.seats, 0), LOK_SABHA_SEATS, "seats by party (Lok Sabha)");
  return {
    assembly,
    lokSabha,
    assemblyAsOf: latest(mlas.map((r) => r.data_as_of)),
    lokSabhaAsOf: latest(mps.map((r) => r.data_as_of)),
    checkedOn: results.checked_on,
  };
}

// ---- 2. Closest and largest winning margins in the 2023 election -----------------
export type Contest = { c: ConstituencyLink; party: string; margin: number; sourceUrl: string };
export function margins2023() {
  mustEqual(rows2023.length, ASSEMBLY_SEATS, "2023 results rows");
  const contests: Contest[] = rows2023.map((r) => {
    const c = findByNumber(r.ac_no);
    if (!c) throw new Error(`Insights: 2023 result for unknown constituency ${r.ac_no}`);
    return { c, party: r.winner_party, margin: r.margin, sourceUrl: r.source_url };
  });
  // Smallest first; equal margins in constituency-number order
  const sorted = [...contests].sort((a, b) => a.margin - b.margin || a.c.ac_no - b.c.ac_no);
  return {
    closest: sorted.slice(0, 10),
    largest: [...sorted].reverse().sort((a, b) => b.margin - a.margin || a.c.ac_no - b.c.ac_no).slice(0, 10),
    asOf: (assembly2023 as unknown as { data_as_of: string }).data_as_of,
  };
}

// ---- 3. Seats by district, coloured by party --------------------------------------
export type DistrictSeats = {
  district: string;
  district_kn: string;
  seats: { c: ConstituencyLink; party: string; short: string | null }[];
  parties: PartyCount[];
};
export function seatsByDistrict(): DistrictSeats[] {
  const byDistrict = new Map<string, DistrictSeats>();
  for (const c of constituencies) {
    const r = mlaOf(c);
    const entry = byDistrict.get(c.district) ?? { district: c.district, district_kn: c.district_kn, seats: [], parties: [] };
    entry.seats.push({ c, party: r.party, short: r.party_short });
    byDistrict.set(c.district, entry);
  }
  const list = [...byDistrict.values()];
  for (const d of list) d.parties = countByParty(d.seats.map((s) => mlaOf(s.c)));
  mustEqual(list.reduce((t, d) => t + d.seats.length, 0), ASSEMBLY_SEATS, "seats by district");
  // Most seats first, then by name
  return list.sort((a, b) => b.seats.length - a.seats.length || a.district.localeCompare(b.district));
}

// ---- 4. Reserved seats by party -----------------------------------------------------
export type Category = "SC" | "ST" | "GEN";
export function reservedByParty() {
  const categories: { category: Category; parties: PartyCount[]; total: number }[] = (["SC", "ST", "GEN"] as const).map(
    (category) => {
      const seats = constituencies.filter((c) => (c.reserved ?? "GEN") === category);
      return { category, parties: countByParty(seats.map(mlaOf)), total: seats.length };
    },
  );
  mustEqual(categories.reduce((t, x) => t + x.total, 0), ASSEMBLY_SEATS, "seats by reserved category");
  for (const x of categories) mustEqual(x.parties.reduce((t, p) => t + p.seats, 0), x.total, `${x.category} seats by party`);
  return categories;
}

// ---- 5. By-elections since 2023 -----------------------------------------------------
export type ByElection = {
  c: ConstituencyLink;
  party2023: string;
  partyNow: string;
  shortNow: string | null;
  changed: boolean;
  electedOn: string; // YYYY-MM
  sourceUrl: string;
  source2023Url: string;
};
export function byElections(): ByElection[] {
  return rows2023
    .filter((r) => r.current_mla)
    .map((r) => {
      const c = findByNumber(r.ac_no)!;
      const now = mlaOf(c);
      return {
        c,
        party2023: r.winner_party,
        partyNow: now.party,
        shortNow: now.party_short,
        changed: now.party !== r.winner_party,
        electedOn: now.elected_on,
        sourceUrl: r.current_mla!.source_url,
        source2023Url: r.source_url,
      };
    })
    .sort((a, b) => a.electedOn.localeCompare(b.electedOn) || a.c.ac_no - b.c.ac_no);
}

// Short party names for 2023 winners that no longer hold a seat aren't in
// seat-results.json, so they're looked up from any seat that party holds now
export function shortName(party: string): string | null {
  for (const r of Object.values(results.mla)) if (r.party === party) return r.party_short;
  for (const r of Object.values(results.mp)) if (r.party === party) return r.party_short;
  return null;
}
