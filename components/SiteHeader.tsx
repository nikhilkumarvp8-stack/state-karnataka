import Link from "next/link";
import NavLinks from "./NavLinks";
import LanguageSwitch from "./LanguageSwitch";
import { localePath } from "@/lib/i18n/config";
import { getLocale } from "@/lib/i18n/server";

export default async function SiteHeader() {
  const locale = await getLocale();
  // Sticky: stays at the top while the page scrolls. Fully opaque, so text
  // scrolling underneath never shows through, and above the map's panel (z-10)
  // and the search list (z-20), so they slide under it, not over it.
  return (
    // The name keeps the header still while pages fade (see globals.css)
    <header style={{ viewTransitionName: "site-header" }} className="sticky top-0 z-40 border-b border-ink/10 bg-cream">
      <div className="mx-auto flex max-w-6xl flex-wrap items-center justify-between gap-x-2 gap-y-2 px-4 py-3 sm:px-6 sm:py-4">
        <Link
          href={localePath(locale, "/")}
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
        {/* Phones: logo and language switch on the first line, the menu on its own
            line below. Wider screens: everything on one line. */}
        <div className="order-3 w-full sm:order-none sm:ml-auto sm:w-auto">
          <NavLinks />
        </div>
        <div className="ml-auto sm:ml-0">
          <LanguageSwitch />
        </div>
      </div>
    </header>
  );
}
