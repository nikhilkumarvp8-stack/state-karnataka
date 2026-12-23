"use client";

import Link from "next/link";
import { useEffect, useMemo, useRef, useState, useSyncExternalStore } from "react";
import { useI18n } from "./I18nProvider";
import { localePath } from "@/lib/i18n/config";
import { format, rich } from "@/lib/i18n/format";
import type { Dictionary } from "@/lib/i18n/dictionaries/en";
import {
  QUESTIONS_PER_DAY,
  gameNumber,
  previousDay,
  type Question,
} from "@/lib/game";

// "Over or Under", the daily game. Today's 5 questions arrive with the page (the
// server works them out from today's date, see lib/game.ts). The answers and
// streak are saved only in this browser's storage; nothing is ever sent anywhere.

type Answer = Question["answer"];
type Saved = { v: 1; days: Record<string, { answers: Answer[] }> };
const STORAGE_KEY = "state-karnataka-over-under";
const KEEP_DAYS = 400; // older days are forgotten
const EMPTY: Saved = { v: 1, days: {} };

// The saved games, read straight from this browser's storage. If storage is
// blocked, the game still works for this visit, it just isn't remembered.
let memoryCopy = "";
const listeners = new Set<() => void>();
function readRaw(): string {
  try {
    return localStorage.getItem(STORAGE_KEY) ?? memoryCopy;
  } catch {
    return memoryCopy;
  }
}
function parse(raw: string): Saved {
  try {
    const saved = JSON.parse(raw || "null");
    if (saved?.v === 1 && saved.days && typeof saved.days === "object") return saved;
  } catch {}
  return { v: 1, days: {} };
}
function save(data: Saved) {
  const days = Object.keys(data.days).sort().slice(-KEEP_DAYS);
  memoryCopy = JSON.stringify({ v: 1, days: Object.fromEntries(days.map((d) => [d, data.days[d]])) });
  try {
    localStorage.setItem(STORAGE_KEY, memoryCopy);
  } catch {}
  listeners.forEach((listener) => listener());
}
function subscribeToSaved(listener: () => void) {
  listeners.add(listener);
  return () => listeners.delete(listener);
}

// Days in a row with a finished game, up to today (or yesterday, if today's
// game isn't finished yet)
function streakFrom(data: Saved, today: string): number {
  const finished = (d: string) => (data.days[d]?.answers.length ?? 0) >= QUESTIONS_PER_DAY;
  let day = finished(today) ? today : previousDay(today);
  let count = 0;
  while (finished(day)) {
    count++;
    day = previousDay(day);
  }
  return count;
}

const votes = (n: number) => n.toLocaleString("en-IN");
const formatDate = (t: Dictionary, iso: string) =>
  `${Number(iso.slice(8, 10))} ${t.results.months[Number(iso.slice(5, 7)) - 1]} ${iso.slice(0, 4)}`;

const linkClass =
  "font-medium text-brand-red underline decoration-brand-red/30 underline-offset-2 hover:decoration-brand-red focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-brand-red";
const buttonClass =
  "inline-flex min-h-12 items-center justify-center gap-2 rounded-full px-6 py-3 text-lg font-semibold transition-colors focus-visible:outline-4 focus-visible:outline-offset-2 focus-visible:outline-brand-gold disabled:cursor-default";

