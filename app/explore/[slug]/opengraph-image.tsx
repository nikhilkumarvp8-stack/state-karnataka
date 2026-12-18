import { renderShareImage, shareImageSize } from "@/lib/share-image";
import { constituencies, findBySlug } from "@/lib/constituencies";

// A preview picture for each constituency link, e.g. /explore/sira shows
// "Sira (136)" with its district and Lok Sabha seat. Made once per
// constituency when the site is built.
export const alt = "A Karnataka assembly constituency on State Karnataka";
export const size = shareImageSize;
export const contentType = "image/png";

export function generateStaticParams() {
  return constituencies.map((c) => ({ slug: c.slug }));
}

export default async function Image({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const c = findBySlug(slug);
  if (!c) {
    // Unknown link: use the general picture (never shows what was typed)
    return renderShareImage({
      title: "State Karnataka",
      titleHighlight: "Karnataka",
      subtitle: "Democracy works better when you know who represents you.",
      footer: "Find your MLA and MP · state-karnataka.vercel.app",
    });
  }
  const seat = c.pc_reserved ? `${c.pc_name} (${c.pc_reserved})` : c.pc_name;
  return renderShareImage({
    eyebrow: `Assembly constituency ${c.ac_no}${c.reserved ? ` · ${c.reserved}` : ""}`,
    title: c.name,
    subtitle: `${c.district} district · ${seat} Lok Sabha seat`,
    footer: "Find your MLA and MP · state-karnataka.vercel.app",
  });
}
