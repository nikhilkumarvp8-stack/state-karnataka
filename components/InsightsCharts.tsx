import Link from "next/link";
import type { ReactNode } from "react";
import { constituencyPath, placeName, type ConstituencyLink } from "@/lib/constituencies";
import { localePath, type Locale } from "@/lib/i18n/config";
import { format } from "@/lib/i18n/format";
import type { Dictionary } from "@/lib/i18n/dictionaries/en";
import { partyColour } from "@/lib/party-colours";
import {
  ASSEMBLY_SEATS,
  LOK_SABHA_SEATS,
  byElections,
  margins2023,
  reservedByParty,
  seatsByDistrict,
  seatsNow,
  shortName,
  type Contest,
  type PartyCount,
} from "@/lib/insights";

// The five charts on the Insights page. They're plain HTML drawn on the server:
// every bar has its number written next to it and every square has its party's
// label inside, so colour is never the only clue. Each chart has a table version
// (in a "Table version" box that opens with Enter or a click).

type Words = { locale: Locale; t: Dictionary };

const linkClass =
  "font-medium text-brand-red underline decoration-brand-red/30 underline-offset-2 hover:decoration-brand-red focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-brand-red";
const thClass = "border-b border-ink/15 px-3 py-2 text-left font-semibold";
const tdClass = "border-b border-ink/10 px-3 py-2";

const votes = (n: number) => n.toLocaleString("en-IN");
// "2024-06-04" -> "4 June 2024"; "2024-11" -> November 2024
const formatDate = (t: Dictionary, iso: string) =>
  `${Number(iso.slice(8, 10))} ${t.results.months[Number(iso.slice(5, 7)) - 1]} ${iso.slice(0, 4)}`;
const monthYear = (t: Dictionary, iso: string) => ({ month: t.results.months[Number(iso.slice(5, 7)) - 1], year: iso.slice(0, 4) });

// A short label for every party: ECI's own short name, or the first letters of
// the name (e.g. "KRPP"). The key under each chart spells every label out.
export function partyLabel(party: string, short: string | null = shortName(party)): string {
  if (short) return short;
  return party
    .split(/\s+/)
    .filter((w) => /^[A-Za-z]/.test(w))
    .map((w) => w[0].toUpperCase())
    .join("");
}

// Party names stay in English, as ECI writes them
function PartyName({ party, locale }: { party: string; locale: Locale }) {
  return <span lang={locale === "en" ? undefined : "en"}>{party}</span>;
}

function Swatch({ party }: { party: string }) {
  const colour = partyColour(party);
  return (
    <span
      aria-hidden="true"
      className="inline-block h-3 w-3 shrink-0 rounded-sm ring-1 ring-inset ring-ink/20"
      style={{ backgroundColor: colour.fill }}
    />
  );
}

function PlaceLink({ c, locale, children }: { c: ConstituencyLink; locale: Locale; children?: ReactNode }) {
  return (
    <Link href={localePath(locale, constituencyPath(c))} className={linkClass}>
      {children ?? `${placeName(c, locale)} (${c.ac_no})`}
    </Link>
  );
}

// Under every chart: where the numbers come from, and how fresh they are
function SourceNote({ words, sources, checkedOn }: { words: Words; sources: { text: string; asOf: string }[]; checkedOn: string }) {
  const { locale, t } = words;
  return (
    <div className="mt-4 space-y-1 text-xs leading-relaxed text-ink/70">
      {sources.map((s) => (
        <p key={s.text}>
          {t.results.source} {s.text} · {format(t.results.dataAsOf, { date: formatDate(t, s.asOf) })}
        </p>
      ))}
      <p>
        {format(t.results.checked, monthYear(t, checkedOn))} ·{" "}
        <Link href={localePath(locale, "/about#sources")} className={linkClass}>
          {t.insights.aboutData}
        </Link>
      </p>
    </div>
  );
}

