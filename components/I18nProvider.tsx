"use client";

import { createContext, useContext, type ReactNode } from "react";
import type { Locale } from "@/lib/i18n/config";
import type { Dictionary } from "@/lib/i18n/dictionaries/en";

// Gives every component in the browser the page's language and its word list.
// The server passes in only the current language's list, so a page never
// downloads both languages.
type I18n = { locale: Locale; t: Dictionary };
const I18nContext = createContext<I18n | null>(null);

export function I18nProvider({ locale, t, children }: I18n & { children: ReactNode }) {
  return <I18nContext.Provider value={{ locale, t }}>{children}</I18nContext.Provider>;
}

export function useI18n(): I18n {
  const value = useContext(I18nContext);
  if (!value) throw new Error("useI18n must be used inside <I18nProvider>");
  return value;
}
