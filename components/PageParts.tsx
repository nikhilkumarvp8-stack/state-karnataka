// Pieces shared by the longer reading pages (About, Security & Data).
import type { ReactNode } from "react";

export const linkClass =
  "font-medium text-brand-red underline decoration-brand-red/30 underline-offset-2 hover:decoration-brand-red";

// A heading with the small gold bar above it, used for every section
export function SectionHeading({ id, children }: { id: string; children: ReactNode }) {
  return (
    <>
      <div aria-hidden="true" className="mb-3 h-1.5 w-12 rounded-full bg-brand-gold" />
      <h2 id={id} className="scroll-mt-28 text-2xl font-extrabold tracking-tight sm:text-3xl">
        {children}
      </h2>
    </>
  );
}

// A white card with the thin gold-to-red strip across the top
export function Card({ children, className = "" }: { children: ReactNode; className?: string }) {
  return (
    <div
      className={`relative overflow-hidden rounded-2xl border border-ink/10 bg-white p-6 shadow-sm sm:p-8 ${className}`}
    >
      <div
        aria-hidden="true"
        className="absolute inset-x-0 top-0 h-1 bg-linear-to-r from-brand-gold to-brand-red"
      />
      {children}
    </div>
  );
}

// "On this page": links to each section
export function PageContents({ label, sections }: { label: string; sections: { id: string; title: string }[] }) {
  return (
    <nav aria-labelledby="page-contents" className="mt-8">
      <h2 id="page-contents" className="text-sm font-semibold text-ink/70">
        {label}
      </h2>
      <ul className="mt-2 flex flex-wrap gap-2 text-sm">
        {sections.map((section) => (
          <li key={section.id}>
            <a
              href={`#${section.id}`}
              className="inline-block rounded-full border border-ink/15 bg-white px-3 py-1.5 font-medium transition-colors hover:bg-brand-gold/30 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-brand-red"
            >
              {section.title}
            </a>
          </li>
        ))}
      </ul>
    </nav>
  );
}