function TableVersion({ words, caption, children }: { words: Words; caption: string; children: ReactNode }) {
  return (
    <details className="mt-4 rounded-xl border border-ink/10 bg-cream/50">
      <summary className="cursor-pointer rounded-xl px-4 py-2.5 text-sm font-semibold focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-brand-red">
        {words.t.insights.tableShow}
      </summary>
      <div className="overflow-x-auto px-4 pb-4">
        <table className="w-full min-w-[20rem] border-collapse text-sm">
          <caption className="py-2 text-left text-ink/70">{caption}</caption>
          {children}
        </table>
      </div>
    </details>
  );
}

// The labels used inside squares and bars, spelled out
function PartyKey({ words, parties }: { words: Words; parties: string[] }) {
  return (
    <div className="mt-3 text-xs text-ink/75">
      <span className="font-semibold">{words.t.insights.keyHeading}:</span>{" "}
      {parties.map((party, i) => (
        <span key={party} className="inline-flex items-center gap-1 whitespace-nowrap">
          {i > 0 && <span aria-hidden="true" className="px-1">·</span>}
          <Swatch party={party} />
          {partyLabel(party)} = <PartyName party={party} locale={words.locale} />
        </span>
      ))}
    </div>
  );
}

export function ChartSection({ id, title, intro, children }: { id: string; title: string; intro?: string; children: ReactNode }) {
  return (
    // content-visibility: the browser skips drawing a chart until it's near the screen
    <section aria-labelledby={id} className="chart-section scroll-mt-24 rounded-2xl border border-ink/10 bg-white p-4 shadow-sm sm:p-6">
      <h2 id={id} className="text-xl font-bold sm:text-2xl">
        {title}
      </h2>
      {intro && <p className="mt-1 max-w-3xl text-sm leading-relaxed text-ink/75">{intro}</p>}
      {children}
    </section>
  );
}

// ---- 1. Seats held now by party -------------------------------------------------
function PartyBars({ words, parties, total }: { words: Words; parties: PartyCount[]; total: number }) {
  return (
    <ul className="mt-3 space-y-2">
      {parties.map((p) => {
        const colour = partyColour(p.party);
        return (
          <li key={p.party} className="grid grid-cols-[minmax(0,1fr)_auto] items-center gap-x-3 gap-y-1 sm:grid-cols-[14rem_minmax(0,1fr)_auto]">
            <span className="flex items-center gap-1.5 text-sm font-medium">
              <Swatch party={p.party} />
              <span>
                {partyLabel(p.party, p.short)}
                {p.short !== p.party && (
                  <span className="font-normal text-ink/70">
                    {" "}· <PartyName party={p.party} locale={words.locale} />
                  </span>
                )}
              </span>
            </span>
            <span aria-hidden="true" className="col-span-2 row-start-2 h-4 rounded-sm bg-ink/[0.05] sm:col-span-1 sm:row-start-auto">
              <span
                className="block h-full rounded-sm ring-1 ring-inset ring-ink/15"
                style={{ width: `${(p.seats / total) * 100}%`, minWidth: "0.25rem", backgroundColor: colour.fill }}
              />
            </span>
            <span className="text-right text-sm font-semibold tabular-nums">
              {format(words.t.insights.seatsValue, { n: p.seats, total })}
            </span>
          </li>
        );
      })}
    </ul>
  );
}

function PartyTable({ words, parties, caption, total }: { words: Words; parties: PartyCount[]; caption: string; total: number }) {
  const { t } = words;
  return (
    <TableVersion words={words} caption={caption}>
      <thead>
        <tr>
          <th scope="col" className={thClass}>{t.insights.party}</th>
          <th scope="col" className={`${thClass} text-right`}>{t.insights.seats}</th>
        </tr>
      </thead>
      <tbody>
        {parties.map((p) => (
          <tr key={p.party}>
            <th scope="row" className={`${tdClass} font-normal`}>
              <PartyName party={p.party} locale={words.locale} />
            </th>
            <td className={`${tdClass} text-right tabular-nums`}>{p.seats}</td>
          </tr>
        ))}
        <tr>
          <th scope="row" className={`${tdClass} font-semibold`}>{t.insights.total}</th>
          <td className={`${tdClass} text-right font-semibold tabular-nums`}>{total}</td>
        </tr>
      </tbody>
    </TableVersion>
  );
}