// today: the date in India (YYYY-MM-DD); questions: today's 5, the same for everyone
export default function OverUnderGame({ today, questions }: { today: string; questions: Question[] }) {
  const { locale, t } = useI18n();
  const g = t.game;

  // null while the page is being built (there is no browser storage there)
  const raw = useSyncExternalStore(subscribeToSaved, readRaw, () => null);
  const saved = useMemo(() => (raw === null ? null : parse(raw)), [raw]);
  const [revealed, setRevealed] = useState(false); // showing the answer to the latest question?
  const [shareStatus, setShareStatus] = useState<"" | "copied" | "failed">("");
  const focusRef = useRef<HTMLHeadingElement>(null);
  const focusNext = useRef(false);

  // After an answer or "Next": move keyboard and screen-reader focus to the
  // answer, the next question or the score
  useEffect(() => {
    if (focusNext.current) {
      focusNext.current = false;
      focusRef.current?.focus();
    }
  });

  // In the page as sent by the server, nothing has been answered yet; this
  // browser's saved answers (if any) are read as soon as the page has loaded
  const played = saved ?? EMPTY;
  const answers = played.days[today]?.answers ?? [];
  const finished = answers.length >= QUESTIONS_PER_DAY;
  // While an answer is shown, "current" is the question just answered
  const current = revealed ? answers.length - 1 : answers.length;
  const question = questions[current];
  const score = answers.filter((a, i) => a === questions[i]?.answer).length;
  const english = locale === "en" ? undefined : "en"; // people's and party names stay as ECI writes them
  const seatName = (s: { name: string; name_kn: string }) => (locale === "kn" ? s.name_kn : s.name);

  function answer(choice: Answer) {
    const next: Saved = { v: 1, days: { ...played.days, [today]: { answers: [...answers, choice] } } };
    focusNext.current = true;
    setRevealed(true);
    save(next);
  }
  function goOn() {
    focusNext.current = true;
    setRevealed(false);
  }

  const header = (
    <p className="mt-6 text-sm font-semibold text-ink/70">
      {format(g.gameNo, { n: gameNumber(today), date: formatDate(t, today) })}
    </p>
  );

  // ---- The score, once all 5 are answered (and the last answer has been seen) ----
  if (finished && !revealed) {
    const marks = questions.map((q, i) => answers[i] === q.answer);
    const squares = marks.map((m) => (m ? "🟩" : "🟥")).join("");
    const url = `${window.location.origin}${localePath(locale, "/play")}`;
    const shareText = `${format(g.shareText, { n: gameNumber(today) })}\n${squares} ${score}/${QUESTIONS_PER_DAY}\n${url}`;
    const streak = streakFrom(played, today);
    async function share() {
      try {
        await navigator.clipboard.writeText(shareText);
        setShareStatus("copied");
      } catch {
        setShareStatus("failed");
      }
    }
    return (
      <div>
        {header}
        <section aria-labelledby="game-score" className="mt-4 rounded-2xl border border-ink/10 bg-white p-5 shadow-sm sm:p-6">
          <h2 id="game-score" ref={focusRef} tabIndex={-1} className="text-xl font-bold outline-none sm:text-2xl">
            {g.scoreHeading}: {format(g.score, { score, total: QUESTIONS_PER_DAY })}
          </h2>
          {/* The squares are for sharing; screen readers hear "right, right, wrong…" instead */}
          <p className="mt-2 text-3xl tracking-widest" aria-hidden="true">
            {squares}
          </p>
          <p className="sr-only">
            {format(g.resultsLabel, { list: marks.map((m) => (m ? g.resultRight : g.resultWrong)).join(", ") })}
          </p>
          <p className="mt-3 font-semibold">{streak === 1 ? g.streakOne : format(g.streakMany, { n: streak })}</p>
          <p className="mt-1 text-ink/75">{g.comeBack}</p>
          <button type="button" onClick={share} className={`${buttonClass} mt-5 bg-brand-red text-white hover:bg-brand-red-dark`}>
            {g.shareButton}
          </button>
          <p role="status" className="mt-3 min-h-6 text-sm font-semibold">
            {shareStatus === "copied" ? g.copied : shareStatus === "failed" ? g.copyFailed : ""}
          </p>
          {shareStatus === "failed" && (
            <textarea
              readOnly
              value={shareText}
              rows={3}
              aria-label={g.shareButton}
              onFocus={(e) => e.currentTarget.select()}
              className="mt-2 w-full max-w-md rounded-xl border border-ink/20 p-3 text-sm"
            />
          )}
        </section>
      </div>
    );
  }

  if (!question) return null;

  // ---- One question ----
  const text = questionText(question, g, seatName, locale);
  const choices: Answer[] = question.kind === "margin2023" || question.kind === "margin2024" ? ["over", "under"] : ["yes", "no"];
  const chosen = revealed ? answers[current] : null;
  const right = chosen === question.answer;
  const wordFor = (a: Answer) => g[a];

  return (
    <div>
      {header}
      <section aria-labelledby="game-question" className="mt-4 rounded-2xl border border-ink/10 bg-white p-5 shadow-sm sm:p-6">
        <p className="text-sm font-semibold text-brand-red">
          {format(g.questionOf, { n: current + 1, total: QUESTIONS_PER_DAY })}
        </p>
        <h2
          id="game-question"
          ref={revealed ? undefined : focusRef}
          tabIndex={-1}
          className="mt-1 text-xl font-bold leading-snug outline-none sm:text-2xl"
        >
          {text}
        </h2>

        <div role="group" aria-label={g.answersLabel} className="mt-5 flex flex-wrap gap-3">
          {choices.map((choice) => {
            const picked = chosen === choice;
            return (
              <button
                key={choice}
                type="button"
                disabled={revealed}
                aria-pressed={revealed ? picked : undefined}
                onClick={() => answer(choice)}
                className={`${buttonClass} min-w-32 border-2 ${
                  picked ? "border-ink bg-ink text-white" : revealed ? "border-ink/15 text-ink/50" : "border-ink/20 bg-cream hover:bg-brand-gold/30"
                }`}
              >
                {choice === "over" && <span aria-hidden="true">▲</span>}
                {choice === "under" && <span aria-hidden="true">▼</span>}
                {wordFor(choice)}
              </button>
            );
          })}
        </div>

        {revealed && chosen && (
          <div className={`mt-5 rounded-xl border-l-4 p-4 ${right ? "border-emerald-700 bg-emerald-50" : "border-brand-red bg-brand-red/5"}`}>
            <h3 ref={focusRef} tabIndex={-1} className="text-lg font-bold outline-none">
              <span aria-hidden="true">{right ? "✓ " : "✗ "}</span>
              {right ? g.correct : g.wrong}
              <span className="sr-only"> {format(g.youAnswered, { answer: wordFor(chosen) })}</span>
            </h3>
            <Facts question={question} t={t} seatName={seatName} english={english} locale={locale} />
            <button type="button" onClick={goOn} className={`${buttonClass} mt-4 bg-brand-red text-white hover:bg-brand-red-dark`}>
              {answers.length >= QUESTIONS_PER_DAY ? g.finish : g.next} <span aria-hidden="true">→</span>
            </button>
          </div>
        )}
      </section>
    </div>
  );
}

