import Link from "next/link";
import WhyThisExists from "@/components/WhyThisExists";
import { localePath } from "@/lib/i18n/config";
import { getDictionary } from "@/lib/i18n/server";

export default async function Home() {
  const { locale, t } = await getDictionary();
  return (
    <>
      <section className="relative flex items-center overflow-hidden lg:min-h-[min(760px,calc(100svh-4.25rem))]">
        {/* The map. Phones and tablets: faded behind the text.
            Desktop (lg and up): full colour on the right half. There, the map's box is
            never taller than the screen below the header (100svh - 4.25rem), even when
            the text makes this section taller than a short window, and the map takes
            88% of the box. So the whole of Karnataka, Chamarajanagar included, is
            visible with space above and below. */}
        <div className="pointer-events-none absolute inset-0 flex items-center justify-center opacity-[0.15] lg:bottom-auto lg:left-1/2 lg:h-[min(100%,calc(100svh-4.25rem))] lg:justify-end lg:pr-[max(1.5rem,calc((100vw-72rem)/2))] lg:opacity-100">
          <div
            aria-hidden="true"
            className="absolute right-0 top-1/2 hidden h-[28rem] w-[28rem] -translate-y-1/2 bg-[radial-gradient(closest-side,rgb(255_205_0/0.28),transparent)] lg:block"
          />
          {/* An image file (made by `npm run map:build`) instead of drawing the map in
              the page: the browser downloads it once, caches it, and draws it without
              holding up the page. The Kannada names use Noto Sans Kannada, packed
              inside the image. Phones and tablets get the picture without names:
              behind the text they'd only be clutter. */}
          <picture className="contents">
            <source media="(max-width: 1023px)" srcSet="/images/karnataka-districts.svg" />
            <img
              src="/images/karnataka-map-labelled.svg"
              alt={t.home.mapAlt}
              width={1000}
              height={1568}
              fetchPriority="high"
              decoding="async"
              className="relative h-[92%] w-auto max-w-full lg:h-[88%]"
            />
          </picture>
        </div>

        <div className="relative mx-auto w-full max-w-6xl px-4 py-16 sm:px-6 sm:py-24 lg:py-16">
          <div className="lg:max-w-[52%]">
            <div aria-hidden="true" className="mb-6 h-1.5 w-16 rounded-full bg-brand-gold" />
            <h1 className="text-5xl font-extrabold tracking-tight sm:text-7xl">
              {t.home.headingFirst} <span className="text-brand-red">{t.home.headingSecond}</span>
            </h1>

            {/* What the site is for, in one sentence */}
            <p className="mt-6 text-2xl font-semibold leading-snug tracking-tight sm:text-3xl">
              {t.meta.tagline}
            </p>

            {/* The same idea in Kannada: "Our constituency, our representative" */}
            <p
              lang="kn"
              className="mt-3 text-lg font-semibold text-brand-red sm:text-xl"
            >
              ನಮ್ಮ ಕ್ಷೇತ್ರ, ನಮ್ಮ ಪ್ರತಿನಿಧಿ
            </p>

            <p className="mt-6 max-w-xl text-lg text-ink/75">
              {t.meta.siteDescription}
            </p>

            {/* inline-flex = only as wide as its text, on every screen size */}
            <Link
              href={localePath(locale, "/explore")}
              className="mt-8 inline-flex items-center gap-2 rounded-full bg-brand-red px-7 py-3.5 text-lg font-semibold text-white shadow-lg shadow-brand-red/25 transition-colors hover:bg-brand-red-dark focus-visible:outline-4 focus-visible:outline-offset-2 focus-visible:outline-brand-gold"
            >
              {t.home.cta}
              <span aria-hidden="true">→</span>
            </Link>
            {/* The daily game: a quieter second button */}
            <Link
              href={localePath(locale, "/play")}
              className="ml-0 mt-4 inline-flex items-center gap-2 rounded-full border-2 border-ink/20 bg-white/80 px-5 py-3 font-semibold sm:px-6 sm:text-lg transition-colors hover:bg-brand-gold/30 focus-visible:outline-4 focus-visible:outline-offset-2 focus-visible:outline-brand-gold sm:ml-3"
            >
              <span aria-hidden="true">▲▼</span> {t.game.homeCta}
            </Link>
          </div>
        </div>
      </section>

      <WhyThisExists />
    </>
  );
}
