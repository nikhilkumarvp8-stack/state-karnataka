import { renderShareImage, shareImageSize } from "@/lib/share-image";
import { findLokSabhaBySlug, lokSabhaSeats } from "@/lib/loksabha";

// A preview picture for each Lok Sabha link, e.g. /explore/lok-sabha/mysore shows
// "Mysore" with its number. Made once per seat when the site is built.
export const alt = "A Karnataka Lok Sabha constituency on State Karnataka";
export const size = shareImageSize;
export const contentType = "image/png";

export function generateStaticParams() {
  return lokSabhaSeats.map((s) => ({ slug: s.slug }));
}

export default async function Image({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const s = findLokSabhaBySlug(slug);
  if (!s) {
    // Unknown link: use the general picture (never shows what was typed)
    return renderShareImage({
      title: "State Karnataka",
      titleHighlight: "Karnataka",
      subtitle: "Democracy works better when you know who represents you.",
      footer: "Find your MLA and MP · state-karnataka.vercel.app",
    });
  }
  return renderShareImage({
    eyebrow: `Lok Sabha constituency ${s.pc_no}${s.reserved ? ` · ${s.reserved}` : ""}`,
    title: s.name,
    subtitle: `Karnataka · ${s.ac_nos.length} assembly constituencies`,
    footer: "Find your MLA and MP · state-karnataka.vercel.app",
  });
}
