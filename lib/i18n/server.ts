// Reading the current language and its word list on the server.
import { lang } from "next/root-params";
import { notFound } from "next/navigation";
import { hasLocale, type Locale } from "./config";
import en, { type Dictionary } from "./dictionaries/en";
import kn from "./dictionaries/kn";

const dictionaries: Record<Locale, Dictionary> = { en, kn };

export function getDictionaryFor(locale: Locale): Dictionary {
  return dictionaries[locale];
}

// The language of the page being made, from the [lang] part of the address
// (next.config.ts sends addresses without "/kn" to "en"). Anything else is 404.
export async function getLocale(): Promise<Locale> {
  const value = await lang();
  if (!value || !hasLocale(value)) notFound();
  return value;
}

export async function getDictionary(): Promise<{ locale: Locale; t: Dictionary }> {
  const locale = await getLocale();
  return { locale, t: dictionaries[locale] };
}
