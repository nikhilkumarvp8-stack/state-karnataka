"use client";

import { useEffect, useRef, type Ref } from "react";

// The details of one constituency, as stored in public/data/karnataka-assembly.geojson
export type Constituency = {
  ac_no: number;
  name: string;
  reserved: "SC" | "ST" | null;
  district: string;
  pc_no: number;
  pc_name: string;
  pc_reserved: "SC" | "ST" | null;
};

const RESERVED_LABEL = {
  SC: "SC (Scheduled Castes)",
  ST: "ST (Scheduled Tribes)",
} as const;

type Props = {
  constituency: Constituency | null; // what to show (kept while the panel slides away)
  open: boolean;
  onClose: () => void;
  ref?: Ref<HTMLElement>;
};

// The details panel: on the right on computers, a sheet that slides up from the
// bottom on phones. It is always in the page, and slides out of view when closed.
export default function ConstituencyPanel({ constituency, open, onClose, ref }: Props) {
  const titleRef = useRef<HTMLHeadingElement>(null);

  // When a constituency is opened, move keyboard and screen-reader focus to its name
  useEffect(() => {
    if (open) titleRef.current?.focus({ preventScroll: true });
  }, [open, constituency?.ac_no]);

  return (
    <aside
      ref={ref}
      aria-labelledby="constituency-panel-title"
      aria-describedby="constituency-panel-hint"
      aria-hidden={!open}
      inert={!open} // when closed, its buttons and links can't be reached by Tab
      className={`absolute inset-x-0 bottom-0 z-10 flex max-h-[66%] flex-col overflow-hidden rounded-t-2xl bg-white shadow-[0_-8px_30px_rgb(28_25_23/0.18)] transition-transform duration-300 ease-out motion-reduce:transition-none md:inset-x-auto md:bottom-auto md:right-3 md:top-3 md:max-h-[calc(100%-1.5rem)] md:w-[340px] md:rounded-2xl md:shadow-xl ${
        open ? "translate-y-0 md:translate-x-0" : "translate-y-full md:translate-x-[110%] md:translate-y-0"
      }`}
    >
      {/* Thin gold-to-red strip across the top, like the cards elsewhere on the site */}
      <div aria-hidden="true" className="h-1 shrink-0 bg-linear-to-r from-brand-gold to-brand-red" />
      {/* Little grab handle, so the bottom sheet looks like one on phones */}
      <div aria-hidden="true" className="mx-auto mt-2 h-1.5 w-10 shrink-0 rounded-full bg-ink/15 md:hidden" />

      {constituency && (
        <div className="overflow-y-auto p-4 pt-2 sm:p-5 sm:pt-3 md:pt-5">
          <div className="flex items-start justify-between gap-3">
            <div>
              <p className="text-sm font-semibold text-brand-red">
                Assembly constituency {constituency.ac_no}
              </p>
              <h2
                id="constituency-panel-title"
                ref={titleRef}
                tabIndex={-1}
                className="mt-1 text-2xl font-extrabold leading-tight tracking-tight outline-none sm:text-3xl"
              >
                {constituency.name}
              </h2>
            </div>
            <button
              type="button"
              onClick={onClose}
              aria-label={`Close details for ${constituency.name}`}
              title="Close (Esc)"
              className="-mr-1 flex h-9 w-9 shrink-0 items-center justify-center rounded-full text-ink/60 transition-colors hover:bg-brand-gold/30 hover:text-ink focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-brand-red"
            >
              <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={2.5} strokeLinecap="round" className="h-5 w-5" aria-hidden="true">
                <path d="M6 6l12 12M18 6L6 18" />
              </svg>
            </button>
          </div>

          <dl className="mt-3 divide-y divide-ink/10 border-y border-ink/10 text-sm sm:mt-5">
            <div className="flex justify-between gap-4 py-2 sm:py-2.5">
              <dt className="text-ink/60">District</dt>
              <dd className="text-right font-semibold">{constituency.district}</dd>
            </div>
            <div className="flex justify-between gap-4 py-2 sm:py-2.5">
              <dt className="text-ink/60">Lok Sabha constituency</dt>
              <dd className="text-right font-semibold">
                {constituency.pc_no}. {constituency.pc_name}
                {constituency.pc_reserved && ` (${constituency.pc_reserved})`}
              </dd>
            </div>
            <div className="flex items-center justify-between gap-4 py-2 sm:py-2.5">
              <dt className="text-ink/60">Reserved category</dt>
              <dd>
                <span
                  className={`inline-block rounded-full px-2.5 py-0.5 text-xs font-semibold ${
                    constituency.reserved
                      ? "bg-brand-red/10 text-brand-red"
                      : "bg-brand-gold/30 text-ink"
                  }`}
                >
                  {constituency.reserved ? RESERVED_LABEL[constituency.reserved] : "General"}
                </span>
              </dd>
            </div>
          </dl>

          <p id="constituency-panel-hint" className="sr-only">
            Constituency details. Press Escape or the close button to go back to the map.
          </p>

          {/* Placeholder until we add election data */}
          <div className="mt-3 rounded-xl border-2 border-dashed border-brand-gold bg-brand-gold/10 p-3 sm:mt-5 sm:p-4">
            <p className="font-semibold">MLA and MP details coming soon</p>
            <p className="mt-1 text-sm text-ink/70">
              Source:{" "}
              <a
                href="https://www.eci.gov.in/"
                className="font-medium text-brand-red underline decoration-brand-red/30 underline-offset-2 hover:decoration-brand-red"
              >
                Election Commission of India
              </a>
            </p>
          </div>
        </div>
      )}
    </aside>
  );
}
