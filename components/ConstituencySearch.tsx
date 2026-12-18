"use client";

import { useEffect, useId, useMemo, useRef, useState, type Ref } from "react";
import { constituencies, type ConstituencyLink } from "@/lib/constituencies";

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
export default function ConstituencySearch({ selectedId, onChoose, inputRef }: Props) {
  const [query, setQuery] = useState("");
  const [open, setOpen] = useState(false);
  const [active, setActive] = useState(-1); // which option is highlighted (-1 = none)
  const listId = useId();
  const listRef = useRef<HTMLUListElement>(null);

  const results = useMemo(() => constituencies.filter((c) => matches(c, query)), [query]);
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
          placeholder="Name, number or district, e.g. Ron, 162, Mysuru"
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
          Type to search, or press the down arrow to browse all 224 constituencies. Press Enter
          to open one.
        </p>

        <ul
          ref={listRef}
          id={`${listId}-list`}
          role="listbox"
          aria-label="Matching constituencies"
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
                {c.name} <span className="font-normal text-ink/70">({c.ac_no})</span>
                {c.ac_no === selectedId && <span className="sr-only"> (currently open)</span>}
              </span>
              <span className="shrink-0 text-xs text-ink/70">{c.district}</span>
            </li>
          ))}
        </ul>
      </div>

      {/* Read out by screen readers while typing, e.g. "3 constituencies found" */}
      <p role="status" className="sr-only">
        {open && query
          ? results.length
            ? `${results.length} ${results.length === 1 ? "constituency" : "constituencies"} found`
            : "No constituencies found"
          : ""}
      </p>
      {open && query && results.length === 0 && (
        <p className="mt-1 text-sm text-ink/70">No constituency matches that search.</p>
      )}
    </div>
  );
}
