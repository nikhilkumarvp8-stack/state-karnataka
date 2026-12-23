import Link from "next/link";
import type { ReactNode } from "react";
import seatResults from "@/lib/seat-results.json";
import { constituencyPath, placeName, type ConstituencyLink } from "@/lib/constituencies";
import { localePath } from "@/lib/i18n/config";
import { format, rich } from "@/lib/i18n/format";
import { getDictionary } from "@/lib/i18n/server";
import type { Dictionary } from "@/lib/i18n/dictionaries/en";

// Two constituencies side by side. Every value comes from our verified files:
// lib/constituencies.json (place facts) and lib/seat-results.json (ECI results,
// made by scripts/build-panel-results.mjs). Nothing else is shown: no turnout or
// vote share, because those aren't in the verified data.
//
// It's drawn on the server, so the comparison is in the page itself (quick to
// open, and readable without JavaScript).

type Result = {
  name: string;
  party: string;
  party_short: string | null;
  margin: number;
  elected_on: string; // YYYY-MM
  by_election?: boolean;
  runner_up: string;
  runner_up_party: string;
  source_url: string;
  data_as_of: string; // YYYY-MM-DD
};
const results = seatResults as unknown as { checked_on: string; mla: Record<string, Result> };

const linkClass =
  "font-medium text-brand-red underline decoration-brand-red/30 underline-offset-2 hover:decoration-brand-red focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-brand-red";

// "2024-06-04" -> "4 June 2024", written by hand so time zones can't shift the day
const formatDate = (t: Dictionary, iso: string) =>
  `${Number(iso.slice(8, 10))} ${t.results.months[Number(iso.slice(5, 7)) - 1]} ${iso.slice(0, 4)}`;
const monthYear = (t: Dictionary, iso: string) => ({ month: t.results.months[Number(iso.slice(5, 7)) - 1], year: iso.slice(0, 4) });

type Row = { key: string; label: string; values: [ReactNode, ReactNode] };

