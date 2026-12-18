import type { Metadata } from "next";
import ExploreProgress from "@/components/ExploreProgress";

export const metadata: Metadata = {
  title: "Explore",
  description:
    "An interactive map of all 224 Karnataka assembly constituencies. Click or tap one to see its details.",
};

// /explore — the map with nothing selected. The map itself is in layout.tsx.
export default function ExplorePage() {
  return <ExploreProgress />;
}
