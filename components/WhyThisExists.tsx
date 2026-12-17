import type { ReactNode } from "react";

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

const reasons: { title: string; text: string; icon: ReactNode }[] = [
  {
    title: "Find your area",
    text: "All 224 assembly constituencies and 28 Lok Sabha seats on one interactive map.",
    icon: <MapPinIcon />,
  },
  {
    title: "Know your representatives",
    text: "See your MLA and MP, their party, and how close the election was.",
    icon: <PeopleIcon />,
  },
  {
    title: "Trust the facts",
    text: "Official Election Commission data, with the source and date on every result. No opinions, no party bias.",
    icon: <ShieldCheckIcon />,
  },
];

export default function WhyThisExists() {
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
          Why this exists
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
      </div>
    </section>
  );
}