export default async function CompareTable({ a, b }: { a: ConstituencyLink; b: ConstituencyLink }) {
  const { locale, t } = await getDictionary();
  const english = locale === "en" ? undefined : "en"; // people's and party names stay as ECI writes them
  const c = t.compare;
  const pair = [a, b] as const;

  const reserved = (r: ConstituencyLink["reserved"]) => (r === "SC" ? t.panel.sc : r === "ST" ? t.panel.st : t.panel.general);
  const party = (name: string, short: string | null) => (
    <span lang={english}>{short && short !== name ? `${name} (${short})` : name}</span>
  );
  // A result we don't have is said plainly, never guessed
  const fromResult = (place: ConstituencyLink, show: (r: Result) => ReactNode) => {
    const r = results.mla[String(place.ac_no)];
    return r ? show(r) : <span className="text-ink/60">{c.noResult}</span>;
  };
  const both = (show: (place: ConstituencyLink) => ReactNode): [ReactNode, ReactNode] => [show(a), show(b)];

  const rows: Row[] = [
    { key: "district", label: c.district, values: both((p) => (locale === "kn" ? p.district_kn : p.district)) },
    {
      key: "lokSabha",
      label: c.lokSabha,
      values: both((p) => `${p.pc_no}. ${locale === "kn" ? p.pc_name_kn : p.pc_name}${p.pc_reserved ? ` (${p.pc_reserved})` : ""}`),
    },
    { key: "reserved", label: c.reserved, values: both((p) => reserved(p.reserved)) },
    {
      key: "mla",
      label: c.mla,
      values: both((p) => fromResult(p, (r) => <span lang={english} className="font-semibold">{r.name}</span>)),
    },
    { key: "party", label: c.party, values: both((p) => fromResult(p, (r) => party(r.party, r.party_short))) },
    {
      key: "elected",
      label: c.elected,
      values: both((p) =>
        fromResult(p, (r) => (
          <span className={r.by_election ? "font-semibold text-brand-red" : undefined}>
            {r.by_election && <span aria-hidden="true">● </span>}
            {format(r.by_election ? t.results.byElection : t.results.elected, monthYear(t, r.elected_on))}
          </span>
        )),
      ),
    },
    {
      key: "margin",
      label: c.margin,
      values: both((p) => fromResult(p, (r) => format(c.votes, { n: r.margin.toLocaleString("en-IN") }))),
    },
    {
      key: "runnerUp",
      label: c.runnerUp,
      values: both((p) =>
        fromResult(p, (r) =>
          rich(c.nameAndParty, {
            name: <span lang={english}>{r.runner_up}</span>,
            party: <span lang={english}>{r.runner_up_party}</span>,
          }),
        ),
      ),
    },
    {
      key: "source",
      label: c.source,
      values: both((p) =>
        fromResult(p, (r) => (
          <span className="text-sm">
            <a href={r.source_url} target="_blank" rel="noopener noreferrer" className={linkClass}>
              {t.results.eci}
              {r.source_url.startsWith("https://web.archive.org/") && ` ${t.results.archived}`}
              {/\.xlsx?$/.test(r.source_url) && ` ${t.results.excel}`}
              <span className="sr-only">
                {" "}
                ({placeName(p, locale)}) {t.common.newTab}
              </span>
            </a>
            <span className="block text-ink/70">{format(t.results.dataAsOf, { date: formatDate(t, r.data_as_of) })}</span>
          </span>
        )),
      ),
    },
  ];

  // Column heading for each constituency: name, number and a link to the map
  const heading = (p: ConstituencyLink) => (
    <>
      <span className="block text-xs font-semibold uppercase tracking-wider text-brand-red">
        {format(t.panel.acEyebrow, { number: p.ac_no })}
      </span>
      <span className="mt-0.5 block text-xl font-extrabold leading-tight sm:text-2xl">{placeName(p, locale)}</span>
      {locale === "kn" && (
        <span className="mt-0.5 block text-xs font-normal text-ink/70">
          {rich(t.panel.officialName, { name: <span lang="en">{p.name}</span> })}
        </span>
      )}
    </>
  );
  const mapLink = (p: ConstituencyLink) => (
    <Link href={localePath(locale, constituencyPath(p))} className={`${linkClass} text-sm`}>
      {format(c.openOnMap, { name: placeName(p, locale) })}
    </Link>
  );
  const caption = format(c.tableCaption, { a: placeName(a, locale), b: placeName(b, locale) });

  return (
    <div>
      {/* Computers and tablets: one table, the two constituencies in two columns */}
      <div className="hidden overflow-hidden rounded-2xl border border-ink/10 bg-white shadow-sm md:block">
        <table className="w-full table-fixed border-collapse text-left">
          <caption className="sr-only">{caption}</caption>
          <colgroup>
            <col className="w-1/5" />
            <col className="w-2/5" />
            <col className="w-2/5" />
          </colgroup>
          <thead>
            <tr className="border-b border-ink/10 bg-cream/60 align-top">
              <td className="p-4" />
              {pair.map((p) => (
                <th key={p.ac_no} scope="col" className="p-4 font-normal">
                  {heading(p)}
                </th>
              ))}
            </tr>
          </thead>
          <tbody className="divide-y divide-ink/10">
            {rows.map((row) => (
              <tr key={row.key} className="align-top">
                <th scope="row" className="p-4 text-sm font-semibold text-ink/70">
                  {row.label}
                </th>
                {row.values.map((value, i) => (
                  <td key={i} className="p-4">
                    {value}
                  </td>
                ))}
              </tr>
            ))}
            <tr>
              <td className="p-4" />
              {pair.map((p) => (
                <td key={p.ac_no} className="p-4">
                  {mapLink(p)}
                </td>
              ))}
            </tr>
          </tbody>
        </table>
      </div>

      {/* Phones: the two constituencies one above the other */}
      <div className="space-y-4 md:hidden">
        {pair.map((p, i) => (
          <section
            key={p.ac_no}
            aria-labelledby={`compare-${p.ac_no}`}
            className="overflow-hidden rounded-2xl border border-ink/10 bg-white shadow-sm"
          >
            <h2 id={`compare-${p.ac_no}`} className="border-b border-ink/10 bg-cream/60 p-4 font-normal">
              {heading(p)}
            </h2>
            <dl className="divide-y divide-ink/10">
              {rows.map((row) => (
                <div key={row.key} className="grid grid-cols-[7.5rem_1fr] gap-3 px-4 py-3">
                  <dt className="text-sm font-semibold text-ink/70">{row.label}</dt>
                  <dd>{row.values[i]}</dd>
                </div>
              ))}
            </dl>
            <p className="border-t border-ink/10 px-4 py-3">{mapLink(p)}</p>
          </section>
        ))}
      </div>

      <p className="mt-4 text-sm leading-relaxed text-ink/70">
        {c.onlyVerified} {format(t.results.checked, monthYear(t, results.checked_on))}.
      </p>
    </div>
  );
}
