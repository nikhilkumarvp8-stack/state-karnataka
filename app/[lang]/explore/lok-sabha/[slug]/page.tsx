import { placeName } from "@/lib/constituencies";
import type { Metadata } from "next";
import { notFound } from "next/navigation";
import ExploreProgress from "@/components/ExploreProgress";
import { findLokSabhaBySlug, lokSabhaPath, lokSabhaSeats } from "@/lib/loksabha";
import { OG_LOCALE, localePath } from "@/lib/i18n/config";
import { format } from "@/lib/i18n/format";
import { getDictionary } from "@/lib/i18n/server";

// /explore/lok-sabha/mysore, /explore/lok-sabha/bangalore-central, ... — one page
// per Lok Sabha constituency. The map (in ../../layout.tsx) reads the address and
// opens the right panel.

// Build all 28 pages ahead of time, so shared links open instantly
export function generateStaticParams() {
  return lokSabhaSeats.map((s) => ({ slug: s.slug }));
}

// The browser tab title, e.g. "Mysore Lok Sabha (21) · State Karnataka"
export async function generateMetadata({
  params,
}: PageProps<"/[lang]/explore/lok-sabha/[slug]">): Promise<Metadata> {
  const { slug } = await params;
  const { locale, t } = await getDictionary();
  const s = findLokSabhaBySlug(slug);
  if (!s) return { title: t.meta.notFound.pc }; // never repeat the unknown address
  const values = { name: placeName(s, locale), number: s.pc_no, count: s.ac_nos.length };
  const description = format(t.meta.pc.description, values);
  const title = format(t.meta.pc.title, values);
  const shareTitle = `${title}${s.reserved ? ` · ${s.reserved}` : ""}`;
  const path = localePath(locale, lokSabhaPath(s));
  return {
    title,
    description,
    alternates: { canonical: path, languages: { en: lokSabhaPath(s), kn: localePath("kn", lokSabhaPath(s)) } },
    // The picture comes from ./opengraph-image.tsx
    openGraph: {
      title: shareTitle,
      description,
      url: path,
      siteName: "State Karnataka",
      type: "website",
      locale: OG_LOCALE[locale],
    },
    twitter: { card: "summary_large_image", title: shareTitle, description },
  };
}

// As with the assembly pages: the address is checked before anything is sent,
// so unknown links get a real 404 (see ../../[slug]/page.tsx for why).
export const instant = false;

export default async function LokSabhaSeatPage({ params }: PageProps<"/[lang]/explore/lok-sabha/[slug]">) {
  const { slug } = await params;
  // Only the 28 known slugs are accepted; anything else shows ./not-found.tsx
  if (!findLokSabhaBySlug(slug)) notFound();
  return <ExploreProgress />;
}