export function SeatsNowChart({ words, id }: { words: Words; id: string }) {
  const { t } = words;
  const data = seatsNow();
  const assemblyTitle = format(t.insights.seatsAssembly, { n: ASSEMBLY_SEATS });
  const lokSabhaTitle = format(t.insights.seatsLokSabha, { n: LOK_SABHA_SEATS });
  return (
    <ChartSection id={id} title={t.insights.seatsTitle}>
      <div className="mt-4 grid gap-8 lg:grid-cols-2">
        <div>
          <h3 className="font-semibold">{assemblyTitle}</h3>
          <PartyBars words={words} parties={data.assembly} total={ASSEMBLY_SEATS} />
          <PartyTable words={words} parties={data.assembly} caption={`${t.insights.seatsTitle}: ${assemblyTitle}`} total={ASSEMBLY_SEATS} />
        </div>
        <div>
          <h3 className="font-semibold">{lokSabhaTitle}</h3>
          <PartyBars words={words} parties={data.lokSabha} total={LOK_SABHA_SEATS} />
          <PartyTable words={words} parties={data.lokSabha} caption={`${t.insights.seatsTitle}: ${lokSabhaTitle}`} total={LOK_SABHA_SEATS} />
        </div>
      </div>
      <SourceNote
        words={words}
        checkedOn={data.checkedOn}
        sources={[
          { text: t.insights.seatsSource, asOf: data.assemblyAsOf },
          { text: t.insights.seatsSourceLs, asOf: data.lokSabhaAsOf },
        ]}
      />
    </ChartSection>
  );
}

// ---- 2. Closest and largest margins in 2023 ----------------------------------------
function MarginList({ words, title, contests, headingId }: { words: Words; title: string; contests: Contest[]; headingId: string }) {
  const { locale, t } = words;
  const max = Math.max(...contests.map((x) => x.margin));
  return (
    <div>
      <h3 id={headingId} className="font-semibold">{title}</h3>
      <ol aria-labelledby={headingId} className="mt-3 space-y-2.5">
        {contests.map((x, i) => (
          <li key={x.c.ac_no} className="text-sm">
            <div className="flex flex-wrap items-baseline justify-between gap-x-3">
              <span>
                <span className="tabular-nums text-ink/60">{i + 1}.</span>{" "}
                <PlaceLink c={x.c} locale={locale} />{" "}
                <span className="text-ink/70">· {partyLabel(x.party)}</span>
              </span>
              <span className="font-semibold tabular-nums">{format(t.insights.votes, { n: votes(x.margin) })}</span>
            </div>
            <span aria-hidden="true" className="mt-1 block h-2.5 rounded-sm bg-ink/[0.05]">
              <span
                className="block h-full rounded-sm ring-1 ring-inset ring-ink/15"
                style={{ width: `${(x.margin / max) * 100}%`, minWidth: "0.25rem", backgroundColor: partyColour(x.party).fill }}
              />
            </span>
          </li>
        ))}
      </ol>
      <TableVersion words={words} caption={title}>
        <thead>
          <tr>
            <th scope="col" className={thClass}>{t.insights.constituency}</th>
            <th scope="col" className={thClass}>{t.insights.winner}</th>
            <th scope="col" className={`${thClass} text-right`}>{t.insights.margin}</th>
          </tr>
        </thead>
        <tbody>
          {contests.map((x) => (
            <tr key={x.c.ac_no}>
              <th scope="row" className={`${tdClass} font-normal`}>{placeName(x.c, locale)} ({x.c.ac_no})</th>
              <td className={tdClass}><PartyName party={x.party} locale={locale} /></td>
              <td className={`${tdClass} text-right tabular-nums`}>{votes(x.margin)}</td>
            </tr>
          ))}
        </tbody>
      </TableVersion>
    </div>
  );
}

