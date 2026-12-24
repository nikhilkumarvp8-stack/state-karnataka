import type { Metadata } from "next";
import { notFound } from "next/navigation";
import CompareTable from "@/components/CompareTable";
import { constituencies, placeName } from "@/lib/constituencies";
import { comparePath, findPair } from "@/lib/compare";
import { OG_LOCALE, localePath } from "@/lib/i18n/config";
import { format } from "@/lib/i18n/format";
import { getDictionary } from "@/lib/i18n/server";

// /compare/sira/ron — two constituencies side by side, with a link anyone can share.
//
// There are 224 × 223 possible pairs, far too many to build ahead of time. So the
// build makes one pair for each constituency (with the next one), and any other
// pair is made the first time someone opens it, then kept for the next visitor.
export function generateStaticParams({ params }: { params: { a: string } }) {
  const i = constituencies.findIndex((c) => c.slug === params.a);
  const next = constituencies[(i + 1) % constituencies.length];
  return [{ b: next.slug }];
}

export async function generateMetadata({ params }: PageProps<"/[lang]/compare/[a]/[b]">): Promise<Metadata> {
  const { a, b } = await params;
  const { locale, t } = await getDictionary();
  const pair = findPair(a, b);
  if (!pair) return { title: t.compare.notFoundHeading }; // never repeat the unknown address
  const [first, second] = pair;
  const values = { a: placeName(first, locale), b: placeName(second, locale), aNo: first.ac_no, bNo: second.ac_no };
  const title = format(t.compare.pairTitle, values);
  const description = format(t.compare.pairDescription, values);
  const path = localePath(locale, comparePath(first, second));
  return {
    title,
    description,
    alternates: {
      canonical: path,
      languages: { en: comparePath(first, second), kn: localePath("kn", comparePath(first, second)) },
    },
    openGraph: { title, description, url: path, siteName: "State Karnataka", type: "website", locale: OG_LOCALE[locale] },
    twitter: { card: "summary_large_image", title, description },
  };
}

// While a new pair is being made, ./loading.tsx shows a placeholder. Unknown
// links get ../../not-found.tsx (and a real 404 status, from proxy.ts).
// "instant = false": the header needs to know the address, so the first piece of
// a brand-new pair's page waits for it, on purpose.
export const instant = false;

export default async function ComparePairPage({ params }: PageProps<"/[lang]/compare/[a]/[b]">) {
  const { a, b } = await params;
  // Only two different, known slugs are accepted
  const pair = findPair(a, b);
  if (!pair) notFound();
  const { t } = await getDictionary();
  return (
    <>
      <CompareTable a={pair[0]} b={pair[1]} />
      <p className="mt-2 text-sm text-ink/70">{t.compare.shareHint}</p>
    </>
  );
}
