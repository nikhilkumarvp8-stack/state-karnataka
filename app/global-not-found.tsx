import type { Metadata } from "next";
import { Geist } from "next/font/google";
import { notoSansKannada } from "@/lib/fonts";
import { LANGUAGE_STORAGE_KEY, localePath, type Locale } from "@/lib/i18n/config";
import en, { type Dictionary } from "@/lib/i18n/dictionaries/en";
import kn from "@/lib/i18n/dictionaries/kn";
import "./globals.css";

// The page for any address that doesn't exist, e.g. /hello or /kn/hello. Next.js
// serves this one ready-made page for all of them, with a real "404 Not Found"
// status, and it never repeats the address that was typed.
//
// Because it's one page for every address, it holds both languages and a tiny
// script shows the right one: Kannada for addresses under /kn, or for visitors
// who chose Kannada before (saved in their own browser only). Without
// JavaScript, both languages are shown.
// (Unknown constituencies have their own message: see explore/[slug]/not-found.tsx.)

const geistSans = Geist({ variable: "--font-geist-sans", subsets: ["latin"] });

export const metadata: Metadata = {
  title: "Page not found · ಪುಟ ಸಿಗಲಿಲ್ಲ · State Karnataka",
  robots: { index: false },
};

// "<" is written as \u003c so that no value could ever close the <script> tag early
const storageKey = JSON.stringify(LANGUAGE_STORAGE_KEY).replace(/</g, "\\u003c");
const pickLanguage = `(function(){var k=/^\\/kn(\\/|$)/.test(location.pathname);try{k=k||localStorage.getItem(${storageKey})==="kn"}catch(e){}var h=document.documentElement;h.lang=h.dataset.only=k?"kn":"en"})()`;

const languages: { locale: Locale; t: Dictionary }[] = [
  { locale: "en", t: en },
  { locale: "kn", t: kn },
];
const pages = [
  { key: "home", path: "/" },
  { key: "explore", path: "/explore" },
  { key: "insights", path: "/insights" },
  { key: "play", path: "/play" },
  { key: "about", path: "/about" },
] as const;

const focus = "focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-brand-red";

export default function GlobalNotFound() {
  return (
    <html lang="en" suppressHydrationWarning className={`${geistSans.variable} ${notoSansKannada.variable} h-full antialiased`}>
      <head>
        <script dangerouslySetInnerHTML={{ __html: pickLanguage }} />
      </head>
      <body className="flex min-h-full flex-col">
        {languages.map(({ locale, t }) => (
          <div key={locale} lang={locale} data-lang={locale} className="flex flex-1 flex-col">
            <header className="border-b border-ink/10 bg-cream">
              <div className="mx-auto flex max-w-6xl flex-wrap items-center justify-between gap-2 px-4 py-3 sm:px-6 sm:py-4">
                <a href={localePath(locale, "/")} className={`flex items-center gap-1.5 rounded-md font-bold tracking-tight sm:text-lg ${focus}`}>
                  <span aria-hidden="true" className="flex h-6 w-6 flex-col overflow-hidden rounded-md">
                    <span className="flex-1 bg-brand-gold" />
                    <span className="flex-1 bg-brand-red" />
                  </span>
                  State Karnataka
                </a>
                <nav aria-label={t.nav.label} className="w-full sm:w-auto">
                  <ul className="-mx-2 flex flex-wrap sm:gap-2">
                    {pages.map((page) => (
                      <li key={page.key}>
                        <a
                          href={localePath(locale, page.path)}
                          className={`inline-block rounded-full px-2 py-1.5 text-sm font-medium text-ink/70 transition-colors hover:bg-brand-gold/30 hover:text-ink sm:px-4 sm:text-base ${focus}`}
                        >
                          {t.nav[page.key]}
                        </a>
                      </li>
                    ))}
                  </ul>
                </nav>
              </div>
            </header>
            <main className="relative flex flex-1 items-center overflow-hidden">
              <div className="pointer-events-none absolute inset-0 flex items-center justify-center opacity-[0.12] lg:justify-end lg:pr-24">
                {/* eslint-disable-next-line @next/next/no-img-element -- decoration only */}
                <img src="/images/karnataka-districts.svg" alt="" width={1000} height={1568} className="h-[88%] w-auto max-w-full" />
              </div>
              <div className="relative mx-auto w-full max-w-6xl px-4 py-16 sm:px-6">
                <div aria-hidden="true" className="mb-4 h-1.5 w-16 rounded-full bg-brand-gold" />
                <p className="text-lg font-bold text-brand-red">404</p>
                <h1 className="mt-1 text-4xl font-extrabold tracking-tight sm:text-6xl">{t.notFound.pageHeading}</h1>
                <p className="mt-4 max-w-xl text-lg leading-relaxed text-ink/75">{t.notFound.pageText}</p>
                <div className="mt-8 flex flex-wrap gap-3">
                  <a
                    href={localePath(locale, "/")}
                    className="inline-flex items-center rounded-full bg-brand-red px-6 py-3 text-lg font-semibold text-white transition-colors hover:bg-brand-red-dark focus-visible:outline-4 focus-visible:outline-offset-2 focus-visible:outline-brand-gold"
                  >
                    {t.notFound.pageHome}
                  </a>
                  <a
                    href={localePath(locale, "/explore")}
                    className="inline-flex items-center gap-2 rounded-full border-2 border-ink/20 bg-white/80 px-6 py-3 text-lg font-semibold transition-colors hover:bg-brand-gold/30 focus-visible:outline-4 focus-visible:outline-offset-2 focus-visible:outline-brand-gold"
                  >
                    {t.notFound.pageExplore} <span aria-hidden="true">→</span>
                  </a>
                </div>
              </div>
            </main>
          </div>
        ))}
      </body>
    </html>
  );
}