export function MarginsChart({ words, id }: { words: Words; id: string }) {
  const { t } = words;
  const data = margins2023();
  const parties = [...new Set([...data.closest, ...data.largest].map((x) => x.party))];
  return (
    <ChartSection id={id} title={t.insights.marginsTitle} intro={t.insights.marginsIntro}>
      <div className="mt-4 grid gap-8 lg:grid-cols-2">
        <MarginList words={words} title={t.insights.closestTitle} contests={data.closest} headingId={`${id}-closest`} />
        <MarginList words={words} title={t.insights.largestTitle} contests={data.largest} headingId={`${id}-largest`} />
      </div>
      <PartyKey words={words} parties={parties} />
      <SourceNote words={words} checkedOn={seatsNow().checkedOn} sources={[{ text: t.insights.marginsSource, asOf: data.asOf }]} />
    </ChartSection>
  );
}

// ---- 3. Seats by district -------------------------------------------------------------
export function DistrictChart({ words, id }: { words: Words; id: string }) {
  const { locale, t } = words;
  const districts = seatsByDistrict();
  const now = seatsNow();
  const allParties = now.assembly.map((p) => p.party);
  return (
    <ChartSection id={id} title={t.insights.districtTitle} intro={t.insights.districtIntro}>
      <ul className="mt-4 divide-y divide-ink/10">
        {districts.map((d) => {
          const name = locale === "kn" ? d.district_kn : d.district;
          return (
            <li key={d.district} className="grid gap-2 py-3 sm:grid-cols-[12rem_minmax(0,1fr)] sm:gap-4">
              <div className="text-sm">
                <span className="font-semibold">{name}</span>{" "}
                <span className="text-ink/70">· {format(t.insights.districtSeats, { n: d.seats.length })}</span>
                <span className="block text-xs text-ink/70">
                  {d.parties.map((p) => `${partyLabel(p.party, p.short)} ${p.seats}`).join(" · ")}
                </span>
              </div>
              <ul className="flex flex-wrap gap-1" aria-label={name}>
                {d.seats.map((s) => {
                  const colour = partyColour(s.party);
                  const short = partyLabel(s.party, s.short);
                  // Starts with the label you see ("BJP"), so voice control ("click BJP") works too
                  const label = format(t.insights.seatLabel, { label: short, name: placeName(s.c, locale), number: s.c.ac_no, party: s.party });
                  return (
                    <li key={s.c.ac_no}>
                      <Link
                        href={localePath(locale, constituencyPath(s.c))}
                        aria-label={label}
                        title={label}
                        className="seat-square"
                        style={{ backgroundColor: colour.fill, color: colour.text }}
                      >
                        {short}
                      </Link>
                    </li>
                  );
                })}
              </ul>
            </li>
          );
        })}
      </ul>
      <PartyKey words={words} parties={allParties} />
      <TableVersion words={words} caption={t.insights.districtTitle}>
        <thead>
          <tr>
            <th scope="col" className={thClass}>{t.insights.district}</th>
            {allParties.map((p) => (
              <th key={p} scope="col" className={`${thClass} text-right`}>
                <PartyName party={p} locale={locale} />
              </th>
            ))}
            <th scope="col" className={`${thClass} text-right`}>{t.insights.total}</th>
          </tr>
        </thead>
        <tbody>
          {districts.map((d) => (
            <tr key={d.district}>
              <th scope="row" className={`${tdClass} font-normal`}>{locale === "kn" ? d.district_kn : d.district}</th>
              {allParties.map((p) => (
                <td key={p} className={`${tdClass} text-right tabular-nums`}>
                  {d.parties.find((x) => x.party === p)?.seats ?? 0}
                </td>
              ))}
              <td className={`${tdClass} text-right font-semibold tabular-nums`}>{d.seats.length}</td>
            </tr>
          ))}
        </tbody>
      </TableVersion>
      <SourceNote words={words} checkedOn={now.checkedOn} sources={[{ text: t.insights.districtSource, asOf: now.assemblyAsOf }]} />
    </ChartSection>
  );
}

