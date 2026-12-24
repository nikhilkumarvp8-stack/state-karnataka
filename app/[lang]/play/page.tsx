import type { Metadata } from "next";
import { connection } from "next/server";
import { Suspense } from "react";
import OverUnderGame from "@/components/OverUnderGame";
import { QuestionSkeleton } from "@/components/Skeleton";
import { questionsFor, todayInIndia } from "@/lib/game";
import { buildGamePool } from "@/lib/game-pool";
import { localePath } from "@/lib/i18n/config";
import { getDictionary } from "@/lib/i18n/server";

export async function generateMetadata(): Promise<Metadata> {
  const { locale, t } = await getDictionary();
  return {
    title: t.game.metaTitle,
    description: t.game.metaDescription,
    alternates: { canonical: localePath(locale, "/play"), languages: { en: "/play", kn: "/kn/play" } },
  };
}

// Today's 5 questions. They depend on today's date, so they're worked out when
// someone visits (not when the site is built), from the date in India. Only
// those 5 are sent to the browser, so the page stays small and the first
// question is in the page straight away.
async function TodaysGame() {
  await connection(); // wait for a visit: "today" is only known then
  const today = todayInIndia();
  return <OverUnderGame today={today} questions={questionsFor(today, buildGamePool())} />;
}

// /play — "Over or Under". The heading and notes are built ahead of time; the
// game itself arrives a moment later.
export default async function PlayPage() {
  const { t } = await getDictionary();
  return (
    <div className="mx-auto w-full max-w-3xl flex-1 px-4 pb-16 pt-6 sm:px-6 sm:pt-12">
      <div aria-hidden="true" className="mb-3 h-1.5 w-16 rounded-full bg-brand-gold sm:mb-4" />
      <h1 className="text-3xl font-extrabold tracking-tight sm:text-5xl">{t.game.heading}</h1>
      <p className="mt-2 text-base font-semibold sm:text-lg">{t.game.subheading}</p>

      {/* A placeholder the size of a question card, so nothing below jumps when it arrives */}
      <Suspense fallback={<QuestionSkeleton label={t.common.loading} />}>
        <TodaysGame />
      </Suspense>

      <p className="mt-6 text-sm leading-relaxed text-ink/70">{t.game.privacy}</p>
      <details className="mt-4 rounded-xl border border-ink/10 bg-white">
        <summary className="cursor-pointer rounded-xl px-4 py-3 font-semibold focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-brand-red">
          {t.game.howHeading}
        </summary>
        <p className="px-4 pb-4 leading-relaxed text-ink/75">{t.game.howText}</p>
      </details>
    </div>
  );
}
