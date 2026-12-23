// The site's languages, and how they appear in web addresses.
//
//   English: no prefix, so existing links keep working   /explore/ron
//   Kannada: "/kn" in front                                /kn/explore/ron
//
// next.config.ts quietly sends addresses without "/kn" to the English pages
// (app/[lang] with lang = "en"), so visitors never see "/en".

export const LOCALES = ["en", "kn"] as const;
export type Locale = (typeof LOCALES)[number];
export const DEFAULT_LOCALE: Locale = "en";

export const hasLocale = (value: string): value is Locale => (LOCALES as readonly string[]).includes(value);

// Where the visitor's choice is kept: in their own browser only (localStorage),
// never sent to the server, no cookies.
export const LANGUAGE_STORAGE_KEY = "state-karnataka-language";

// "/explore/ron" -> "/kn/explore/ron" for Kannada, unchanged for English
export function localePath(locale: Locale, path: string): string {
  if (locale === DEFAULT_LOCALE) return path;
  return path === "/" ? `/${locale}` : `/${locale}${path}`;
}

// "/kn/explore/ron" -> { locale: "kn", path: "/explore/ron" }
export function splitLocale(pathname: string): { locale: Locale; path: string } {
  // English pages are built internally as /en/... (visitors never see that), so
  // "/en" is recognised too; otherwise the menu wouldn't know the current page
  // until the page's scripts had loaded.
  const match = pathname.match(/^\/(kn|en)(?=\/|$)/);
  if (!match) return { locale: DEFAULT_LOCALE, path: pathname || "/" };
  const rest = pathname.slice(match[0].length);
  return { locale: match[1] as Locale, path: rest || "/" };
}

// HTML language codes, so screen readers use the right voice
export const HTML_LANG: Record<Locale, string> = { en: "en", kn: "kn" };
// Open Graph locale codes for link previews
export const OG_LOCALE: Record<Locale, string> = { en: "en_IN", kn: "kn_IN" };
