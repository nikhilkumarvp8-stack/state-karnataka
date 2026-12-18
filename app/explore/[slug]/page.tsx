import type { Metadata } from "next";
import { notFound } from "next/navigation";
import ExploreProgress from "@/components/ExploreProgress";
import { constituencies, findBySlug } from "@/lib/constituencies";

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
}: PageProps<"/explore/[slug]">): Promise<Metadata> {
  const { slug } = await params;
  const c = findBySlug(slug);
  if (!c) return { title: "Constituency not found" }; // never repeat the unknown address
  return {
    title: `${c.name} (${c.ac_no})`,
    description: `${c.name} assembly constituency (${c.ac_no}) in ${c.district} district, part of the ${c.pc_name} Lok Sabha constituency, on the Karnataka constituency map.`,
  };
}

// The page checks its address *before* sending anything, so unknown links get a
// real 404 and there is no half-finished part left behind in the browser.
// "instant = false" tells Next.js that waiting for the address here is on purpose.
// (The map lives in the layout and never reloads, so moving between
// constituencies still feels quick.)
export const instant = false;

export default async function ConstituencyPage({ params }: PageProps<"/explore/[slug]">) {
  const { slug } = await params;
  // Only the 224 known slugs are accepted; anything else shows ./not-found.tsx
  if (!findBySlug(slug)) notFound();
  return <ExploreProgress />;
}
