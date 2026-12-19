import Link from "next/link";
import WhyThisExists from "@/components/WhyThisExists";
import { notoKannada } from "@/lib/fonts";

export default function Home() {
  return (
    <>
      <section className="relative flex items-center overflow-hidden lg:min-h-[min(680px,calc(100svh-4rem))]">
        {/* The map. Phones and tablets: faded behind the text.
            Desktop (lg and up): full colour on the right half. On desktop the hero is
            never taller than the screen below the header (100svh - 4rem), and the map
            takes 86% of it, so the whole of Karnataka, Chamarajanagar included, is
            visible with space above and below. */}
        <div className="pointer-events-none absolute inset-0 flex items-center justify-center opacity-[0.15] lg:left-1/2 lg:justify-end lg:pr-6 lg:opacity-100">
          <div
            aria-hidden="true"
            className="absolute right-0 top-1/2 hidden h-[28rem] w-[28rem] -translate-y-1/2 bg-[radial-gradient(closest-side,rgb(255_205_0/0.28),transparent)] lg:block"
          />
          {/* An image file (made by `npm run map:build`) instead of drawing the map in
              the page: the browser downloads it once, caches it, and draws it without
              holding up the page. The Kannada names use Noto Sans Kannada, packed
              inside the image. */}
          {/* eslint-disable-next-line @next/next/no-img-element -- an SVG needs no image optimisation */}
          <img
            src="/images/karnataka-map-labelled.svg"
            alt="Map of Karnataka's 31 districts, with most of their names in Kannada"
            width={1000}
            height={1568}
            fetchPriority="high"
            decoding="async"
            className="relative h-[92%] w-auto max-w-full lg:h-[86%]"
          />
        </div>

        <div className="relative mx-auto w-full max-w-6xl px-4 py-16 sm:px-6 sm:py-24 lg:py-16">
          <div className="lg:max-w-[52%]">
            <div aria-hidden="true" className="mb-6 h-1.5 w-16 rounded-full bg-brand-gold" />
            <h1 className="text-5xl font-extrabold tracking-tight sm:text-7xl">
              Namma <span className="text-brand-red">Karnataka</span>
            </h1>

            {/* What the site is for, in one sentence */}
            <p className="mt-6 text-2xl font-semibold leading-snug tracking-tight sm:text-3xl">
              Democracy works better when you know who represents you.
            </p>

            {/* The same idea in Kannada: "Our constituency, our representative" */}
            <p
              lang="kn"
              className={`${notoKannada.className} mt-3 text-lg font-semibold text-brand-red sm:text-xl`}
            >
              ನಮ್ಮ ಕ್ಷೇತ್ರ, ನಮ್ಮ ಪ್ರತಿನಿಧಿ
            </p>

            <p className="mt-6 max-w-xl text-lg text-ink/75">
              Find your MLA and MP — every Karnataka constituency, mapped.
            </p>

            {/* inline-flex = only as wide as its text, on every screen size */}
            <Link
              href="/explore"
              className="mt-8 inline-flex items-center gap-2 rounded-full bg-brand-red px-7 py-3.5 text-lg font-semibold text-white shadow-lg shadow-brand-red/25 transition-colors hover:bg-brand-red-dark focus-visible:outline-4 focus-visible:outline-offset-2 focus-visible:outline-brand-gold"
            >
              Explore the map
              <span aria-hidden="true">→</span>
            </Link>
          </div>
        </div>
      </section>

      <WhyThisExists />
    </>
  );
}
