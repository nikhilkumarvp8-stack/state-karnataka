"use client";

import { useEffect, useId, useMemo, useRef, useState, type Ref } from "react";
import { constituencies, findByNumber, placeName, type ConstituencyLink } from "@/lib/constituencies";
import { loadSeatResults, type SeatResultsData } from "./SeatResults";
import { useI18n } from "./I18nProvider";
import { format, rich } from "@/lib/i18n/format";
import type { Locale } from "@/lib/i18n/config";

// ---- PIN codes --------------------------------------------------------------
// India Post's directory (lib/pincode-index.json, made by npm run data:pincodes):
// PIN code -> its post offices, each [office name, district, likely assembly
// constituency number, or 0 if its location couldn't be used]. About 68 KB, so
// it is only downloaded when someone starts typing a PIN code.
//
// Privacy: the PIN code is looked up here, in the visitor's own browser. It is
// never sent to any server, put in the web address, saved, logged or tracked.
// (The lookup file is the same download for everyone, whatever they type.)
type PincodeIndex = {
  data_as_of: string; // dd/mm/yyyy, as data.gov.in shows it
  source_url: string;
  licence_url: string;
  attribution: string;
  district_names: Record<string, { en: string; kn: string }>; // India Post's name -> our map's names
  pins: Record<string, [string, string, number][]>;
};
let pincodePromise: Promise<PincodeIndex> | null = null;
function loadPincodes(): Promise<PincodeIndex> {
  pincodePromise ??= import("@/lib/pincode-index.json")
    .then((m) => m.default as unknown as PincodeIndex)
    .catch((error) => {
      pincodePromise = null;
      throw error;
    });
  return pincodePromise;
}

// ECI's official voter search (linked from eci.gov.in as "Search Electoral Roll")
const ECI_VOTER_SEARCH = "https://electoralsearch.eci.gov.in/";

type PinSeat = { c: ConstituencyLink; offices: string[] };
type PinResult = {
  pin: string;
  offices: number; // post offices with this PIN
  districts: string[];
  seats: PinSeat[]; // likely constituencies, most post offices first
};
function lookUpPin(index: PincodeIndex, pin: string): PinResult | null {
  const rows = index.pins[pin];
  if (!rows) return null;
  const bySeat = new Map<number, string[]>();
  for (const [office, , acNo] of rows) if (acNo) bySeat.set(acNo, [...(bySeat.get(acNo) ?? []), office]);
  const seats = [...bySeat]
    .map(([acNo, offices]) => ({ c: findByNumber(acNo), offices }))
    .filter((x): x is PinSeat => Boolean(x.c))
    .sort((a, b) => b.offices.length - a.offices.length || a.c.ac_no - b.c.ac_no);
  return { pin, offices: rows.length, districts: [...new Set(rows.map(([, d]) => d))], seats };
}
// India Post writes districts in capitals ("BAGALKOT"); show our map's name for the
// page's language instead ("Bagalkote" / "ಬಾಗಲಕೋಟೆ")
const titleCase = (s: string) => s.toLowerCase().replace(/\b[a-z]/g, (ch) => ch.toUpperCase());
const districtName = (index: PincodeIndex, name: string, locale: Locale) => index.district_names[name]?.[locale] ?? titleCase(name);

// What kind of search is this? Only digits that passed these checks are ever
// shown back on the page; anything else typed is never repeated.
type PinQuery =
  | { kind: "none" } // a normal name / number / district search
  | { kind: "partial" } // 4–5 digits: probably a PIN being typed
  | { kind: "too-long" } // 7 or more digits
  | { kind: "mixed" } // digits mixed with letters, e.g. "56000l"
  | { kind: "pin"; pin: string }; // exactly 6 digits
function classify(query: string): PinQuery {
  const text = query.trim();
  const digitCount = (text.match(/\d/g) ?? []).length;
  if (/^[\d\s-]+$/.test(text)) {
    const digits = text.replace(/\D/g, "");
    if (digits.length === 6) return { kind: "pin", pin: digits };
    if (digits.length > 6) return { kind: "too-long" };
    if (digits.length >= 4) return { kind: "partial" };
    return { kind: "none" }; // 1–3 digits: a constituency number, e.g. 162
  }
  if (digitCount >= 4) return { kind: "mixed" };
  return { kind: "none" };
}

