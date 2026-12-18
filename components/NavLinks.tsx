"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";

const links = [
  { href: "/", label: "Home" },
  { href: "/explore", label: "Explore" },
  { href: "/about", label: "About" },
];

export default function NavLinks() {
  // Which page are we on? Used to highlight the matching link.
  const pathname = usePathname();

  return (
    <nav aria-label="Main" className="ml-auto">
      <ul className="flex items-center gap-0.5 sm:gap-2">
        {links.map((link) => {
          // "Explore" stays highlighted on /explore/ron too
          const isActive =
            link.href === "/"
              ? pathname === "/"
              : pathname === link.href || pathname.startsWith(`${link.href}/`);
          return (
            <li key={link.href}>
              <Link
                href={link.href}
                aria-current={isActive ? "page" : undefined}
                className={`rounded-full px-2 py-1.5 text-sm font-medium transition-colors focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-brand-red sm:px-4 sm:text-base ${
                  isActive
                    ? "bg-brand-red text-white"
                    : "text-ink/70 hover:bg-brand-gold/30 hover:text-ink"
                }`}
              >
                {link.label}
              </Link>
            </li>
          );
        })}
      </ul>
    </nav>
  );
}
