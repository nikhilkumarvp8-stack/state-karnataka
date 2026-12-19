import type { Metadata } from "next";
import ExploreProgress from "@/components/ExploreProgress";

export const metadata: Metadata = {
  title: "Lok Sabha seats",
  description:
    "An interactive map of Karnataka's 28 Lok Sabha constituencies, coloured by each MP's party. Click or tap one to see its MP and the assembly constituencies inside it.",
  alternates: { canonical: "/explore/lok-sabha" },
};

// /explore/lok-sabha — the map in Lok Sabha view, with nothing selected.
// The map itself is in ../layout.tsx, which reads the address to pick the view.
export default function LokSabhaPage() {
  return <ExploreProgress />;
}
