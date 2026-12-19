import type { Metadata } from "next";
import { notFound } from "next/navigation";
import ExploreProgress from "@/components/ExploreProgress";
import { findLokSabhaBySlug, lokSabhaPath, lokSabhaSeats } from "@/lib/loksabha";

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
}: PageProps<"/explore/lok-sabha/[slug]">): Promise<Metadata> {
  const { slug } = await params;
  const s = findLokSabhaBySlug(slug);
  if (!s) return { title: "Lok Sabha constituency not found" }; // never repeat the unknown address
  const description = `${s.name} Lok Sabha constituency (${s.pc_no}) in Karnataka: its MP and the ${s.ac_nos.length} assembly constituencies inside it, on the Karnataka constituency map.`;
  const shareTitle = `${s.name} Lok Sabha (${s.pc_no})${s.reserved ? ` · ${s.reserved}` : ""}`;
  return {
    title: `${s.name} Lok Sabha (${s.pc_no})`,
    description,
    alternates: { canonical: lokSabhaPath(s) },
    // The picture comes from ./opengraph-image.tsx
    openGraph: {
      title: shareTitle,
      description,
      url: lokSabhaPath(s),
      siteName: "State Karnataka",
      type: "website",
      locale: "en_IN",
    },
    twitter: { card: "summary_large_image", title: shareTitle, description },
  };
}

// As with the assembly pages: the address is checked before anything is sent,
// so unknown links get a real 404 (see ../../[slug]/page.tsx for why).
export const instant = false;

export default async function LokSabhaSeatPage({ params }: PageProps<"/explore/lok-sabha/[slug]">) {
  const { slug } = await params;
  // Only the 28 known slugs are accepted; anything else shows ./not-found.tsx
  if (!findLokSabhaBySlug(slug)) notFound();
  return <ExploreProgress />;
}
