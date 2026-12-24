import { Suspense } from "react";
import ConstituencyMap from "@/components/ConstituencyMap";
import { MapSkeleton } from "@/components/Skeleton";
import Link from "next/link";
import { localePath } from "@/lib/i18n/config";
import { rich } from "@/lib/i18n/format";
import { getDictionary } from "@/lib/i18n/server";

// Shared by /explore and every /explore/[slug] page. Because the map lives in this
// layout, it stays on screen when you move between constituencies: only the
// address and the details change, and the map is never reloaded.
//
// The parts are placed with CSS "order" so that a page's own content can go in
// the right spot: the "not found" message above the map (order-2), and the
// "Coming soon" section below it (order-5).
export default async function ExploreLayout({ children }: LayoutProps<"/[lang]/explore">) {
  const { locale, t } = await getDictionary();
  return (
    <div className="flex flex-1 flex-col">
      {/* 1. A short heading, so the map is visible straight away, even on small phones */}
      <section className="order-1 mx-auto w-full max-w-6xl px-4 pb-4 pt-6 sm:px-6 sm:pb-6 sm:pt-12">
        <div aria-hidden="true" className="mb-3 h-1.5 w-16 rounded-full bg-brand-gold sm:mb-4" />
        <h1 className="text-3xl font-extrabold tracking-tight sm:text-5xl">{t.explore.heading}</h1>
        <p className="mt-1 text-base font-semibold sm:mt-2 sm:text-xl">
          {t.explore.subheading}
        </p>
      </section>

      {/* 2. The interactive map: full width, most of the screen height */}
      <div className="order-3">
        <Suspense fallback={<MapSkeleton label={t.map.loading} />}>
          <ConstituencyMap />
        </Suspense>
      </div>
      <p className="order-4 mx-auto w-full max-w-6xl px-4 py-3 text-sm leading-relaxed text-ink/70 sm:px-6">
        {rich(t.explore.help)}
      </p>
      <p className="order-4 mx-auto w-full max-w-6xl px-4 pb-3 text-sm sm:px-6">
        <Link
          href={localePath(locale, "/compare")}
          className="font-semibold text-brand-red underline decoration-brand-red/30 underline-offset-2 hover:decoration-brand-red focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-brand-red"
        >
          {t.compare.exploreLink} <span aria-hidden="true">→</span>
        </Link>
      </p>

      {/* 3. The page's own content: "Coming soon" (or "not found") */}
      {children}
    </div>
  );
}
