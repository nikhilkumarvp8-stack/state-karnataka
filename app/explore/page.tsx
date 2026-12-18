import type { Metadata } from "next";
import KarnatakaMap from "@/components/KarnatakaMap";
import ConstituencyMap from "@/components/ConstituencyMap";

export const metadata: Metadata = {
  title: "Explore",
  description:
    "An interactive map of all 224 Karnataka assembly constituencies. Hover or tap to see each name.",
};

// The build plan. Change done: false to done: true as each step is finished.
const progress = [
  { label: "Website set up and live", done: true },
  { label: "Karnataka district map", done: true },
  { label: "Constituency boundaries", done: true },
  { label: "MLA and MP data (Election Commission of India)", done: false },
  { label: "Search by PIN code", done: false },
  { label: "Kannada and English", done: false },
];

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

export default function ExplorePage() {
  const doneCount = progress.filter((step) => step.done).length;

  return (
    <>
      {/* 1. A short heading, so the map is visible straight away, even on small phones */}
      <section className="mx-auto w-full max-w-6xl px-4 pb-4 pt-6 sm:px-6 sm:pb-6 sm:pt-12">
        <div aria-hidden="true" className="mb-3 h-1.5 w-16 rounded-full bg-brand-gold sm:mb-4" />
        <h1 className="text-3xl font-extrabold tracking-tight sm:text-5xl">Explore</h1>
        <p className="mt-1 text-base font-semibold sm:mt-2 sm:text-xl">
          All 224 assembly constituencies of Karnataka
        </p>
      </section>

      {/* 2. The interactive map: full width, most of the screen height */}
      <ConstituencyMap />
      <p className="mx-auto w-full max-w-6xl px-4 py-3 text-sm leading-relaxed text-ink/70 sm:px-6">
        Hover over a constituency, or tap it on a phone, to see its name. Zoom in to see all the
        names, and press <span className="font-semibold">Reset view</span> to see the whole state
        again. Boundaries are simplified and for illustration only.
      </p>

      {/* 3. What's coming next */}
      <section className="relative overflow-hidden border-t border-ink/10">
        {/* Faded Karnataka map in the background, like the homepage on phones */}
        <div className="pointer-events-none absolute inset-x-0 top-0 flex h-[700px] max-h-full justify-center pt-8 opacity-[0.12] lg:justify-end lg:pr-16">
          <KarnatakaMap className="h-full w-auto max-w-full" />
        </div>

        <div className="relative mx-auto w-full max-w-6xl px-4 py-12 sm:px-6 sm:py-16">
          <div className="max-w-xl rounded-2xl border border-ink/10 bg-white/90 p-6 shadow-sm backdrop-blur sm:p-8">
            <span className="inline-flex items-center gap-2 rounded-full bg-brand-gold/30 px-3 py-1 text-sm font-semibold text-ink">
              <span aria-hidden="true" className="h-2 w-2 rounded-full bg-brand-red" />
              Coming soon
            </span>
            <p className="mt-4 text-xl font-semibold leading-snug sm:text-2xl">
              The map is here! MLA and MP details, search by PIN code and Kannada are being
              built. Check back soon!
            </p>

            <h2 className="mt-8 text-sm font-semibold uppercase tracking-wider text-ink/60">
              Progress · {doneCount} of {progress.length} done
            </h2>
            {/* Progress bar: the red part grows as steps are ticked off */}
            <div
              role="progressbar"
              aria-label="Build progress"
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
                <li key={step.label} className="flex items-start gap-3">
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
                    {step.label}
                    <span className="sr-only">{step.done ? " (done)" : " (in progress)"}</span>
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
