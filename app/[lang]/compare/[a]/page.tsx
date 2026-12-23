import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { constituencies, findBySlug, placeName } from "@/lib/constituencies";
import { comparePath } from "@/lib/compare";
import { localePath } from "@/lib/i18n/config";
import { format } from "@/lib/i18n/format";
import { getDictionary } from "@/lib/i18n/server";

// /compare/sira — the first constituency is chosen, waiting for the second.
// (This is where the "Compare" button in the map's details panel leads.)
export function generateStaticParams() {
  return constituencies.map((c) => ({ a: c.slug }));
}

export async function generateMetadata({ params }: PageProps<"/[lang]/compare/[a]">): Promise<Metadata> {
  const { a } = await params;
  const { locale, t } = await getDictionary();
  const c = findBySlug(a);
  if (!c) return { title: t.compare.notFoundHeading }; // never repeat the unknown address
  return {
    title: t.compare.metaTitle,
    description: t.compare.metaDescription,
    // One constituency on its own isn't a comparison worth listing in search engines
    robots: { index: false },
    alternates: { canonical: localePath(locale, comparePath(c)) },
  };
}

// Waiting for the address here is on purpose: unknown links get ./../not-found.tsx
export const instant = false;

export default async function CompareOnePage({ params }: PageProps<"/[lang]/compare/[a]">) {
  const { a } = await params;
  const c = findBySlug(a);
  if (!c) notFound();
  const { locale, t } = await getDictionary();
  return <p className="text-ink/75">{format(t.compare.pickOneMore, { name: placeName(c, locale) })}</p>;
}
