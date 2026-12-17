import Link from "next/link";
import NavLinks from "./NavLinks";

export default function SiteHeader() {
  return (
    <header className="sticky top-0 z-10 border-b border-ink/10 bg-cream/90 backdrop-blur">
      <div className="mx-auto flex max-w-6xl flex-wrap items-center justify-between gap-x-2 gap-y-2 px-4 py-3 sm:px-6 sm:py-4">
        <Link
          href="/"
          className="flex shrink-0 items-center gap-1.5 rounded-md text-base font-bold tracking-tight focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-brand-red sm:text-lg"
        >
          {/* Small gold-over-red badge, like the Karnataka flag colours */}
          <span
            aria-hidden="true"
            className="flex h-6 w-6 flex-col overflow-hidden rounded-md"
          >
            <span className="flex-1 bg-brand-gold" />
            <span className="flex-1 bg-brand-red" />
          </span>
          State Karnataka
        </Link>
        <NavLinks />
      </div>
    </header>
  );
}
