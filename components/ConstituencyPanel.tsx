"use client";

import Link from "next/link";
import { useEffect, useRef, type Ref } from "react";
import SeatResults, { loadSeatResults } from "./SeatResults";
import { constituencyPath, findByNumber, placeName, type ConstituencyLink } from "@/lib/constituencies";
import type { LokSabhaSeat } from "@/lib/loksabha";
import { localePath } from "@/lib/i18n/config";
import { comparePath } from "@/lib/compare";
import { format, rich } from "@/lib/i18n/format";
import type { Dictionary } from "@/lib/i18n/dictionaries/en";
import { useI18n } from "./I18nProvider";

// The details of one assembly constituency, from the small list in lib/constituencies.json
export type Constituency = Omit<ConstituencyLink, "label" | "bbox">;

// What the panel shows: an assembly constituency or a Lok Sabha constituency
export type PanelItem =
  | { kind: "assembly"; constituency: Constituency }
  | { kind: "loksabha"; seat: LokSabhaSeat };


type Props = {
  item: PanelItem | null; // what to show (kept while the panel slides away)
  open: boolean;
  onClose: () => void;
  coloursOn: boolean; // party colours on the map and labels
  // Asked each time the panel opens: should keyboard focus move to its title?
  // (Not when the map view switch opened it, so arrow keys keep working there.)
  takeFocus?: () => boolean;
  ref?: Ref<HTMLElement>;
};

const rowClass = "flex justify-between gap-4 py-2 sm:py-2.5";

function ReservedBadge({ reserved, t }: { reserved: "SC" | "ST" | null; t: Dictionary }) {
  return (
    <span
      className={`inline-block rounded-full px-2.5 py-0.5 text-xs font-semibold ${
        reserved ? "bg-brand-red/10 text-brand-red" : "bg-brand-gold/30 text-ink"
      }`}
    >
      {reserved === "SC" ? t.panel.sc : reserved === "ST" ? t.panel.st : t.panel.general}
    </span>
  );
}

