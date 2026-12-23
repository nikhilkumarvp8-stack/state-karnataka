"use client";

import { useEffect, useState } from "react";
import { REPO_URL } from "@/lib/site";
import { NEUTRAL_COLOUR, partyColour } from "@/lib/party-colours";
import { format, rich } from "@/lib/i18n/format";
import type { Dictionary } from "@/lib/i18n/dictionaries/en";
import { useI18n } from "./I18nProvider";

// One elected representative, as written by scripts/build-panel-results.mjs
type Result = {
  name: string;
  party: string;
  party_short: string | null; // ECI's short name, e.g. "INC", where ECI has one
  margin: number;
  elected: string; // e.g. "Elected May 2023" or "Won by-election, May 2026" (English; used by the checks)
  elected_on: string; // YYYY-MM, so the site can write it in either language
  by_election?: boolean; // MLAs only: true if they won a by-election after 2023
  runner_up: string;
  runner_up_party: string;
  source_url: string;
  data_as_of: string; // YYYY-MM-DD
};
export type LegendEntry = { party: string; short: string | null; seats: number };
export type SeatResultsData = {
  checked_on: string; // YYYY-MM-DD: when the data was last checked against ECI (data/checked.json)
  legend: LegendEntry[]; // seats held by each party's MLAs (adds up to 224)
  legend_lok_sabha: LegendEntry[]; // seats held by each party's MPs (adds up to 28)
  mla: Record<string, Result>;
  mp: Record<string, Result>;
};
type SeatResults = SeatResultsData;

// The results file is only downloaded when it's first needed (it has its own small
// file, about 9 KB), and then kept, so opening another constituency is instant.
let resultsPromise: Promise<SeatResults> | null = null;
export function loadSeatResults(): Promise<SeatResults> {
  resultsPromise ??= import("@/lib/seat-results.json")
    .then((m) => m.default as SeatResults)
    .catch((error) => {
      resultsPromise = null; // let the next try download it again
      throw error;
    });
  return resultsPromise;
}

// Dates are written by hand from YYYY-MM-DD, so time zones can't shift the day.
// "2024-06-04" -> "4 June 2024" / "4 ಜೂನ್ 2024"
const formatDate = (t: Dictionary, iso: string) => `${Number(iso.slice(8, 10))} ${t.results.months[Number(iso.slice(5, 7)) - 1]} ${iso.slice(0, 4)}`;
// "2026-12" -> { month: "December", year: "2026" }
const monthYear = (t: Dictionary, iso: string) => ({ month: t.results.months[Number(iso.slice(5, 7)) - 1], year: iso.slice(0, 4) });
// Indian digit grouping (1,08,232) in both languages, with the usual 0–9 digits
const formatVotes = (n: number) => n.toLocaleString("en-IN");

const linkClass =
  "font-medium text-brand-red underline decoration-brand-red/30 underline-offset-2 hover:decoration-brand-red focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-brand-red";

// The same label shape for every party, filled with the party's map colour
// (text colour chosen for a contrast of at least 4.5 to 1), or neutral when
// colours are switched off. The name is always written out.
function PartyLabel({ party, coloured }: { party: string; coloured: boolean }) {
  // Party names stay in English (as ECI writes them), so screen readers read them in English
  const { locale } = useI18n();
  const colour = coloured ? partyColour(party) : NEUTRAL_COLOUR;
  return (
    <span
      className="inline-block rounded-full px-2.5 py-0.5 text-xs font-semibold ring-1 ring-inset ring-ink/15"
      style={{ backgroundColor: colour.fill, color: colour.text }}
      lang={locale === "en" ? undefined : "en"}
    >
      {party}
    </span>
  );
}

function SourceLine({ result, checkedOn }: { result: Result; checkedOn: string }) {
  const { t } = useI18n();
  const isArchived = result.source_url.startsWith("https://web.archive.org/");
  const isSpreadsheet = /\.xlsx?$/.test(result.source_url);
  return (
    <p className="mt-3 text-xs leading-relaxed text-ink/70">
      {t.results.source}{" "}
      <a href={result.source_url} target="_blank" rel="noopener noreferrer" className={linkClass}>
        {t.results.eci}
        {isArchived && ` ${t.results.archived}`}
        {isSpreadsheet && ` ${t.results.excel}`}
        <span className="sr-only"> {t.common.newTab}</span>
      </a>{" "}
      · {format(t.results.dataAsOf, { date: formatDate(t, result.data_as_of) })} ·{" "}
      {format(t.results.checked, monthYear(t, checkedOn))}
    </p>
  );
}

