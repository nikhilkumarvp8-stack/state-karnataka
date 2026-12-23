import type { Metadata } from "next";
import { localePath } from "@/lib/i18n/config";
import { getDictionary } from "@/lib/i18n/server";

export async function generateMetadata(): Promise<Metadata> {
  const { locale, t } = await getDictionary();
  return {
    title: t.compare.metaTitle,
    description: t.compare.metaDescription,
    alternates: { canonical: localePath(locale, "/compare"), languages: { en: "/compare", kn: "/kn/compare" } },
  };
}

// /compare — nothing chosen yet
export default async function ComparePage() {
  const { t } = await getDictionary();
  return <p className="text-ink/75">{t.compare.pickTwo}</p>;
}
