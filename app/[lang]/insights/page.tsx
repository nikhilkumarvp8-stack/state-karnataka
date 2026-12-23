import type { Metadata } from "next";
import {
  ByElectionsChart,
  DistrictChart,
  MarginsChart,
  ReservedChart,
  SeatsNowChart,
} from "@/components/InsightsCharts";
import { localePath } from "@/lib/i18n/config";
import { getDictionary } from "@/lib/i18n/server";

export async function generateMetadata(): Promise<Metadata> {
  const { locale, t } = await getDictionary();
  return {
    title: t.insights.metaTitle,
    description: t.insights.metaDescription,
    alternates: { canonical: localePath(locale, "/insights"), languages: { en: "/insights", kn: "/kn/insights" } },
  };
}

// /insights — charts counted from the verified data (see lib/insights.ts).
// Built ahead of time, so it opens instantly and works without JavaScript.
export default async function InsightsPage() {
  const { locale, t } = await getDictionary();
  const words = { locale, t };
  const charts = [
    { id: "seats", title: t.insights.seatsTitle, Chart: SeatsNowChart },
    { id: "margins", title: t.insights.marginsTitle, Chart: MarginsChart },
    { id: "districts", title: t.insights.districtTitle, Chart: DistrictChart },
    { id: "reserved", title: t.insights.reservedTitle, Chart: ReservedChart },
    { id: "by-elections", title: t.insights.byTitle, Chart: ByElectionsChart },
  ];
  return (
    <div className="mx-auto w-full max-w-6xl flex-1 px-4 pb-16 pt-6 sm:px-6 sm:pt-12">
      <div aria-hidden="true" className="mb-3 h-1.5 w-16 rounded-full bg-brand-gold sm:mb-4" />
      <h1 className="text-3xl font-extrabold tracking-tight sm:text-5xl">{t.insights.heading}</h1>
      <p className="mt-1 text-base font-semibold sm:mt-2 sm:text-xl">{t.insights.subheading}</p>
      <p className="mt-3 max-w-3xl leading-relaxed text-ink/75">{t.insights.intro}</p>

      <nav aria-labelledby="insights-contents" className="mt-6">
        <h2 id="insights-contents" className="text-sm font-semibold text-ink/70">
          {t.insights.contents}
        </h2>
        <ol className="mt-2 flex flex-wrap gap-2 text-sm">
          {charts.map((c, i) => (
            <li key={c.id}>
              <a
                href={`#${c.id}`}
                className="inline-block rounded-full border border-ink/15 bg-white px-3 py-1.5 font-medium transition-colors hover:bg-brand-gold/30 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-brand-red"
              >
                {i + 1}. {c.title}
              </a>
            </li>
          ))}
        </ol>
      </nav>

      <div className="mt-8 space-y-8">
        {charts.map(({ id, Chart }) => (
          <Chart key={id} id={id} words={words} />
        ))}
      </div>
    </div>
  );
}