function questionText(
  q: Question,
  g: Dictionary["game"],
  seatName: (s: { name: string; name_kn: string }) => string,
  locale: "en" | "kn",
): string {
  switch (q.kind) {
    case "margin2023":
      return format(g.margin2023, { name: seatName(q.seat), threshold: votes(q.threshold) });
    case "margin2024":
      return format(g.margin2024, { name: seatName(q.mp), threshold: votes(q.threshold) });
    case "district":
      return format(g.district, { name: seatName(q.seat), district: q.district[locale] });
    case "lokSabha":
      return format(g.lokSabha, { name: seatName(q.seat), seat: seatName(q.mp) });
    case "reserved":
      return format(q.category === "SC" ? g.reservedSC : g.reservedST, { name: seatName(q.seat) });
  }
}

// After each answer: the real figure, the representative and the official source, as plain facts
function Facts({
  question: q,
  t,
  seatName,
  english,
  locale,
}: {
  question: Question;
  t: Dictionary;
  seatName: (s: { name: string; name_kn: string }) => string;
  english: string | undefined;
  locale: "en" | "kn";
}) {
  const g = t.game;
  const person = (name: string) => <span lang={english}>{name}</span>;
  const party = (name: string) => <span lang={english}>{name}</span>;
  const source = (url: string) => (
    <a href={url} target="_blank" rel="noopener noreferrer" className={linkClass}>
      {t.results.eci}
      <span className="sr-only"> {t.common.newTab}</span>
    </a>
  );

  if (q.kind === "margin2024") {
    return (
      <div className="mt-2 space-y-1 text-base">
        <p className="font-semibold">{format(g.factMargin2024, { name: seatName(q.mp), n: votes(q.mp.margin2024) })}</p>
        <p>{rich(g.mp, { name: person(q.mp.mp.name), party: party(q.mp.mp.party) })}</p>
        <p className="text-sm text-ink/75">
          {t.results.source} {source(q.mp.mp.source)} ·{" "}
          <Link href={localePath(locale, `/explore/lok-sabha/${q.mp.slug}`)} className={linkClass}>
            {format(t.compare.openOnMap, { name: seatName(q.mp) })}
          </Link>
        </p>
      </div>
    );
  }

  const s = q.seat;
  const when = { month: t.results.months[Number(s.mla.elected_on.slice(5, 7)) - 1], year: s.mla.elected_on.slice(0, 4) };
  const fact =
    q.kind === "margin2023"
      ? format(g.factMargin2023, { name: seatName(s), n: votes(s.margin2023) })
      : q.kind === "district"
        ? format(g.factDistrict, { name: seatName(s), district: locale === "kn" ? s.district_kn : s.district })
        : q.kind === "lokSabha"
          ? format(g.factLokSabha, { name: seatName(s), seat: seatName({ name: s.pc_name, name_kn: s.pc_name_kn }) })
          : format(s.reserved === "SC" ? g.factSC : s.reserved === "ST" ? g.factST : g.factGeneral, { name: seatName(s) });

  return (
    <div className="mt-2 space-y-1 text-base">
      <p className="font-semibold">{fact}</p>
      {q.kind === "margin2023" && <p>{rich(g.won2023, { name: person(s.winner2023), party: party(s.party2023) })}</p>}
      {/* The 2023 winner is still the MLA unless there was a by-election, so the
          same name isn't shown twice */}
      {(q.kind !== "margin2023" || s.mla.by_election) && (
        <p>
          {s.mla.by_election
            ? rich(g.mlaByElection, { ...when, name: person(s.mla.name), party: party(s.mla.party) })
            : rich(g.mla, { name: person(s.mla.name), party: party(s.mla.party) })}
        </p>
      )}
      <p className="text-sm text-ink/75">
        {t.results.source} {source(q.kind === "margin2023" ? s.source2023 : (s.mla.source ?? s.source2023))}
        {q.kind !== "margin2023" && (
          <>
            {" "}·{" "}
            <Link href={localePath(locale, "/about#sources")} className={linkClass}>
              {g.placeSource}
            </Link>
          </>
        )}{" "}
        ·{" "}
        <Link href={localePath(locale, `/explore/${s.slug}`)} className={linkClass}>
          {format(t.compare.openOnMap, { name: seatName(s) })}
        </Link>
      </p>
    </div>
  );
}
