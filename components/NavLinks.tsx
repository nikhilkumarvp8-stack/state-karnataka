"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useI18n } from "./I18nProvider";
import { localePath, splitLocale } from "@/lib/i18n/config";

const links = [
  { href: "/", key: "home" },
  { href: "/explore", key: "explore" },
  { href: "/insights", key: "insights" },
  { href: "/play", key: "play" },
  { href: "/about", key: "about" },
] as const;

export default function NavLinks() {
  // Which page are we on? Used to highlight the matching link.
  // (without the "/kn" in front, so the same check works in both languages)
  const { locale, t } = useI18n();
  const pathname = splitLocale(usePathname()).path;

  return (
    <nav aria-label={t.nav.label}>
      <ul className="flex flex-wrap items-center gap-0.5 sm:gap-2">
        {links.map((link) => {
          // "Explore" stays highlighted on /explore/ron too
          const isActive =
            link.href === "/"
              ? pathname === "/"
              : pathname === link.href || pathname.startsWith(`${link.href}/`);
          return (
            <li key={link.href}>
              <Link
                href={localePath(locale, link.href)}
                aria-current={isActive ? "page" : undefined}
                className={`rounded-full px-2 py-1.5 text-sm font-medium max-[389px]:px-1.5 max-[389px]:text-[13px] transition-colors focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-brand-red sm:px-4 sm:text-base ${
                  isActive
                    ? "bg-brand-red text-white"
                    : "text-ink/70 hover:bg-brand-gold/30 hover:text-ink"
                }`}
              >
                {t.nav[link.key]}
              </Link>
            </li>
          );
        })}
      </ul>
    </nav>
  );
}