function ResultCard({
  id,
  role,
  place,
  result,
  coloured,
  checkedOn,
}: {
  id: string;
  role: string;
  place?: string;
  result: Result;
  coloured: boolean;
  checkedOn: string;
}) {
  const { locale, t } = useI18n();
  const english = locale === "en" ? undefined : "en"; // names stay in English
  const when = monthYear(t, result.elected_on);
  return (
    <section aria-labelledby={id} className="rounded-xl border border-ink/10 p-3 sm:p-4">
      <h3 id={id} className="text-xs font-semibold uppercase tracking-wider text-ink/70">
        {role}
        {place && <span className="font-normal normal-case tracking-normal"> · {place}</span>}
      </h3>
      <p lang={english} className="mt-2 text-lg font-bold leading-snug">
        {result.name}
      </p>
      <div className="mt-1.5">
        <PartyLabel party={result.party} coloured={coloured} />
      </div>
      {/* By-election winners get a small marker, so it's clear at a glance */}
      <p className={`mt-2 text-sm ${result.by_election ? "font-semibold text-brand-red" : "font-medium"}`}>
        {result.by_election && <span aria-hidden="true">● </span>}
        {format(result.by_election ? t.results.byElection : t.results.elected, when)}
      </p>
      <p className="mt-0.5 text-sm">
        {rich(t.results.margin, { n: <span className="font-semibold">{formatVotes(result.margin)}</span> })}
      </p>
      <p className="mt-2 text-sm text-ink/70">
        {rich(t.results.runnerUp, {
          name: (
            <span lang={english} className="font-medium text-ink">
              {result.runner_up}
            </span>
          ),
          party: <span lang={english}>{result.runner_up_party}</span>,
        })}
      </p>
      <SourceLine result={result} checkedOn={checkedOn} />
    </section>
  );
}

// With acNo: an assembly constituency (MLA and MP). Without: a Lok Sabha seat (MP only).
// pcName is the official (ECI) name; pcNameShown, if given, is the Kannada one for Kannada pages.
type Props = { acNo?: number; acName?: string; pcNo: number; pcName: string; pcNameShown?: string; coloursOn: boolean };

export default function SeatResults({ acNo, acName, pcNo, pcName, pcNameShown, coloursOn }: Props) {
  const { locale, t } = useI18n();
  const [data, setData] = useState<SeatResults | null>(null);
  const [failed, setFailed] = useState(false);

  useEffect(() => {
    let current = true;
    loadSeatResults()
      .then((d) => current && setData(d))
      .catch(() => current && setFailed(true));
    return () => {
      current = false;
    };
  }, []);

  if (failed) {
    return (
      <p role="alert" className="mt-3 rounded-xl bg-brand-red/5 p-3 text-sm sm:mt-5">
        {t.results.error}
      </p>
    );
  }
  if (!data) {
    return (
      <p aria-live="polite" className="mt-3 animate-pulse rounded-xl bg-ink/[0.04] p-4 text-sm text-ink/70 motion-reduce:animate-none sm:mt-5">
        {t.results.loading}
      </p>
    );
  }

  const mla = acNo !== undefined ? data.mla[acNo] : undefined;
  const mp = data.mp[pcNo];
  // A pre-filled GitHub issue, so a report says which seat and what was shown.
  // (Kept in English: it's read by the site's maintainer on GitHub.)
  const report = new URL(`${REPO_URL}/issues/new`);
  report.searchParams.set("title", acNo !== undefined ? `Data error: ${acNo} ${acName}` : `Data error: Lok Sabha ${pcNo} ${pcName}`);
  report.searchParams.set(
    "body",
    [
      acNo !== undefined ? `Assembly constituency: ${acNo} ${acName}` : undefined,
      `Lok Sabha constituency: ${pcNo} ${pcName}`,
      "",
      "What is wrong, and what should it say? Please include a link to an official source if you can.",
      "",
      "",
      "---",
      mla && `MLA shown: ${mla.name} (${mla.party}), source: ${mla.source_url}`,
      mp && `MP shown: ${mp.name} (${mp.party}), source: ${mp.source_url}`,
    ]
      .filter((line) => line !== undefined)
      .join("\n"),
  );

  return (
    <div className="mt-3 space-y-3 sm:mt-5">
      {mla && <ResultCard id="seat-results-mla" role={t.results.yourMla} result={mla} coloured={coloursOn} checkedOn={data.checked_on} />}
      {mp && (
        <ResultCard
          id="seat-results-mp"
          role={t.results.yourMp}
          place={acNo !== undefined ? format(t.results.mpPlace, { number: pcNo, name: locale === "kn" && pcNameShown ? pcNameShown : pcName }) : undefined}
          result={mp}
          coloured={coloursOn}
          checkedOn={data.checked_on}
        />
      )}
      <p className="text-xs text-ink/70">
        {t.results.mistake}{" "}
        <a href={report.toString()} target="_blank" rel="noopener noreferrer" className={linkClass}>
          {t.results.report}
          <span className="sr-only"> {t.results.reportHint}</span>
        </a>
      </p>
    </div>
  );
}
