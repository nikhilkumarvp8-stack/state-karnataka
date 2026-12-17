import { Noto_Sans_Kannada } from "next/font/google";

// Kannada font, shared by the map labels and the Kannada line on the homepage
export const notoKannada = Noto_Sans_Kannada({
  subsets: ["kannada"],
  weight: ["500", "600"],
});
