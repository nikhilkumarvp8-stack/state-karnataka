import type { Metadata } from "next";
import { notFound } from "next/navigation";
import ExploreProgress from "@/components/ExploreProgress";
import { constituencies, constituencyPath, findBySlug, placeName } from "@/lib/constituencies";
import { OG_LOCALE, localePath } from "@/lib/i18n/config";
import { format } from "@/lib/i18n/format";
import { getDictionary } from "@/lib/i18n/server";

// /explore/ron, /explore/shivajinagar, ... — one page per constituency.
// The map (in ../layout.tsx) reads the address and opens the right panel.

// Build all 224 pages ahead of time, so shared links open instantly
export function generateStaticParams() {
  return constituencies.map((c) => ({ slug: c.slug }));
}

// The browser tab title, e.g. "Ron (67) · State Karnataka"
// (the root layout adds " · State Karnataka")
export async function generateMetadata({
  params,
}: PageProps<"/[lang]/explore/[slug]">): Promise<Metadata> {
  const { slug } = await params;
  const { locale, t } = await getDictionary();
  const c = findBySlug(slug);
  if (!c) return { title: t.meta.notFound.ac }; // never repeat the unknown address
  const district = locale === "kn" ? c.district_kn : c.district;
  const values = { name: placeName(c, locale), number: c.ac_no, district, lokSabha: locale === "kn" ? c.pc_name_kn : c.pc_name };
  const description = format(t.meta.ac.description, values);
  // The title people see on a shared link, e.g. "Sira (136) · Tumakuru"
  const shareTitle = format(t.meta.ac.shareTitle, values);
  const path = localePath(locale, constituencyPath(c));
  return {
    title: format(t.meta.ac.title, values),
    description,
    alternates: {
      canonical: path,
      languages: { en: constituencyPath(c), kn: localePath("kn", constituencyPath(c)) },
    },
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

// The page checks its address *before* sending anything, so unknown links get a
// real 404 and there is no half-finished part left behind in the browser.
// "instant = false" tells Next.js that waiting for the address here is on purpose.
// (The map lives in the layout and never reloads, so moving between
// constituencies still feels quick.)
export const instant = false;

export default async function ConstituencyPage({ params }: PageProps<"/[lang]/explore/[slug]">) {
  const { slug } = await params;
  // Only the 224 known slugs are accepted; anything else shows ./not-found.tsx
  if (!findBySlug(slug)) notFound();
  return <ExploreProgress />;
}