// "K.R. Pura" and "kr pura" should both match "K.R.Pura": compare letters and numbers
// only. Kannada letters are kept, so "ಮೈಸೂರು" works too.
const simplify = (text: string) => text.toLowerCase().replace(/[^a-z0-9\u0C80-\u0CFF]/g, "");

// ECI still uses some old English spellings ("Gulbarga Uttar", "Mangalore").
// These let today's spellings find them too: "Kalaburagi" also searches "Gulbarga".
const NEW_SPELLINGS: [string, string][] = [
  ["bengaluru", "bangalore"],
  ["belagavi", "belgaum"],
  ["vijayapura", "bijapur"],
  ["kalaburagi", "gulbarga"],
  ["ballari", "bellary"],
  ["shivamogga", "shimoga"],
  ["tumakuru", "tumkur"],
  ["mangaluru", "mangalore"],
  ["chikkamagaluru", "chikmagalur"],
  ["mysuru", "mysore"],
  ["hubballi", "hubli"],
];

// Everything a constituency can be found by, best match first: its own names
// (English and Kannada), then its district, then its Lok Sabha seat
const searchText = new Map(
  constituencies.map((c) => [
    c.ac_no,
    [
      [c.name, c.name_kn],
      [c.district, c.district_kn],
      [c.pc_name, c.pc_name_kn],
    ].map((names) => names.map(simplify)),
  ]),
);

// 0 = the name matches, 1 = the district, 2 = the Lok Sabha seat, -1 = no match
function matchRank(c: ConstituencyLink, query: string): number {
  const q = simplify(query);
  if (!q || String(c.ac_no) === q) return 0; // empty search shows the whole list
  const queries = [q, ...NEW_SPELLINGS.filter(([now]) => q.includes(now)).map(([now, old]) => q.replace(now, old))];
  return searchText.get(c.ac_no)!.findIndex((names) => names.some((text) => queries.some((x) => text.includes(x))));
}

function search(query: string): ConstituencyLink[] {
  return constituencies
    .map((c) => ({ c, rank: matchRank(c, query) }))
    .filter((x) => x.rank >= 0)
    .sort((a, b) => a.rank - b.rank || a.c.ac_no - b.c.ac_no)
    .map((x) => x.c);
}

const linkClass =
  "font-medium text-brand-red underline decoration-brand-red/30 underline-offset-2 hover:decoration-brand-red focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-brand-red";

type Props = {
  selectedId: number | null;
  onChoose: (acNo: number) => void;
  inputRef?: Ref<HTMLInputElement>;
  // For other uses, like the two boxes on the Compare page: their own words,
  // no PIN code search, and no page-wide margins
  label?: string;
  hint?: string;
  placeholder?: string;
  pinSearch?: boolean;
  compact?: boolean;
};

