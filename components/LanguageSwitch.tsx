"use client";

import { usePathname } from "next/navigation";
import { useI18n } from "./I18nProvider";
import { LANGUAGE_STORAGE_KEY, LOCALES, localePath, splitLocale, type Locale } from "@/lib/i18n/config";

// "English | ಕನ್ನಡ" in the header. Each is a normal link to the same page in that
// language, so it works with a keyboard, and even before the page's JavaScript
// has loaded. Choosing one is remembered in this browser only (localStorage):
// nothing is sent to the server, and there are no cookies.
export default function LanguageSwitch() {
  const { locale, t } = useI18n();
  const { path } = splitLocale(usePathname());

  function remember(choice: Locale) {
    try {
      localStorage.setItem(LANGUAGE_STORAGE_KEY, choice);
    } catch {
      // Storage can be switched off; the switch still works for this page.
    }
  }

  return (
    <nav aria-label={t.lang.label}>
      <ul className="flex items-center rounded-full border border-ink/15 bg-white p-0.5 text-sm">
        {LOCALES.map((option, i) => {
          const current = option === locale;
          return (
            <li key={option} className="flex items-center">
              {i > 0 && (
                <span aria-hidden="true" className="px-0.5 text-ink/30">
                  |
                </span>
              )}
              <a
                href={localePath(option, path)}
                // On English pages, "ಕನ್ನಡ" uses the device's own Kannada font, so
                // English pages don't download the Kannada web font for one word
                style={option === "kn" && locale !== "kn" ? { fontFamily: "system-ui, sans-serif" } : undefined}
                hrefLang={option}
                lang={option}
                aria-current={current ? "true" : undefined}
                title={t.lang.switchTo[option]}
                onClick={() => remember(option)}
                className={`rounded-full px-2.5 py-1 font-semibold transition-colors focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-brand-red ${
                  current ? "bg-ink text-white" : "text-ink/75 hover:bg-brand-gold/30 hover:text-ink"
                }`}
              >
                {t.lang[option]}
              </a>
            </li>
          );
        })}
      </ul>
    </nav>
  );
}
