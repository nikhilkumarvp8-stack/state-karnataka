"use client";

import { partyColour } from "@/lib/party-colours";
import { format } from "@/lib/i18n/format";
import { useI18n } from "./I18nProvider";
import { Bone } from "./Skeleton";
import type { LegendEntry } from "./SeatResults";

type Props = {
  legend: LegendEntry[] | null; // null while the results are still loading
  seatWord: "MLAs" | "MPs"; // who holds the seats in the current map view
  coloursOn: boolean;
  onToggle: () => void;
};

// The key for the coloured map: each party's colour and how many seats its MLAs
// hold now. The numbers come from the election data (scripts/build-panel-results.mjs
// counts them), never typed in.
export default function PartyLegend({ legend, seatWord, coloursOn, onToggle }: Props) {
  const { t } = useI18n();
  const total = legend?.reduce((sum, p) => sum + p.seats, 0) ?? 0;

  return (
    <section aria-labelledby="party-legend-title" className="mx-auto w-full max-w-6xl px-4 pb-3 sm:px-6">
      <div className="flex flex-wrap items-center gap-x-4 gap-y-2">
        <h2 id="party-legend-title" className="text-sm font-semibold">
          {t.legend.heading}
          {legend && (
            <span className="font-normal text-ink/70">
              {" "}
              · {format(seatWord === "MPs" ? t.legend.mps : t.legend.mlas, { n: total })}
            </span>
          )}
        </h2>
        <button
          type="button"
          onClick={onToggle}
          className="rounded-full border border-ink/20 bg-white px-3 py-1 text-xs font-semibold text-ink shadow-sm transition-colors hover:bg-cream focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-brand-red"
        >
          {coloursOn ? t.legend.coloursOff : t.legend.coloursOn}
          <span className="sr-only"> {t.legend.toggleHint}</span>
        </button>
      </div>

      {legend ? (
        <ul className="mt-2 flex flex-wrap gap-x-4 gap-y-1.5 text-sm">
          {legend.map((p) => (
            <li key={p.party} className="flex items-center gap-1.5">
              {coloursOn && (
                <span
                  aria-hidden="true"
                  className="h-3.5 w-3.5 shrink-0 rounded-sm ring-1 ring-inset ring-ink/25"
                  style={{ backgroundColor: partyColour(p.party).fill }}
                />
              )}
              {/* A short name only where ECI uses one; otherwise the full name */}
              {p.short ? (
                <span>
                  <abbr title={p.party} className="font-semibold no-underline">
                    {p.short}
                  </abbr>
                  <span className="sr-only"> ({p.party})</span>
                </span>
              ) : (
                <span className="font-semibold">{p.party}</span>
              )}
              <span className="tabular-nums text-ink/80">
                {p.seats}
                <span className="sr-only"> {p.seats === 1 ? t.legend.seat : t.legend.seats}</span>
              </span>
            </li>
          ))}
        </ul>
      ) : (
        <div role="status" className="mt-2 flex flex-wrap gap-x-4 gap-y-1.5">
          <span className="sr-only">{t.legend.loading}</span>
          {["w-16", "w-14", "w-16", "w-12", "w-52", "w-48"].map((width, i) => (
            <Bone key={i} className={`h-5 ${width}`} />
          ))}
        </div>
      )}

      <p className="mt-2 text-xs text-ink/70">
        {t.legend.note}
      </p>
    </section>
  );
}
