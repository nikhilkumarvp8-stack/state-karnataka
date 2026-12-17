import type { Metadata } from "next";
import type { ReactNode } from "react";
import KarnatakaMap from "@/components/KarnatakaMap";

export const metadata: Metadata = {
  title: "About",
  description:
    "Why State Karnataka exists, the principles it follows, where its data comes from and who built it.",
};

const REPO_URL = "https://github.com/nikhilkumarvp8-stack/state-karnataka";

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

const ScaleIcon = () => (
  <svg {...iconProps}>
    <path d="M12 3v18M7 21h10M5 7h14M5 7l-3 7a3 3 0 0 0 6 0zM19 7l-3 7a3 3 0 0 0 6 0z" />
  </svg>
);

const BadgeCheckIcon = () => (
  <svg {...iconProps}>
    <circle cx="12" cy="12" r="9" />
    <path d="M8.5 12l2.5 2.5 4.5-5" />
  </svg>
);

const LockIcon = () => (
  <svg {...iconProps}>
    <rect x="4.5" y="10.5" width="15" height="10" rx="2" />
    <path d="M8 10.5V7a4 4 0 0 1 8 0v3.5" />
  </svg>
);

const principles: { title: string; text: string; icon: ReactNode }[] = [
  { title: "Non-partisan", text: "Every party is treated the same.", icon: <ScaleIcon /> },
  { title: "Verified data", text: "Official sources, with dates.", icon: <BadgeCheckIcon /> },
  {
    title: "Privacy first",
    text: "No tracking, no personal data collected.",
    icon: <LockIcon />,
  },
];

// A heading with the small gold bar above it, used for every section
function SectionHeading({ id, children }: { id: string; children: ReactNode }) {
  return (
    <>
      <div aria-hidden="true" className="mb-3 h-1.5 w-12 rounded-full bg-brand-gold" />
      <h2 id={id} className="text-2xl font-extrabold tracking-tight sm:text-3xl">
        {children}
      </h2>
    </>
  );
}

// A white card with the thin gold-to-red strip across the top
function Card({ children, className = "" }: { children: ReactNode; className?: string }) {
  return (
    <div
      className={`relative overflow-hidden rounded-2xl border border-ink/10 bg-white/90 p-6 shadow-sm backdrop-blur sm:p-8 ${className}`}
    >
      <div
        aria-hidden="true"
        className="absolute inset-x-0 top-0 h-1 bg-linear-to-r from-brand-gold to-brand-red"
      />
      {children}
    </div>
  );
}

const linkClass =
  "font-medium text-brand-red underline decoration-brand-red/30 underline-offset-2 hover:decoration-brand-red";

