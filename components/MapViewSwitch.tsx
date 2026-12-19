"use client";

import { useRef, type KeyboardEvent } from "react";

export type MapView = "assembly" | "loksabha";

const OPTIONS: { view: MapView; label: string; count: string }[] = [
  { view: "assembly", label: "Assembly", count: "224 MLAs" },
  { view: "loksabha", label: "Lok Sabha", count: "28 MPs" },
];

type Props = { view: MapView; onChange: (view: MapView) => void };

// "Assembly (224 MLAs) | Lok Sabha (28 MPs)": which map to show.
// Built as a radio group, the standard pattern for "choose one of these":
// - Tab reaches the chosen option; Tab again leaves the group
// - Arrow keys (and Home / End) move to the other option and choose it
// - Screen readers announce "Map view, radio group" and which one is chosen
export default function MapViewSwitch({ view, onChange }: Props) {
  const refs = useRef<(HTMLButtonElement | null)[]>([]);

  function onKeyDown(event: KeyboardEvent<HTMLDivElement>) {
    const index = OPTIONS.findIndex((o) => o.view === view);
    let next: number | null = null;
    if (event.key === "ArrowRight" || event.key === "ArrowDown") next = (index + 1) % OPTIONS.length;
    else if (event.key === "ArrowLeft" || event.key === "ArrowUp") next = (index - 1 + OPTIONS.length) % OPTIONS.length;
    else if (event.key === "Home") next = 0;
    else if (event.key === "End") next = OPTIONS.length - 1;
    if (next === null) return;
    event.preventDefault();
    onChange(OPTIONS[next].view);
    refs.current[next]?.focus();
  }

  return (
    <div className="mx-auto w-full max-w-6xl px-4 pb-3 sm:px-6">
      <div
        role="radiogroup"
        aria-label="Map view"
        onKeyDown={onKeyDown}
        className="inline-flex rounded-full border border-ink/15 bg-white p-1 shadow-sm"
      >
        {OPTIONS.map((o, i) => {
          const checked = o.view === view;
          return (
            <button
              key={o.view}
              ref={(el) => {
                refs.current[i] = el;
              }}
              type="button"
              role="radio"
              aria-checked={checked}
              tabIndex={checked ? 0 : -1} // only the chosen option is a Tab stop
              onClick={() => onChange(o.view)}
              className={`rounded-full px-3.5 py-1.5 text-sm font-semibold transition-colors focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-brand-red sm:px-4 ${
                checked ? "bg-ink text-white" : "text-ink/75 hover:bg-cream hover:text-ink"
              }`}
            >
              {o.label} <span className={checked ? "font-medium text-white/80" : "font-medium text-ink/60"}>({o.count})</span>
            </button>
          );
        })}
      </div>
    </div>
  );
}