// ---- 4. Reserved seats by party ---------------------------------------------------------
export function ReservedChart({ words, id }: { words: Words; id: string }) {
  const { locale, t } = words;
  const categories = reservedByParty();
  const now = seatsNow();
  const categoryName = (c: string) => (c === "SC" ? t.panel.sc : c === "ST" ? t.panel.st : t.panel.general);
  const allParties = now.assembly.map((p) => p.party);
  return (
    <ChartSection id={id} title={t.insights.reservedTitle} intro={t.insights.reservedIntro}>
      <ul className="mt-4 space-y-5">
        {categories.map((cat) => (
          <li key={cat.category}>
            <p className="text-sm">
              <span className="font-semibold">{categoryName(cat.category)}</span>{" "}
              <span className="text-ink/70">· {format(t.insights.districtSeats, { n: cat.total })}</span>
            </p>
            {/* One bar per category, split by party; the numbers are written below it */}
            <span aria-hidden="true" className="mt-1.5 flex h-7 overflow-hidden rounded-md ring-1 ring-inset ring-ink/15">
              {cat.parties.map((p) => {
                const colour = partyColour(p.party);
                const share = (p.seats / cat.total) * 100;
                return (
                  <span
                    key={p.party}
                    className="flex items-center justify-center border-r border-white/70 text-[11px] font-bold last:border-r-0"
                    style={{ width: `${share}%`, backgroundColor: colour.fill, color: colour.text }}
                  >
                    {share >= 8 ? partyLabel(p.party, p.short) : ""}
                  </span>
                );
              })}
            </span>
            <p className="mt-1.5 flex flex-wrap gap-x-3 gap-y-1 text-sm">
              {cat.parties.map((p) => (
                <span key={p.party} className="inline-flex items-center gap-1.5">
                  <Swatch party={p.party} />
                  {partyLabel(p.party, p.short)} <span className="font-semibold tabular-nums">{p.seats}</span>
                </span>
              ))}
            </p>
          </li>
        ))}
      </ul>
      <PartyKey words={words} parties={allParties} />
      <TableVersion words={words} caption={t.insights.reservedTitle}>
        <thead>
          <tr>
            <th scope="col" className={thClass}>{t.insights.category}</th>
            {allParties.map((p) => (
              <th key={p} scope="col" className={`${thClass} text-right`}>
                <PartyName party={p} locale={locale} />
              </th>
            ))}
            <th scope="col" className={`${thClass} text-right`}>{t.insights.total}</th>
          </tr>
        </thead>
        <tbody>
          {categories.map((cat) => (
            <tr key={cat.category}>
              <th scope="row" className={`${tdClass} font-normal`}>{categoryName(cat.category)}</th>
              {allParties.map((p) => (
                <td key={p} className={`${tdClass} text-right tabular-nums`}>
                  {cat.parties.find((x) => x.party === p)?.seats ?? 0}
                </td>
              ))}
              <td className={`${tdClass} text-right font-semibold tabular-nums`}>{cat.total}</td>
            </tr>
          ))}
        </tbody>
      </TableVersion>
      <SourceNote words={words} checkedOn={now.checkedOn} sources={[{ text: t.insights.reservedSource, asOf: now.assemblyAsOf }]} />
    </ChartSection>
  );
}

