// "Over or Under": the daily questions.
//
// Same questions for everyone each day: the date (in India) is turned into a
// number, and that number "shuffles" the facts the same way every time. Like
// shuffling a pack of cards in exactly the same way whenever you start from the
// same card order: everyone who starts from "23 December 2026" gets the same 5
// questions, and tomorrow's date gives a different 5. Nothing is random per
// visitor, and nothing needs a server or a list of past days.

export type GameSeat = {
  ac_no: number;
  slug: string;
  name: string;
  name_kn: string;
  district: string;
  district_kn: string;
  pc_no: number;
  pc_name: string;
  pc_name_kn: string;
  reserved: "SC" | "ST" | null;
  margin2023: number;
  winner2023: string;
  party2023: string;
  source2023: string;
  // source is left out when it is the same page as source2023 (most seats), to keep the page small
  mla: { name: string; party: string; elected_on: string; by_election: boolean; source?: string };
};
export type GameMp = {
  pc_no: number;
  slug: string;
  name: string;
  name_kn: string;
  margin2024: number;
  mp: { name: string; party: string; source: string };
};
export type GamePool = { seats: GameSeat[]; mps: GameMp[]; districts: { en: string; kn: string }[] };

export type Question =
  // "Was the winning margin in Sira in 2023 over or under 10,000 votes?"
  | { kind: "margin2023"; seat: GameSeat; threshold: number; answer: "over" | "under" }
  // "Was the winning margin in the Mysore Lok Sabha seat in 2024 over or under 1,00,000 votes?"
  | { kind: "margin2024"; mp: GameMp; threshold: number; answer: "over" | "under" }
  // "Is Ron in Gadag district?"
  | { kind: "district"; seat: GameSeat; district: { en: string; kn: string }; answer: "yes" | "no" }
  // "Is Sira part of the Chitradurga Lok Sabha seat?"
  | { kind: "lokSabha"; seat: GameSeat; mp: GameMp; answer: "yes" | "no" }
  // "Is Sira reserved for Scheduled Castes (SC)?"
  | { kind: "reserved"; seat: GameSeat; category: "SC" | "ST"; answer: "yes" | "no" };

export const QUESTIONS_PER_DAY = 5;
export const FIRST_DAY = "2026-12-23"; // game #1

// Today's date in India (YYYY-MM-DD), so everyone switches at midnight in Karnataka
export function todayInIndia(now = new Date()): string {
  return new Intl.DateTimeFormat("en-CA", { timeZone: "Asia/Kolkata", year: "numeric", month: "2-digit", day: "2-digit" }).format(now);
}

// "2026-12-24" -> 2 (days since the first game, plus one)
export function gameNumber(date: string): number {
  const day = (d: string) => Date.UTC(Number(d.slice(0, 4)), Number(d.slice(5, 7)) - 1, Number(d.slice(8, 10)));
  return Math.round((day(date) - day(FIRST_DAY)) / 86_400_000) + 1;
}

// The day before a YYYY-MM-DD date (for counting a streak)
export function previousDay(date: string): string {
  const d = new Date(Date.UTC(Number(date.slice(0, 4)), Number(date.slice(5, 7)) - 1, Number(date.slice(8, 10)) - 1));
  return d.toISOString().slice(0, 10);
}

// Turns text like "2026-12-23" into a number (the FNV-1a hash)
function hash(text: string): number {
  let h = 0x811c9dc5;
  for (let i = 0; i < text.length; i++) {
    h ^= text.charCodeAt(i);
    h = Math.imul(h, 0x01000193);
  }
  return h >>> 0;
}

// A "seeded" random number maker (mulberry32): the same seed always gives the
// same list of numbers between 0 and 1
function seeded(seed: number): () => number {
  let a = seed;
  return () => {
    a = (a + 0x6d2b79f5) | 0;
    let t = Math.imul(a ^ (a >>> 15), 1 | a);
    t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t;
    return ((t ^ (t >>> 14)) >>> 0) / 4_294_967_296;
  };
}

// Round numbers to ask about. One is picked near the real margin (never equal
// to it), so the question is neither impossible nor obvious.
const THRESHOLDS = [500, 1_000, 2_000, 5_000, 10_000, 15_000, 20_000, 25_000, 30_000, 40_000, 50_000, 75_000, 1_00_000, 1_50_000, 2_00_000, 2_50_000, 3_00_000];
function pickThreshold(margin: number, random: () => number): number {
  const near = THRESHOLDS.filter((n) => n !== margin && n > margin / 3 && n < margin * 3);
  const options = near.length ? near : THRESHOLDS.filter((n) => n !== margin);
  return options[Math.floor(random() * options.length)];
}

export function questionsFor(date: string, pool: GamePool): Question[] {
  const random = seeded(hash(`state-karnataka:${date}`));
  const pick = <T,>(list: T[]) => list[Math.floor(random() * list.length)];
  const yes = () => random() < 0.5;

  // Four different constituencies today, one for each kind of assembly question.
  // Most seats aren't reserved, so for that question a reserved seat is chosen
  // half the time; otherwise "No" would nearly always be the answer.
  const seats = [...pool.seats];
  const take = (from: GameSeat[]) => {
    const seat = from[Math.floor(random() * from.length)];
    seats.splice(seats.indexOf(seat), 1);
    return seat;
  };
  const reservedSeat = yes() ? take(seats.filter((s) => s.reserved)) : take(seats);
  const marginSeat = take(seats);
  const districtSeat = take(seats);
  const lokSabhaSeat = take(seats);

  const mp = pick(pool.mps);
  const margin2024Threshold = pickThreshold(mp.margin2024, random);

  const districtTrue = yes();
  const otherDistricts = pool.districts.filter((d) => d.en !== districtSeat.district);
  const district = districtTrue ? { en: districtSeat.district, kn: districtSeat.district_kn } : pick(otherDistricts);

  const lokSabhaTrue = yes();
  const ownMp = pool.mps.find((m) => m.pc_no === lokSabhaSeat.pc_no)!;
  const askedMp = lokSabhaTrue ? ownMp : pick(pool.mps.filter((m) => m.pc_no !== lokSabhaSeat.pc_no));

  // A reserved seat is asked about its own category (Yes); any other seat about a
  // category it doesn't have (No)
  const own = reservedSeat.reserved;
  const category: "SC" | "ST" = own ?? (yes() ? "SC" : "ST");

  const marginThreshold = pickThreshold(marginSeat.margin2023, random);
  const questions: Question[] = [
    { kind: "margin2023", seat: marginSeat, threshold: marginThreshold, answer: marginSeat.margin2023 > marginThreshold ? "over" : "under" },
    { kind: "district", seat: districtSeat, district, answer: district.en === districtSeat.district ? "yes" : "no" },
    { kind: "lokSabha", seat: lokSabhaSeat, mp: askedMp, answer: askedMp.pc_no === lokSabhaSeat.pc_no ? "yes" : "no" },
    { kind: "reserved", seat: reservedSeat, category, answer: reservedSeat.reserved === category ? "yes" : "no" },
    { kind: "margin2024", mp, threshold: margin2024Threshold, answer: mp.margin2024 > margin2024Threshold ? "over" : "under" },
  ];
  // Mix up the order too, the same way for everyone
  for (let i = questions.length - 1; i > 0; i--) {
    const j = Math.floor(random() * (i + 1));
    [questions[i], questions[j]] = [questions[j], questions[i]];
  }
  return questions;
}