// A search box with a drop-down list, usable with only a keyboard:
//   Tab to it, type to filter, ↓/↑ to move, Enter to open, Escape to close the list.
// It follows the standard "combobox" pattern, so screen readers know how to use it.
// Typing a 6-digit PIN code shows its likely constituencies below the box instead.
export default function ConstituencySearch({ selectedId, onChoose, inputRef, label, hint, placeholder, pinSearch = true, compact = false }: Props) {
  const { locale, t } = useI18n();
  const english = locale === "en" ? undefined : "en"; // names from official data stay in English
  const [query, setQuery] = useState("");
  const [open, setOpen] = useState(false);
  const [active, setActive] = useState(-1); // which option is highlighted (-1 = none)
  const listId = useId();
  const listRef = useRef<HTMLUListElement>(null);

  // ---- PIN code search ----
  const pinQuery = useMemo<PinQuery>(() => (pinSearch ? classify(query) : { kind: "none" }), [query, pinSearch]);
  const pinMode = pinQuery.kind !== "none";
  const [pinIndex, setPinIndex] = useState<PincodeIndex | null>(null);
  const [seatData, setSeatData] = useState<SeatResultsData | null>(null);
  const [pinError, setPinError] = useState(false);
  const wantsPinData = pinQuery.kind === "pin" || pinQuery.kind === "partial";
  useEffect(() => {
    if (!wantsPinData || (pinIndex && seatData)) return;
    let current = true;
    Promise.all([loadPincodes(), loadSeatResults()])
      .then(([index, seats]) => {
        if (!current) return;
        setPinIndex(index);
        setSeatData(seats);
      })
      .catch(() => current && setPinError(true));
    return () => {
      current = false;
    };
  }, [wantsPinData, pinIndex, seatData]);

  const { pinResult, results } = useMemo(() => {
    if (!pinMode) return { pinResult: null, results: search(query) };
    const found = pinQuery.kind === "pin" && pinIndex ? lookUpPin(pinIndex, pinQuery.pin) : null;
    return { pinResult: found, results: [] as ConstituencyLink[] };
  }, [query, pinMode, pinQuery, pinIndex]);

  // Karnataka's PIN range, from India Post's list itself (for the "not found" message)
  const pinRange = useMemo(() => {
    if (!pinIndex) return null;
    const keys = Object.keys(pinIndex.pins).sort();
    return keys.length ? ([keys[0], keys[keys.length - 1]] as const) : null;
  }, [pinIndex]);

  // One likely constituency: open it on the map straight away (once per PIN code)
  const autoOpenedRef = useRef<string | null>(null);
  useEffect(() => {
    if (!pinResult || pinResult.seats.length !== 1) return;
    if (autoOpenedRef.current === pinResult.pin) return;
    autoOpenedRef.current = pinResult.pin;
    onChoose(pinResult.seats[0].c.ac_no);
  }, [pinResult, onChoose]);

  const optionId = (c: ConstituencyLink) => `${listId}-option-${c.ac_no}`;
  const activeOption = open && active >= 0 ? results[active] : undefined;

  // Keep the highlighted option scrolled into view
  useEffect(() => {
    if (!activeOption) return;
    document.getElementById(optionId(activeOption))?.scrollIntoView({ block: "nearest" });
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [activeOption]);

  function choose(c: ConstituencyLink) {
    setOpen(false);
    setActive(-1);
    setQuery("");
    onChoose(c.ac_no);
  }

  function onKeyDown(event: React.KeyboardEvent<HTMLInputElement>) {
    switch (event.key) {
      case "ArrowDown":
        if (pinMode) return;
        event.preventDefault();
        setOpen(true);
        setActive((i) => Math.min(i + 1, results.length - 1));
        break;
      case "ArrowUp":
        if (pinMode) return;
        event.preventDefault();
        setOpen(true);
        setActive((i) => (i <= 0 ? results.length - 1 : i - 1));
        break;
      case "Home":
      case "End":
        if (!open || pinMode) return;
        event.preventDefault();
        setActive(event.key === "Home" ? 0 : results.length - 1);
        break;
      case "Enter": {
        const target = activeOption ?? (open && results.length ? results[0] : undefined);
        if (target) {
          event.preventDefault();
          choose(target);
        }
        break;
      }
      case "Escape":
        // First Escape closes the list, the next clears the text. Only when both are
        // already empty does Escape go on to close the details panel.
        if (open || query) {
          event.preventDefault();
          event.stopPropagation();
          if (open && !pinMode) setOpen(false);
          else setQuery("");
          setActive(-1);
        }
        break;
    }
  }

  const showList = open && !pinMode && results.length > 0;

  // The PIN sentence, shown below the box and read out by screen readers
  let pinSentence = "";
  if (pinQuery.kind === "partial") pinSentence = t.pin.keepTyping;
  else if (pinQuery.kind === "too-long") pinSentence = t.pin.tooLong;
  else if (pinQuery.kind === "mixed") pinSentence = t.pin.mixed;
  else if (pinQuery.kind === "pin") {
    const pin = pinQuery.pin; // checked: exactly 6 digits
    if (pinError) pinSentence = t.pin.loadError;
    else if (!pinIndex || !seatData) pinSentence = t.pin.loading;
    else if (!pinResult) {
      pinSentence = [format(t.pin.notKarnataka, { pin }), pinRange ? format(t.pin.range, { first: pinRange[0], last: pinRange[1] }) : "", t.pin.checkNumber]
        .filter(Boolean)
        .join(" ");
    } else if (pinResult.seats.length === 0) {
      const district = pinResult.districts.map((d) => districtName(pinIndex, d, locale)).join(", ");
      pinSentence = format(pinResult.offices === 1 ? t.pin.noLocationOne : t.pin.noLocationMany, { pin, district, n: pinResult.offices });
    } else if (pinResult.seats.length === 1) {
      const c = pinResult.seats[0].c;
      pinSentence = format(t.pin.one, { pin, name: placeName(c, locale), number: c.ac_no });
    } else {
      pinSentence = format(t.pin.several, { pin });
    }
  }

  return (
    <div className={compact ? "relative w-full" : "relative mx-auto w-full max-w-6xl px-4 pb-3 sm:px-6"}>
      <label htmlFor={`${listId}-input`} className="mb-1 block text-sm font-semibold">
        {label ?? t.search.label}
      </label>
      <div className="relative max-w-md">
        <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={2} strokeLinecap="round" className="pointer-events-none absolute left-3 top-1/2 h-5 w-5 -translate-y-1/2 text-ink/70" aria-hidden="true">
          <circle cx="11" cy="11" r="7" />
          <path d="M20 20l-3.5-3.5" />
        </svg>
        <input
          ref={inputRef}
          id={`${listId}-input`}
          type="text"
          role="combobox"
          aria-expanded={showList}
          aria-controls={`${listId}-list`}
          aria-autocomplete="list"
          aria-activedescendant={showList && activeOption ? optionId(activeOption) : undefined}
          aria-describedby={`${listId}-hint`}
          autoComplete="off"
          spellCheck={false}
          inputMode="search"
          maxLength={80}
          placeholder={placeholder ?? t.search.placeholder}
          value={query}
          onChange={(event) => {
            setQuery(event.target.value);
            setOpen(true);
            setActive(-1);
          }}
          onFocus={() => query && setOpen(true)}
          onBlur={() => setOpen(false)}
          onKeyDown={onKeyDown}
          className="w-full rounded-full border border-ink/20 bg-white py-2.5 pl-10 pr-4 text-base shadow-sm placeholder:text-ink/55 focus:border-brand-red focus:outline-none focus-visible:ring-2 focus-visible:ring-brand-red/40"
        />
        <p id={`${listId}-hint`} className="sr-only">
          {hint ?? t.search.hint}
        </p>

        <ul
          ref={listRef}
          id={`${listId}-list`}
          role="listbox"
          aria-label={t.search.listLabel}
          hidden={!showList}
          className="absolute inset-x-0 top-full z-20 mt-1 max-h-72 overflow-y-auto rounded-2xl border border-ink/10 bg-white py-1 shadow-xl"
        >
          {results.map((c, i) => (
            <li
              key={c.ac_no}
              id={optionId(c)}
              role="option"
              aria-selected={i === active}
              // mousedown, not click: so the search box keeps focus and the list doesn't close first
              onMouseDown={(event) => {
                event.preventDefault();
                choose(c);
              }}
              onMouseMove={() => setActive(i)}
              className={`flex cursor-pointer items-baseline justify-between gap-3 px-4 py-2 text-sm ${
                i === active ? "bg-brand-gold/30" : ""
              }`}
            >
              <span className="font-semibold">
                {placeName(c, locale)} <span className="font-normal text-ink/70">({c.ac_no})</span>
              </span>
              {c.ac_no === selectedId && <span className="sr-only"> {t.search.currentlyOpen}</span>}
              <span className="ml-auto shrink-0 text-xs text-ink/70">{locale === "kn" ? c.district_kn : c.district}</span>
            </li>
          ))}
        </ul>
      </div>

      {/* Read out by screen readers while typing */}
      <p role="status" className="sr-only">
        {open && query && !pinMode
          ? results.length
            ? format(results.length === 1 ? t.search.foundOne : t.search.foundMany, { n: results.length })
            : t.search.noneFound
          : ""}
        {pinMode && pinSentence
          ? `${pinSentence}${pinResult && pinResult.seats.length > 1 ? ` ${format(t.pin.severalCount, { n: pinResult.seats.length })}` : ""}`
          : ""}
      </p>
      {open && query && !pinMode && results.length === 0 && (
        <p className="mt-1 text-sm text-ink/70">{t.search.noMatch}</p>
      )}

      {/* PIN code search: the answer, the likely constituencies, the ECI note and the source */}
      {pinMode && (
        <section aria-label={t.pin.box} className="mt-2 max-w-md rounded-2xl border border-ink/10 bg-white p-3 text-sm shadow-sm sm:p-4">
          <p className="font-semibold">{pinSentence}</p>

          {pinResult && pinResult.seats.length > 0 && (
            <ul className="mt-2 divide-y divide-ink/10 rounded-xl border border-ink/10">
              {pinResult.seats.map(({ c, offices }) => {
                const mla = seatData?.mla[c.ac_no];
                return (
                  <li key={c.ac_no}>
                    <button
                      type="button"
                      onClick={() => onChoose(c.ac_no)}
                      className="flex w-full items-start justify-between gap-3 px-3 py-2.5 text-left transition-colors hover:bg-cream focus-visible:outline-2 focus-visible:-outline-offset-2 focus-visible:outline-brand-red"
                    >
                      <span className="min-w-0">
                        <span className="block font-semibold">
                          {placeName(c, locale)} <span className="font-normal text-ink/70">({c.ac_no})</span>
                        </span>
                        {c.ac_no === selectedId && <span className="sr-only"> {t.search.currentlyOpen}</span>}
                        {mla && (
                          <span className="mt-0.5 block text-xs text-ink/75">
                            {rich(t.pin.mla, {
                              name: <span lang={english}>{mla.name}</span>,
                              party: <span lang={english}>{mla.party_short ?? mla.party}</span>,
                            })}
                          </span>
                        )}
                        {pinResult.seats.length > 1 && (
                          <span className="mt-0.5 block text-xs text-ink/60">
                            {format(t.pin.offices, { n: offices.length, total: pinResult.offices })}
                          </span>
                        )}
                      </span>
                      <span aria-hidden="true" className="mt-0.5 shrink-0 text-brand-red">
                        →
                      </span>
                    </button>
                  </li>
                );
              })}
            </ul>
          )}

          {/* Always shown for a PIN code search */}
          <p className="mt-3 text-xs leading-relaxed text-ink/75">
            {rich(t.pin.eciNote, {
              link: (
                <a href={ECI_VOTER_SEARCH} target="_blank" rel="noopener noreferrer" className={linkClass}>
                  {t.pin.eciLink}
                  <span className="sr-only"> {t.pin.eciLinkHint}</span>
                </a>
              ),
            })}
          </p>
          {pinIndex && (
            <p className="mt-1.5 text-xs leading-relaxed text-ink/60">
              {rich(t.pin.credit, {
                source: (
                  <a href={pinIndex.source_url} target="_blank" rel="noopener noreferrer" lang={english} className={linkClass}>
                    India Post, All India Pincode Directory
                    <span className="sr-only"> {t.common.newTab}</span>
                  </a>
                ),
                date: pinIndex.data_as_of,
                licence: (
                  <a href={pinIndex.licence_url} target="_blank" rel="noopener noreferrer" lang={english} className={linkClass}>
                    Government Open Data License – India
                    <span className="sr-only"> {t.common.newTab}</span>
                  </a>
                ),
              })}
            </p>
          )}
        </section>
      )}
    </div>
  );
}
