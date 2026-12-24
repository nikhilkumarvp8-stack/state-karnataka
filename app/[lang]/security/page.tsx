import type { Metadata } from "next";
import Link from "next/link";
import FadedKarnatakaMap from "@/components/FadedKarnatakaMap";
import { Card, PageContents, SectionHeading, linkClass } from "@/components/PageParts";
import { CONTACT_EMAIL, REPO_URL, SITE_URL } from "@/lib/site";
import { localePath, type Locale } from "@/lib/i18n/config";
import { format, rich } from "@/lib/i18n/format";
import { getDictionary } from "@/lib/i18n/server";
import securityEn, { type SecurityText } from "@/lib/i18n/dictionaries/security-en";
import securityKn from "@/lib/i18n/dictionaries/security-kn";

// The day everything this page says was last checked to be true (YYYY-MM-DD).
// Only change it after checking again.
const REVIEWED_ON = "2026-12-24";

const texts: Record<Locale, SecurityText> = { en: securityEn, kn: securityKn };

export async function generateMetadata(): Promise<Metadata> {
  const { locale } = await getDictionary();
  const s = texts[locale];
  return {
    title: s.metaTitle,
    description: s.metaDescription,
    alternates: { canonical: localePath(locale, "/security"), languages: { en: "/security", kn: "/kn/security" } },
  };
}

