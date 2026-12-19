import { Suspense } from "react";
import ConstituencyMap from "@/components/ConstituencyMap";

// Shared by /explore and every /explore/[slug] page. Because the map lives in this
// layout, it stays on screen when you move between constituencies: only the
// address and the details change, and the map is never reloaded.
//
// The parts are placed with CSS "order" so that a page's own content can go in
// the right spot: the "not found" message above the map (order-2), and the
// "Coming soon" section below it (order-5).
export default function ExploreLayout({ children }: LayoutProps<"/explore">) {
  return (
    <div className="flex flex-1 flex-col">
      {/* 1. A short heading, so the map is visible straight away, even on small phones */}
      <section className="order-1 mx-auto w-full max-w-6xl px-4 pb-4 pt-6 sm:px-6 sm:pb-6 sm:pt-12">
        <div aria-hidden="true" className="mb-3 h-1.5 w-16 rounded-full bg-brand-gold sm:mb-4" />
        <h1 className="text-3xl font-extrabold tracking-tight sm:text-5xl">Explore</h1>
        <p className="mt-1 text-base font-semibold sm:mt-2 sm:text-xl">
          Karnataka&apos;s 224 assembly and 28 Lok Sabha constituencies
        </p>
      </section>

      {/* 2. The interactive map: full width, most of the screen height */}
      <div className="order-3">
        <Suspense fallback={<div className="h-[75vh] min-h-[420px] w-full bg-[#f2efe9]" />}>
          <ConstituencyMap />
        </Suspense>
      </div>
      <p className="order-4 mx-auto w-full max-w-6xl px-4 py-3 text-sm leading-relaxed text-ink/70 sm:px-6">
        Press <span className="font-semibold">Open the interactive map</span>, then click or tap a
        constituency, or search for it above the map, to see its details. Using a
        keyboard? Tab to the search, use the arrow keys and Enter to open a constituency, and
        Escape to close it. Use the <span className="font-semibold">Assembly | Lok Sabha</span> switch
        to change maps (arrow keys move between the two). Share any constituency&apos;s link from the
        address bar.
        Zoom in to see all the names, and press <span className="font-semibold">Reset view</span>{" "}
        to see the whole state again. Boundaries are simplified and for illustration only.
      </p>

      {/* 3. The page's own content: "Coming soon" (or "not found") */}
      {children}
    </div>
  );
}
