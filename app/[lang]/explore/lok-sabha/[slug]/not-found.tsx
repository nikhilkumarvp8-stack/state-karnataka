import Link from "next/link";
import { localePath } from "@/lib/i18n/config";
import { getDictionary } from "@/lib/i18n/server";
import { LOK_SABHA_PATH } from "@/lib/loksabha";

// Shown for addresses like /explore/lok-sabha/abcxyz that don't match any Lok
// Sabha constituency. It deliberately does NOT repeat the address the visitor typed.
// (order-2 places it above the map; see ../../layout.tsx)
export default async function LokSabhaNotFound() {
  const { locale, t } = await getDictionary();
  return (
    <section className="order-2 mx-auto w-full max-w-6xl px-4 pb-4 sm:px-6 sm:pb-6">
      <div
        role="alert"
        className="relative max-w-xl overflow-hidden rounded-2xl border border-ink/10 bg-white p-5 shadow-sm sm:p-6"
      >
        <div aria-hidden="true" className="absolute inset-x-0 top-0 h-1 bg-linear-to-r from-brand-gold to-brand-red" />
        <h2 className="text-xl font-bold sm:text-2xl">{t.notFound.pcHeading}</h2>
        <p className="mt-2 leading-relaxed text-ink/75">
          {t.notFound.pcText}
        </p>
        <Link
          href={localePath(locale, LOK_SABHA_PATH)}
          scroll={false} // stay at the top, where the map is (not jump down the page)
          className="mt-4 inline-flex items-center gap-2 rounded-full bg-brand-red px-5 py-2.5 font-semibold text-white transition-colors hover:bg-brand-red-dark focus-visible:outline-4 focus-visible:outline-offset-2 focus-visible:outline-brand-gold"
        >
          <span aria-hidden="true">←</span> {t.notFound.pcBack}
        </Link>
      </div>
    </section>
  );
}
