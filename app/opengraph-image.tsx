import { renderShareImage, shareImageSize } from "@/lib/share-image";

// The preview picture for every page of the site (unless a page has its own).
export const alt = "State Karnataka — Democracy works better when you know who represents you.";
export const size = shareImageSize;
export const contentType = "image/png";

export default function Image() {
  return renderShareImage({
    title: "State Karnataka",
    titleHighlight: "Karnataka",
    subtitle: "Democracy works better when you know who represents you.",
    footer: "Find your MLA and MP · state-karnataka.vercel.app",
  });
}
