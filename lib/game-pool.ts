// The facts the "Over or Under" game can ask about, taken only from our verified
// data files (never typed by hand):
//   lib/constituencies.json   district, Lok Sabha seat and reserved category
//   public/data/karnataka-assembly-2023-results.json   2023 winning margins
//   lib/seat-results.json     current MLAs and MPs, with their ECI sources
// Made on the server and handed to the game, so visitors' browsers never
// download anything they don't need.
import seatResults from "./seat-results.json";
import assembly2023 from "../public/data/karnataka-assembly-2023-results.json";
import { constituencies } from "./constituencies";
import { lokSabhaSeats } from "./loksabha";
import type { GamePool } from "./game";

type Result = { name: string; party: string; party_short: string | null; margin: number; elected_on: string; by_election?: boolean; source_url: string };
type Row2023 = { ac_no: number; winner: string; winner_party: string; margin: number; source_url: string };

export function buildGamePool(): GamePool {
  const results = seatResults as unknown as { mla: Record<string, Result>; mp: Record<string, Result> };
  const rows = new Map((assembly2023 as unknown as { results: Row2023[] }).results.map((r) => [r.ac_no, r]));

  const seats = constituencies.map((c) => {
    const r2023 = rows.get(c.ac_no);
    const mla = results.mla[String(c.ac_no)];
    if (!r2023 || !mla) throw new Error(`Game: missing verified result for constituency ${c.ac_no}`);
    return {
      ac_no: c.ac_no,
      slug: c.slug,
      name: c.name,
      name_kn: c.name_kn,
      district: c.district,
      district_kn: c.district_kn,
      pc_no: c.pc_no,
      pc_name: c.pc_name,
      pc_name_kn: c.pc_name_kn,
      reserved: c.reserved,
      margin2023: r2023.margin,
      winner2023: r2023.winner,
      party2023: r2023.winner_party,
      source2023: r2023.source_url,
      mla: {
        name: mla.name,
        party: mla.party,
        elected_on: mla.elected_on,
        by_election: Boolean(mla.by_election),
        ...(mla.source_url === r2023.source_url ? {} : { source: mla.source_url }),
      },
    };
  });
  const mps = lokSabhaSeats.map((s) => {
    const mp = results.mp[String(s.pc_no)];
    if (!mp) throw new Error(`Game: missing verified result for Lok Sabha seat ${s.pc_no}`);
    return {
      pc_no: s.pc_no,
      slug: s.slug,
      name: s.name,
      name_kn: s.name_kn,
      margin2024: mp.margin,
      mp: { name: mp.name, party: mp.party, source: mp.source_url },
    };
  });
  const districts = [...new Map(constituencies.map((c) => [c.district, { en: c.district, kn: c.district_kn }])).values()];
  return { seats, mps, districts };
}