export default function AboutPage() {
  return (
    <div className="relative flex-1 overflow-hidden">
      {/* Faded Karnataka map in the background */}
      <div className="pointer-events-none absolute inset-x-0 top-0 flex h-[900px] max-h-full justify-center opacity-[0.12] lg:justify-end lg:pr-16">
        <KarnatakaMap className="h-full w-auto max-w-full" />
      </div>

      <div className="relative mx-auto w-full max-w-6xl px-4 py-16 sm:px-6 sm:py-24">
        <div aria-hidden="true" className="mb-6 h-1.5 w-16 rounded-full bg-brand-gold" />
        <h1 className="text-4xl font-extrabold tracking-tight sm:text-6xl">
          About <span className="text-brand-red">State Karnataka</span>
        </h1>

        {/* Why I built this */}
        <section aria-labelledby="why" className="mt-12 max-w-3xl">
          <SectionHeading id="why">Why I built this</SectionHeading>
          <Card className="mt-6">
            <p className="text-xl font-semibold leading-snug sm:text-2xl">
              Democracy works better when people know who represents them.
            </p>
            <p className="mt-4 text-lg leading-relaxed text-ink/75">
              This site makes it easy for anyone in Karnataka to find their constituency,
              MLA and MP in one place, in English and Kannada.
            </p>
          </Card>
        </section>

        {/* Our principles */}
        <section aria-labelledby="principles" className="mt-16">
          <SectionHeading id="principles">Our principles</SectionHeading>
          <ul className="mt-6 grid gap-6 md:grid-cols-3">
            {principles.map((principle) => (
              <li key={principle.title}>
                <Card className="h-full">
                  <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-brand-gold/25 text-brand-red">
                    {principle.icon}
                  </div>
                  <h3 className="mt-5 text-xl font-bold">{principle.title}</h3>
                  <p className="mt-2 leading-relaxed text-ink/70">{principle.text}</p>
                </Card>
              </li>
            ))}
          </ul>
        </section>

        {/* Data sources and Who built this, side by side on large screens */}
        <div className="mt-16 grid gap-12 lg:grid-cols-2 lg:gap-8">
          <section aria-labelledby="sources">
            <SectionHeading id="sources">Data sources</SectionHeading>
            <Card className="mt-6">
              <ul className="space-y-5">
                <li>
                  <h3 className="font-bold">Map data</h3>
                  <p className="mt-1 leading-relaxed text-ink/75">
                    From{" "}
                    <a href="https://www.openstreetmap.org/copyright" className={linkClass}>
                      © OpenStreetMap contributors
                    </a>
                    , licensed under the{" "}
                    <a href="https://opendatacommons.org/licenses/odbl/1-0/" className={linkClass}>
                      Open Database License (ODbL)
                    </a>
                    .
                  </p>
                </li>
                <li>
                  <h3 className="font-bold">Election results</h3>
                  <p className="mt-1 leading-relaxed text-ink/75">
                    Will come from the{" "}
                    <a href="https://www.eci.gov.in/" className={linkClass}>
                      Election Commission of India
                    </a>
                    .
                  </p>
                </li>
              </ul>
            </Card>
          </section>

          <section aria-labelledby="who">
            <SectionHeading id="who">Who built this</SectionHeading>
            <Card className="mt-6">
              <p className="text-lg leading-relaxed text-ink/80">
                Built by <span className="font-semibold text-ink">Nikhil Kumar</span>, an MSc
                Cyber Security student at the University of Surrey, using Next.js and Claude
                Code, with security designed in from the start.
              </p>
              <a
                href={REPO_URL}
                className="mt-6 inline-flex items-center gap-2 rounded-full bg-ink px-5 py-2.5 font-semibold text-white transition-colors hover:bg-brand-red focus-visible:outline-4 focus-visible:outline-offset-2 focus-visible:outline-brand-gold"
              >
                {/* GitHub mark */}
                <svg viewBox="0 0 24 24" fill="currentColor" className="h-5 w-5" aria-hidden="true">
                  <path d="M12 .5a11.5 11.5 0 0 0-3.64 22.41c.58.1.79-.25.79-.56v-2c-3.2.7-3.87-1.37-3.87-1.37-.53-1.33-1.28-1.69-1.28-1.69-1.05-.72.08-.7.08-.7 1.15.08 1.76 1.19 1.76 1.19 1.03 1.76 2.7 1.25 3.36.96.1-.75.4-1.25.73-1.54-2.55-.29-5.24-1.28-5.24-5.69 0-1.26.45-2.28 1.19-3.09-.12-.29-.52-1.46.11-3.05 0 0 .97-.31 3.17 1.18a11 11 0 0 1 5.77 0c2.2-1.49 3.17-1.18 3.17-1.18.63 1.59.23 2.76.11 3.05.74.81 1.19 1.83 1.19 3.09 0 4.42-2.7 5.39-5.26 5.68.41.36.78 1.06.78 2.14v3.17c0 .31.21.67.8.56A11.5 11.5 0 0 0 12 .5z" />
                </svg>
                View the code on GitHub
              </a>
            </Card>
          </section>
        </div>
      </div>
    </div>
  );
}