// ---- 5. By-elections since 2023 ------------------------------------------------------------
export function ByElectionsChart({ words, id }: { words: Words; id: string }) {
  const { locale, t } = words;
  const list = byElections();
  const changed = list.filter((x) => x.changed).length;
  const now = seatsNow();
  const parties = [...new Set(list.flatMap((x) => [x.party2023, x.partyNow]))];
  const partyChip = (party: string) => {
    const colour = partyColour(party);
    return (
      <span
        className="inline-block rounded-full px-2 py-0.5 text-xs font-semibold ring-1 ring-inset ring-ink/15"
        style={{ backgroundColor: colour.fill, color: colour.text }}
      >
        {partyLabel(party)}
      </span>
    );
  };
  return (
    <ChartSection id={id} title={t.insights.byTitle} intro={t.insights.byIntro}>
      <p className="mt-3 font-semibold">{format(t.insights.bySummary, { changed, total: list.length })}</p>
      <ul className="mt-3 divide-y divide-ink/10 rounded-xl border border-ink/10">
        {list.map((x) => (
          <li key={x.c.ac_no} className="grid gap-2 p-3 text-sm sm:grid-cols-[minmax(0,1fr)_auto] sm:items-center">
            <div>
              <PlaceLink c={x.c} locale={locale} />{" "}
              <span className="text-ink/70">· {t.insights.byNow} {format(t.insights.byWhen, monthYear(t, x.electedOn))}</span>
            </div>
            <div className="flex flex-wrap items-center gap-2">
              <span className="text-ink/70">{t.insights.by2023}</span> {partyChip(x.party2023)}
              <span aria-hidden="true">→</span>
              <span className="text-ink/70">{t.insights.byNow}</span> {partyChip(x.partyNow)}
              <span className={`ml-1 rounded-full px-2 py-0.5 text-xs font-semibold ${x.changed ? "bg-brand-red text-white" : "bg-ink/[0.07]"}`}>
                {x.changed ? t.insights.byChanged : t.insights.bySame}
              </span>
            </div>
          </li>
        ))}
      </ul>
      <PartyKey words={words} parties={parties} />
      <TableVersion words={words} caption={t.insights.byTitle}>
        <thead>
          <tr>
            <th scope="col" className={thClass}>{t.insights.constituency}</th>
            <th scope="col" className={thClass}>{t.insights.when}</th>
            <th scope="col" className={thClass}>{t.insights.winner}</th>
            <th scope="col" className={thClass}>{t.insights.byNow}</th>
            <th scope="col" className={thClass}>{t.insights.result}</th>
          </tr>
        </thead>
        <tbody>
          {list.map((x) => (
            <tr key={x.c.ac_no}>
              <th scope="row" className={`${tdClass} font-normal`}>{placeName(x.c, locale)} ({x.c.ac_no})</th>
              <td className={tdClass}>{format(t.insights.byWhen, monthYear(t, x.electedOn))}</td>
              <td className={tdClass}><PartyName party={x.party2023} locale={locale} /></td>
              <td className={tdClass}><PartyName party={x.partyNow} locale={locale} /></td>
              <td className={tdClass}>{x.changed ? t.insights.byChanged : t.insights.bySame}</td>
            </tr>
          ))}
        </tbody>
      </TableVersion>
      <div className="mt-4 text-xs leading-relaxed text-ink/70">
        <p>
          {t.results.source} {t.insights.bySource}:{" "}
          {list.map((x, i) => (
            <span key={x.c.ac_no}>
              {i > 0 && ", "}
              <a href={x.sourceUrl} target="_blank" rel="noopener noreferrer" className={linkClass}>
                {placeName(x.c, locale)}
                <span className="sr-only"> {t.common.newTab}</span>
              </a>
            </span>
          ))}
        </p>
      </div>
      <SourceNote words={words} checkedOn={now.checkedOn} sources={[{ text: t.insights.bySource, asOf: now.assemblyAsOf }]} />
    </ChartSection>
  );
}