export default async function SecurityPage() {
  const { locale, t } = await getDictionary();
  const s = texts[locale];
  const [year, month, day] = REVIEWED_ON.split("-").map(Number);
  // The privacy promises are the About page's own words, so the two always agree
  const privacy = [...Object.values(t.about.privacyPoints), s.privacyContact];
  const address = <span className="font-semibold [overflow-wrap:anywhere]">{SITE_URL}</span>;
  const contents = [
    { id: "protect", title: s.protectHeading },
    { id: "threats", title: s.threatsHeading },
    { id: "controls", title: s.controlsHeading },
    { id: "privacy", title: s.privacyHeading },
    { id: "risks", title: s.risksHeading },
    { id: "report", title: s.reportHeading },
  ];
  return (
    <div className="relative flex-1 overflow-hidden">
      {/* Faded Karnataka map in the background */}
      <div className="pointer-events-none absolute inset-x-0 top-0 flex h-[900px] max-h-full justify-center opacity-[0.12] lg:justify-end lg:pr-16">
        <FadedKarnatakaMap className="h-full w-auto max-w-full" />
      </div>

      <div className="relative mx-auto w-full max-w-6xl px-4 pb-16 pt-8 sm:px-6 sm:pb-24 sm:pt-16">
        <div aria-hidden="true" className="mb-6 h-1.5 w-16 rounded-full bg-brand-gold" />
        <h1 className="text-4xl font-extrabold tracking-tight sm:text-6xl">{s.heading}</h1>
        <p className="mt-6 max-w-3xl text-lg leading-relaxed text-ink/80">{s.intro}</p>
        <p className="mt-3 text-sm text-ink/70">
          {format(s.reviewed, { day, month: t.results.months[month - 1], year })}
        </p>
        <PageContents label={t.about.contents} sections={contents} />

        <section aria-labelledby="protect" className="mt-12">
          <SectionHeading id="protect">{s.protectHeading}</SectionHeading>
          <ul className="mt-6 grid gap-6 md:grid-cols-3">
            {Object.entries(s.protect).map(([key, item]) => (
              <li key={key}>
                <Card className="h-full">
                  <h3 className="text-xl font-bold">{item.title}</h3>
                  <p className="mt-2 leading-relaxed text-ink/75">{item.text}</p>
                </Card>
              </li>
            ))}
          </ul>
        </section>

        {/* The threat model: each threat with what is done about it */}
        <section aria-labelledby="threats" className="mt-16">
          <SectionHeading id="threats">{s.threatsHeading}</SectionHeading>
          <p className="mt-4 max-w-3xl leading-relaxed text-ink/75">{s.threatsIntro}</p>
          <ul className="mt-6 grid gap-6 md:grid-cols-2">
            {Object.entries(s.threats).map(([key, threat]) => (
              <li key={key}>
                <Card className="h-full">
                  <h3 className="text-xl font-bold">{threat.title}</h3>
                  <p className="mt-3 leading-relaxed text-ink/75">
                    <span className="font-semibold text-ink">{s.couldHappen}</span> {threat.risk}
                  </p>
                  <p className="mt-4 font-semibold">{s.whatWeDo}</p>
                  <ul className="mt-1 list-disc space-y-1.5 pl-5 leading-relaxed text-ink/75 marker:text-brand-red">
                    {threat.controls.map((control) => (
                      <li key={control}>{rich(control, { address })}</li>
                    ))}
                  </ul>
                </Card>
              </li>
            ))}
          </ul>
        </section>

        <section aria-labelledby="controls" className="mt-16 max-w-3xl">
          <SectionHeading id="controls">{s.controlsHeading}</SectionHeading>
          <TextList items={Object.values(s.controls)} />
        </section>

        <section aria-labelledby="privacy" className="mt-16 max-w-3xl">
          <SectionHeading id="privacy">{s.privacyHeading}</SectionHeading>
          <TextList items={privacy} />
        </section>

        <section aria-labelledby="risks" className="mt-16 max-w-3xl">
          <SectionHeading id="risks">{s.risksHeading}</SectionHeading>
          <p className="mt-4 leading-relaxed text-ink/75">{s.risksIntro}</p>
          <TextList items={Object.values(s.risks)} />
        </section>

        <section aria-labelledby="report" className="mt-16 max-w-3xl">
          <SectionHeading id="report">{s.reportHeading}</SectionHeading>
          <Card className="mt-6">
            <p className="text-lg leading-relaxed text-ink/80">{s.reportText}</p>
            <div className="mt-6 flex flex-wrap items-center gap-3">
              <a
                href={`mailto:${CONTACT_EMAIL}?subject=${encodeURIComponent(s.reportSubject)}`}
                className="inline-flex items-center rounded-full bg-brand-red px-5 py-2.5 font-semibold text-white transition-colors hover:bg-brand-red-dark focus-visible:outline-4 focus-visible:outline-offset-2 focus-visible:outline-brand-gold"
              >
                {s.reportEmail}
              </a>
              <a
                href={`${REPO_URL}/security/advisories/new`}
                className="inline-flex items-center rounded-full border-2 border-ink/20 bg-white px-5 py-2 font-semibold transition-colors hover:bg-brand-gold/30 focus-visible:outline-4 focus-visible:outline-offset-2 focus-visible:outline-brand-gold"
              >
                {s.reportGithub}
              </a>
            </div>
            {/* The address written out too, for anyone whose device has no email app set up */}
            <p lang="en" className="mt-4 select-all text-[13px] font-medium [overflow-wrap:anywhere] sm:text-base">
              {CONTACT_EMAIL}
            </p>
            <p className="mt-4 leading-relaxed text-ink/75">
              {rich(s.reportMore, {
                policy: (
                  <a href={`${REPO_URL}/blob/main/SECURITY.md`} className={linkClass}>
                    {s.reportPolicy}
                  </a>
                ),
                file: (
                  <a href="/.well-known/security.txt" className={linkClass}>
                    security.txt
                  </a>
                ),
              })}
            </p>
            <p className="mt-3 leading-relaxed text-ink/75">
              {rich(s.reportData, {
                link: (
                  <Link href={`${localePath(locale, "/about")}#report`} className={linkClass}>
                    {s.reportDataLink}
                  </Link>
                ),
              })}
            </p>
          </Card>
        </section>
      </div>
    </div>
  );
}

// A card with one paragraph per point, each starting with a few bold words
function TextList({ items }: { items: string[] }) {
  return (
    <Card className="mt-6">
      <ul className="space-y-4 leading-relaxed text-ink/75">
        {items.map((text) => (
          <li key={text}>{rich(text)}</li>
        ))}
      </ul>
    </Card>
  );
}
