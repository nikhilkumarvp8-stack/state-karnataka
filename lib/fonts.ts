import { Noto_Sans_Kannada } from "next/font/google";

// The one Kannada font for the whole site: Noto Sans Kannada (SIL Open Font
// License). The layout puts it in the font list after Geist, so English letters
// use Geist and Kannada letters use Noto. It is not requested in advance
// (preload: false): the browser downloads it only when a page actually shows
// Kannada letters, so most English pages stay light.
export const notoSansKannada = Noto_Sans_Kannada({
  variable: "--font-noto-kannada",
  subsets: ["kannada"],
  weight: ["400", "500", "600", "700", "800"],
  preload: false,
});
