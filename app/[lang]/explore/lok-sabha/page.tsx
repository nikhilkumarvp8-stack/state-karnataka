import type { Metadata } from "next";
import ExploreProgress from "@/components/ExploreProgress";
import { localePath } from "@/lib/i18n/config";
import { getDictionary } from "@/lib/i18n/server";

export async function generateMetadata(): Promise<Metadata> {
  const { locale, t } = await getDictionary();
  return {
    title: t.meta.lokSabha.title,
    description: t.meta.lokSabha.description,
    alternates: {
      canonical: localePath(locale, "/explore/lok-sabha"),
      languages: { en: "/explore/lok-sabha", kn: "/kn/explore/lok-sabha" },
    },
  };
}

// /explore/lok-sabha — the map in Lok Sabha view, with nothing selected.
// The map itself is in ../layout.tsx, which reads the address to pick the view.
export default function LokSabhaPage() {
  return <ExploreProgress />;
}
