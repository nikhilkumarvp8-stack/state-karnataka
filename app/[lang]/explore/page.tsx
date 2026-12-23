import type { Metadata } from "next";
import ExploreProgress from "@/components/ExploreProgress";
import { localePath } from "@/lib/i18n/config";
import { getDictionary } from "@/lib/i18n/server";

export async function generateMetadata(): Promise<Metadata> {
  const { locale, t } = await getDictionary();
  return {
    title: t.meta.explore.title,
    description: t.meta.explore.description,
    alternates: { canonical: localePath(locale, "/explore"), languages: { en: "/explore", kn: "/kn/explore" } },
  };
}

// /explore — the map with nothing selected. The map itself is in layout.tsx.
export default function ExplorePage() {
  return <ExploreProgress />;
}
