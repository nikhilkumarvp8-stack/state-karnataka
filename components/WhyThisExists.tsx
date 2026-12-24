import Link from "next/link";
import type { ReactNode } from "react";
import { constituencies } from "@/lib/constituencies";
import { lokSabhaSeats } from "@/lib/loksabha";
import { localePath } from "@/lib/i18n/config";
import { getDictionary } from "@/lib/i18n/server";

// Simple line icons, drawn with the current text colour
const iconProps = {
  viewBox: "0 0 24 24",
  fill: "none",
  stroke: "currentColor",
  strokeWidth: 2,
  strokeLinecap: "round" as const,
  strokeLinejoin: "round" as const,
  className: "h-6 w-6",
  "aria-hidden": true,
};

const MapPinIcon = () => (
  <svg {...iconProps}>
    <path d="M12 21s-7-6.2-7-11.5a7 7 0 0 1 14 0C19 14.8 12 21 12 21z" />
    <circle cx="12" cy="9.5" r="2.5" />
  </svg>
);

const PeopleIcon = () => (
  <svg {...iconProps}>
    <circle cx="9" cy="8" r="3.5" />
    <path d="M2.5 20a6.5 6.5 0 0 1 13 0" />
    <circle cx="17" cy="9" r="2.5" />
    <path d="M16 14.2a5 5 0 0 1 6 4.8" />
  </svg>
);

const ShieldCheckIcon = () => (
  <svg {...iconProps}>
    <path d="M12 3l8 3v6c0 4.5-3.4 8.2-8 9-4.6-.8-8-4.5-8-9V6z" />
    <path d="M8.5 12l2.5 2.5 4.5-5" />
  </svg>
);

export default async function WhyThisExists() {
  const { locale, t } = await getDictionary();
  const reasons: { title: string; text: string; icon: ReactNode }[] = [
    { title: t.why.areaTitle, text: t.why.areaText, icon: <MapPinIcon /> },
    { title: t.why.repsTitle, text: t.why.repsText, icon: <PeopleIcon /> },
    { title: t.why.factsTitle, text: t.why.factsText, icon: <ShieldCheckIcon /> },
  ];
  // Counted from the data files, never typed in
  const stats: { value: string; label: string }[] = [
    { value: String(constituencies.length), label: t.why.statAssembly },
    { value: String(lokSabhaSeats.length), label: t.why.statLokSabha },
    { value: String(new Set(constituencies.map((c) => c.district)).size), label: t.why.statDistricts },
    { value: "ECI", label: t.why.statSource },
  ];
  return (
    <section
      aria-labelledby="why-this-exists"
      className="relative border-t border-ink/10 bg-white/60"
    >
      <div className="mx-auto w-full max-w-6xl px-4 py-16 sm:px-6 sm:py-20">
        <div aria-hidden="true" className="mb-4 h-1.5 w-12 rounded-full bg-brand-gold" />
        <h2
          id="why-this-exists"
          className="text-3xl font-extrabold tracking-tight sm:text-4xl"
        >
          {t.why.heading}
        </h2>

        {/* One column on phones, three side by side from medium screens up */}
        <ul className="mt-10 grid gap-6 md:grid-cols-3">
          {reasons.map((reason) => (
            <li
              key={reason.title}
              className="relative overflow-hidden rounded-2xl border border-ink/10 bg-white p-6 shadow-sm"
            >
              {/* Thin gold-to-red strip across the top of each card */}
              <div
                aria-hidden="true"
                className="absolute inset-x-0 top-0 h-1 bg-linear-to-r from-brand-gold to-brand-red"
              />
              <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-brand-gold/25 text-brand-red">
                {reason.icon}
              </div>
              <h3 className="mt-5 text-xl font-bold">{reason.title}</h3>
              <p className="mt-2 leading-relaxed text-ink/70">{reason.text}</p>
            </li>
          ))}
        </ul>

        {/* The site in numbers: two by two on phones, one row on wider screens.
            Each label comes first in the code ("districts: 31" for screen readers)
            and is drawn below its number. */}
        <dl
          aria-label={t.why.statsLabel}
          className="mt-10 grid grid-cols-2 gap-x-6 gap-y-8 border-y border-ink/10 py-8 md:grid-cols-4"
        >
          {stats.map((stat) => (
            <div key={stat.label} className="flex flex-col-reverse justify-end">
              <dt className="mt-1 text-sm leading-snug text-ink/70">{stat.label}</dt>
              <dd className="text-4xl font-extrabold tabular-nums tracking-tight text-brand-red sm:text-5xl">{stat.value}</dd>
            </div>
          ))}
        </dl>

        {/* Today's game */}
        <div className="mt-10 flex flex-col items-start gap-5 rounded-2xl bg-ink p-6 text-white sm:p-8 md:flex-row md:items-center md:justify-between">
          <div>
            <h3 className="text-2xl font-extrabold tracking-tight">
              <span aria-hidden="true" className="mr-2 text-brand-gold">▲▼</span>
              {t.game.heading}
            </h3>
            <p className="mt-2 max-w-xl leading-relaxed text-white/80">{t.why.gameText}</p>
          </div>
          <Link
            href={localePath(locale, "/play")}
            className="inline-flex shrink-0 items-center gap-2 rounded-full bg-brand-gold px-5 py-3 text-[15px] font-semibold sm:px-6 sm:text-base text-ink transition-colors hover:bg-white focus-visible:outline-4 focus-visible:outline-offset-2 focus-visible:outline-white"
          >
            {t.game.homeCta} <span aria-hidden="true">→</span>
          </Link>
        </div>
      </div>
    </section>
  );
}
