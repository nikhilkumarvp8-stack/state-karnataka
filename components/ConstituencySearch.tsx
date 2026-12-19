"use client";

import { useEffect, useId, useMemo, useRef, useState, type Ref } from "react";
import { constituencies, findByNumber, type ConstituencyLink } from "@/lib/constituencies";

// ---- PIN codes --------------------------------------------------------------
// India Post's directory (lib/pincode-index.json, made by npm run data:pincodes):
// PIN code -> its post offices, each [office name, district, likely assembly
// constituency number, or 0 if its location couldn't be used]. About 68 KB, so
// it is only downloaded when someone starts typing a PIN code.
type PincodeIndex = {
  data_as_of: string; // dd/mm/yyyy, as data.gov.in shows it
  source_url: string;
  licence_url: string;
  attribution: string;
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
const PIN = /^\d{6}$/;
const looksLikePin = (q: string) => /^5\d{3,5}$/.test(q); // Karnataka PINs start with 5

type PinResult = {
  pin: string;
  offices: number; // post offices with this PIN
  districts: string[];
  notPlaced: number; // offices whose location couldn't be used
  seats: { c: ConstituencyLink; offices: string[] }[]; // most post offices first
};
function lookUpPin(index: PincodeIndex, pin: string): PinResult | null {
  const rows = index.pins[pin];
  if (!rows) return null;
  const bySeat = new Map<number, string[]>();
  for (const [office, , acNo] of rows) if (acNo) bySeat.set(acNo, [...(bySeat.get(acNo) ?? []), office]);
  const seats = [...bySeat]
    .map(([acNo, offices]) => ({ c: findByNumber(acNo)!, offices }))
    .filter((x) => x.c)
    .sort((a, b) => b.offices.length - a.offices.length || a.c.ac_no - b.c.ac_no);
  return {
    pin,
    offices: rows.length,
    districts: [...new Set(rows.map(([, d]) => d))],
    notPlaced: rows.filter(([, , acNo]) => !acNo).length,
    seats,
  };
}
const titleCase = (s: string) => s.toLowerCase().replace(/\b[a-z]/g, (ch) => ch.toUpperCase());

// "K.R. Pura" and "kr pura" should both match "K.R.Pura": compare letters and numbers only
const simplify = (text: string) => text.toLowerCase().replace(/[^a-z0-9]/g, "");

function matches(c: ConstituencyLink, query: string) {
  const q = simplify(query);
  if (!q) return true; // empty search: show the whole list
  return (
    simplify(c.name).includes(q) || simplify(c.district).includes(q) || String(c.ac_no) === q
  );
}

type Props = {
  selectedId: number | null;
  onChoose: (acNo: number) => void;
  inputRef?: Ref<HTMLInputElement>;
};

// A search box with a drop-down list, usable with only a keyboard:
//   Tab to it, type to filter, ↓/↑ to move, Enter to open, Escape to close the list.
// It follows the standard "combobox" pattern, so screen readers know how to use it.
// The sentence shown (and read out) for a PIN code search
function pinMessage(
  digits: string,
  index: PincodeIndex | null,
  failed: boolean,
  result: PinResult | null,
  forScreenReader: boolean,
): string {
  if (failed) return "The PIN code list could not be loaded. Please check your connection and try again.";
  if (!PIN.test(digits)) return forScreenReader ? "" : "PIN codes have 6 digits. Keep typing…";
  if (!index) return "Looking up the PIN code…";
  if (!result) return `PIN code ${digits} isn't in India Post's list of Karnataka post offices. Please check the number.`;
  const place = result.districts.map(titleCase).join(", ");
  const offices = `${result.offices} post ${result.offices === 1 ? "office" : "offices"} in ${place}`;
  if (result.seats.length === 0) {
    return `PIN code ${digits}: ${offices}, but none has a reliable location, so we can't tell its constituency. Try searching by name or district instead.`;
  }
  const seats = `${result.seats.length} likely ${result.seats.length === 1 ? "constituency" : "constituencies"}`;
  const unplaced = result.notPlaced ? ` ${result.notPlaced} of the post offices couldn't be placed on the map.` : "";
  return `PIN code ${digits}: ${offices}. ${seats}${forScreenReader ? "" : " below"}.${unplaced}`;
}

export default function ConstituencySearch({ selectedId, onChoose, inputRef }: Props) {
  const [query, setQuery] = useState("");
  const [open, setOpen] = useState(false);
  const [active, setActive] = useState(-1); // which option is highlighted (-1 = none)
  const listId = useId();
  const listRef = useRef<HTMLUListElement>(null);

  // PIN code search: when the box holds 4–6 digits starting with 5, load India
  // Post's directory; with exactly 6 digits, list that PIN's likely constituencies.
  const digits = query.replace(/\s/g, "");
  const pinMode = looksLikePin(digits);
  const [pinIndex, setPinIndex] = useState<PincodeIndex | null>(null);
  const [pinError, setPinError] = useState(false);
  useEffect(() => {
    if (!pinMode || pinIndex) return;
    let current = true;
    loadPincodes()
      .then((index) => current && setPinIndex(index))
      .catch(() => current && setPinError(true));
    return () => {
      current = false;
    };
  }, [pinMode, pinIndex]);
  const { pinResult, results } = useMemo(() => {
    if (!pinMode) return { pinResult: null, results: constituencies.filter((c) => matches(c, query)) };
    const found = PIN.test(digits) && pinIndex ? lookUpPin(pinIndex, digits) : null;
    return { pinResult: found, results: found?.seats.map((x) => x.c) ?? [] };
  }, [query, digits, pinMode, pinIndex]);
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
        event.preventDefault();
        setOpen(true);
        setActive((i) => Math.min(i + 1, results.length - 1));
        break;
      case "ArrowUp":
        event.preventDefault();
        setOpen(true);
        setActive((i) => (i <= 0 ? results.length - 1 : i - 1));
        break;
      case "Home":
      case "End":
        if (!open) return;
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
          if (open) setOpen(false);
          else setQuery("");
          setActive(-1);
        }
        break;
    }
  }

  const showList = open && results.length > 0;

  return (
    <div className="relative mx-auto w-full max-w-6xl px-4 pb-3 sm:px-6">
      <label htmlFor={`${listId}-input`} className="mb-1 block text-sm font-semibold">
        Find a constituency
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
          placeholder="Name, number, district or PIN code, e.g. Ron, 162, 560001"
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
          Type a constituency name, number or district, or a 6-digit PIN code. Or press the down
          arrow to browse all 224 constituencies. Press Enter to open one.
        </p>

        <ul
          ref={listRef}
          id={`${listId}-list`}
          role="listbox"
          aria-label={pinMode ? `Likely constituencies for PIN code ${digits}` : "Matching constituencies"}
          hidden={!showList}
          className="absolute inset-x-0 top-full z-20 mt-1 max-h-72 overflow-y-auto rounded-2xl border border-ink/10 bg-white py-1 shadow-xl"
        >
          {/* For a PIN code, a short heading at the top of the list (screen readers
              already hear the full sentence from the status message) */}
          {pinResult && pinResult.seats.length > 0 && (
            <li role="presentation" aria-hidden="true" className="px-4 pb-1 pt-1.5 text-xs font-semibold text-ink/60">
              PIN {pinResult.pin} · {pinResult.offices} post {pinResult.offices === 1 ? "office" : "offices"} · likely{" "}
              {pinResult.seats.length === 1 ? "constituency" : "constituencies"}
            </li>
          )}
          {results.map((c, i) => {
            const pinSeat = pinResult?.seats.find((x) => x.c.ac_no === c.ac_no);
            return (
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
              <span className="min-w-0">
                <span className="font-semibold">
                  {c.name} <span className="font-normal text-ink/70">({c.ac_no})</span>
                  {c.ac_no === selectedId && <span className="sr-only"> (currently open)</span>}
                </span>
                {pinSeat && (
                  <span className="mt-0.5 block truncate text-xs text-ink/70">
                    {pinSeat.offices.slice(0, 3).join(", ")}
                    {pinSeat.offices.length > 3 && ` and ${pinSeat.offices.length - 3} more`}
                  </span>
                )}
              </span>
              <span className="shrink-0 text-xs text-ink/70">
                {pinSeat && pinResult
                  ? `${pinSeat.offices.length} of ${pinResult.offices} post offices`
                  : c.district}
              </span>
            </li>
            );
          })}
        </ul>
      </div>

      {/* Read out by screen readers while typing, e.g. "3 constituencies found" */}
      <p role="status" className="sr-only">
        {open && query && !pinMode
          ? results.length
            ? `${results.length} ${results.length === 1 ? "constituency" : "constituencies"} found`
            : "No constituencies found"
          : ""}
        {open && pinMode ? pinMessage(digits, pinIndex, pinError, pinResult, true) : ""}
      </p>
      {open && query && !pinMode && results.length === 0 && (
        <p className="mt-1 text-sm text-ink/70">No constituency matches that search.</p>
      )}
      {/* PIN code search: what was found, how sure it is, and the source */}
      {pinMode && (
        <div className="mt-2 max-w-md text-sm">
          <p className="text-ink/80">{pinMessage(digits, pinIndex, pinError, pinResult, false)}</p>
          {pinResult && pinIndex && (
            <p className="mt-1 text-xs leading-relaxed text-ink/70">
              A PIN code can cover more than one constituency; these are likely, based on where
              India Post places each post office. PIN data:{" "}
              <a href={pinIndex.source_url} target="_blank" rel="noopener noreferrer" className="font-medium text-brand-red underline decoration-brand-red/30 underline-offset-2 hover:decoration-brand-red">
                India Post, All India Pincode Directory
                <span className="sr-only"> (opens in a new tab)</span>
              </a>{" "}
              (data.gov.in, updated {pinIndex.data_as_of}),{" "}
              <a href={pinIndex.licence_url} target="_blank" rel="noopener noreferrer" className="font-medium text-brand-red underline decoration-brand-red/30 underline-offset-2 hover:decoration-brand-red">
                Government Open Data License – India
                <span className="sr-only"> (opens in a new tab)</span>
              </a>
              .
            </p>
          )}
        </div>
      )}
    </div>
  );
}