// The details panel: on the right on computers, a sheet that slides up from the
// bottom on phones. It is always in the page, and slides out of view when closed.
export default function ConstituencyPanel({ item, open, onClose, coloursOn, takeFocus, ref }: Props) {
  const { locale, t } = useI18n();
  const titleRef = useRef<HTMLHeadingElement>(null);
  const itemKey = item ? (item.kind === "assembly" ? `ac${item.constituency.ac_no}` : `pc${item.seat.pc_no}`) : null;

  // Start downloading the election results as soon as the map is shown, so they
  // are usually ready by the time someone opens a constituency
  useEffect(() => {
    loadSeatResults().catch(() => {});
  }, []);

  // When a constituency is opened, move keyboard and screen-reader focus to its name
  useEffect(() => {
    if (open && (takeFocus?.() ?? true)) titleRef.current?.focus({ preventScroll: true });
  }, [open, itemKey, takeFocus]);

  const place = item ? (item.kind === "assembly" ? item.constituency : item.seat) : null;
  const name = place ? placeName(place, locale) : "";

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

      {item && (
        <div className="overflow-y-auto p-4 pt-2 sm:p-5 sm:pt-3 md:pt-5">
          <div className="flex items-start justify-between gap-3">
            <div>
              <p className="text-sm font-semibold text-brand-red">
                {item.kind === "assembly"
                  ? format(t.panel.acEyebrow, { number: item.constituency.ac_no })
                  : format(t.panel.pcEyebrow, { number: item.seat.pc_no })}
              </p>
              <h2
                id="constituency-panel-title"
                ref={titleRef}
                tabIndex={-1}
                className="mt-1 text-2xl font-extrabold leading-tight tracking-tight outline-none sm:text-3xl"
              >
                {name}
              </h2>
              {/* On Kannada pages, also show the official English name (ECI) */}
              {place && locale === "kn" && (
                <p className="mt-1 text-sm text-ink/70">
                  {rich(t.panel.officialName, { name: <span lang="en">{place.name}</span> })}
                </p>
              )}
            </div>
            <button
              type="button"
              onClick={onClose}
              aria-label={format(t.panel.close, { name })}
              title={t.panel.closeTitle}
              className="-mr-1 flex h-9 w-9 shrink-0 items-center justify-center rounded-full text-ink/70 transition-colors hover:bg-brand-gold/30 hover:text-ink focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-brand-red"
            >
              <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={2.5} strokeLinecap="round" className="h-5 w-5" aria-hidden="true">
                <path d="M6 6l12 12M18 6L6 18" />
              </svg>
            </button>
          </div>

          {item.kind === "assembly" ? (
            <dl className="mt-3 divide-y divide-ink/10 border-y border-ink/10 text-sm sm:mt-5">
              <div className={rowClass}>
                <dt className="text-ink/70">{t.panel.district}</dt>
                <dd className="text-right font-semibold">
                  {locale === "kn" ? item.constituency.district_kn : item.constituency.district}
                </dd>
              </div>
              <div className={rowClass}>
                <dt className="text-ink/70">{t.panel.lokSabha}</dt>
                <dd className="text-right font-semibold">
                  {item.constituency.pc_no}. {locale === "kn" ? item.constituency.pc_name_kn : item.constituency.pc_name}
                  {item.constituency.pc_reserved && ` (${item.constituency.pc_reserved})`}
                </dd>
              </div>
              <div className={`${rowClass} items-center`}>
                <dt className="text-ink/70">{t.panel.reserved}</dt>
                <dd>
                  <ReservedBadge reserved={item.constituency.reserved} t={t} />
                </dd>
              </div>
            </dl>
          ) : (
            <dl className="mt-3 divide-y divide-ink/10 border-y border-ink/10 text-sm sm:mt-5">
              <div className={rowClass}>
                <dt className="text-ink/70">{t.panel.acCount}</dt>
                <dd className="text-right font-semibold">{item.seat.ac_nos.length}</dd>
              </div>
              <div className={`${rowClass} items-center`}>
                <dt className="text-ink/70">{t.panel.reserved}</dt>
                <dd>
                  <ReservedBadge reserved={item.seat.reserved} t={t} />
                </dd>
              </div>
            </dl>
          )}

          <p id="constituency-panel-hint" className="sr-only">
            {t.panel.hint}
          </p>

          {item.kind === "assembly" && (
            <Link
              href={localePath(locale, comparePath(item.constituency))}
              className="mt-3 inline-flex items-center gap-1.5 rounded-full border border-ink/20 px-3.5 py-1.5 text-sm font-semibold transition-colors hover:bg-brand-gold/30 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-brand-red"
            >
              <span aria-hidden="true">⇄</span> {t.compare.compareButton}
            </Link>
          )}

          {item.kind === "assembly" ? (
            <SeatResults
              acNo={item.constituency.ac_no}
              acName={item.constituency.name}
              pcNo={item.constituency.pc_no}
              pcName={item.constituency.pc_name}
              pcNameShown={item.constituency.pc_name_kn}
              coloursOn={coloursOn}
            />
          ) : (
            <>
              <SeatResults pcNo={item.seat.pc_no} pcName={item.seat.name} pcNameShown={item.seat.name_kn} coloursOn={coloursOn} />
              {/* The assembly constituencies inside this seat. Each link opens it on
                  the assembly map. */}
              <section aria-labelledby="panel-ac-list-title" className="mt-4">
                <h3 id="panel-ac-list-title" className="text-xs font-semibold uppercase tracking-wider text-ink/70">
                  {format(t.panel.acListHeading, { name })}
                </h3>
                <ul className="mt-2 divide-y divide-ink/10 rounded-xl border border-ink/10 text-sm">
                  {item.seat.ac_nos.map((acNo) => {
                    const c = findByNumber(acNo);
                    if (!c) return null;
                    return (
                      <li key={acNo}>
                        <Link
                          href={localePath(locale, constituencyPath(c))}
                          scroll={false}
                          className="flex items-center justify-between gap-3 px-3 py-2.5 font-medium transition-colors hover:bg-cream focus-visible:outline-2 focus-visible:-outline-offset-2 focus-visible:outline-brand-red"
                        >
                          <span>
                            <span className="tabular-nums text-ink/60">{c.ac_no}.</span> {placeName(c, locale)}
                            {c.reserved && <span className="text-ink/60"> ({c.reserved})</span>}
                          </span>
                          <span aria-hidden="true" className="text-brand-red">→</span>
                        </Link>
                      </li>
                    );
                  })}
                </ul>
              </section>
            </>
          )}
        </div>
      )}
    </aside>
  );
}
