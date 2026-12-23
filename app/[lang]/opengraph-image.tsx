import { renderShareImage, shareImageSize } from "@/lib/share-image";
import { LOCALES } from "@/lib/i18n/config";

// The preview picture for every page of the site (unless a page has its own).
export const alt = "State Karnataka — Democracy works better when you know who represents you.";
export const size = shareImageSize;
export const contentType = "image/png";

// Made ahead of time for both languages. (The picture's text stays in English for
// now: the picture-drawing tool may not join Kannada letters correctly.)
export function generateStaticParams() {
  return LOCALES.map((lang) => ({ lang }));
}

export default function Image() {
  return renderShareImage({
    title: "State Karnataka",
    titleHighlight: "Karnataka",
    subtitle: "Democracy works better when you know who represents you.",
    footer: "Find your MLA and MP · state-karnataka.vercel.app",
  });
}
