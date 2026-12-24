import FadedKarnatakaMap from "@/components/FadedKarnatakaMap";
import { format } from "@/lib/i18n/format";
import { getDictionary } from "@/lib/i18n/server";

// The build plan, by word-list ID. Change done: false to done: true as each step is finished.
const progress = [
  { key: "website", done: true },
  { key: "districts", done: true },
  { key: "boundaries", done: true },
  { key: "data", done: true },
  { key: "colours", done: true },
  { key: "lokSabha", done: true },
  { key: "pin", done: true },
  { key: "kannada", done: true },
  { key: "compare", done: true },
  { key: "insights", done: true },
  { key: "game", done: true },
  { key: "security", done: true },
] as const;

const CheckIcon = () => (
  <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={3} strokeLinecap="round" strokeLinejoin="round" className="h-3.5 w-3.5" aria-hidden="true">
    <path d="M5 12.5l4.5 4.5L19 7.5" />
  </svg>
);

const HourglassIcon = () => (
  <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={2.5} strokeLinecap="round" strokeLinejoin="round" className="h-3.5 w-3.5" aria-hidden="true">
    <path d="M7 3h10M7 21h10M8 3c0 5 8 5 8 9s-8 4-8 9M16 3c0 5-8 5-8 9s8 4 8 9" />
  </svg>
);

// The progress box with the build list, shown under the Explore map.
// (order-5 places it after the map; see app/explore/layout.tsx)
export default async function ExploreProgress() {
  const { t } = await getDictionary();
  const doneCount = progress.filter((step) => step.done).length;

  return (
    <>
      {/* An invisible, zero-height marker shown at the very top of the Explore page
          (order-0). After a page change, Next.js scrolls to the first part of the new
          page; without this marker it would see this box at the bottom and scroll
          past the map. */}
      <div aria-hidden="true" className="order-0" />
      <section className="relative order-5 overflow-hidden border-t border-ink/10">
        {/* Faded Karnataka map in the background, like the homepage on phones */}
        <div className="pointer-events-none absolute inset-x-0 top-0 flex h-[700px] max-h-full justify-center pt-8 opacity-[0.12] lg:justify-end lg:pr-16">
          <FadedKarnatakaMap className="h-full w-auto max-w-full" />
        </div>

        <div className="relative mx-auto w-full max-w-6xl px-4 py-12 sm:px-6 sm:py-16">
          <div className="max-w-xl rounded-2xl border border-ink/10 bg-white p-6 shadow-sm sm:p-8">
            <span className="inline-flex items-center gap-2 rounded-full bg-brand-gold/30 px-3 py-1 text-sm font-semibold text-ink">
              <span aria-hidden="true" className="h-2 w-2 rounded-full bg-brand-red" />
              {t.progress.badge}
            </span>
            <p className="mt-4 text-xl font-semibold leading-snug sm:text-2xl">
              {t.progress.intro}
            </p>

            <h2 className="mt-8 text-sm font-semibold uppercase tracking-wider text-ink/70">
              {format(t.progress.heading, { done: doneCount, total: progress.length })}
            </h2>
            {/* Progress bar: the red part grows as steps are ticked off */}
            <div
              role="progressbar"
              aria-label={t.progress.barLabel}
              aria-valuemin={0}
              aria-valuemax={progress.length}
              aria-valuenow={doneCount}
              className="mt-3 h-2 overflow-hidden rounded-full bg-brand-gold/25"
            >
              <div
                className="h-full rounded-full bg-linear-to-r from-brand-gold to-brand-red"
                style={{ width: `${(doneCount / progress.length) * 100}%` }}
              />
            </div>

            <ul className="mt-5 space-y-3">
              {progress.map((step) => (
                <li key={step.key} className="flex items-start gap-3">
                  {step.done ? (
                    <span className="mt-0.5 flex h-6 w-6 shrink-0 items-center justify-center rounded-full bg-brand-red text-white">
                      <CheckIcon />
                    </span>
                  ) : (
                    <span className="mt-0.5 flex h-6 w-6 shrink-0 items-center justify-center rounded-full border-2 border-brand-gold bg-brand-gold/15 text-ink/70">
                      <HourglassIcon />
                    </span>
                  )}
                  <span className={step.done ? "font-medium" : "text-ink/70"}>
                    {t.progress[step.key]}
                    <span className="sr-only">{" "}{step.done ? t.progress.done : t.progress.inProgress}</span>
                  </span>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </section>
    </>
  );
}
