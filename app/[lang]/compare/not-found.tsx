import Link from "next/link";
import { localePath } from "@/lib/i18n/config";
import { getDictionary } from "@/lib/i18n/server";

// Shown for links like /compare/sira/abcxyz or /compare/sira/sira.
// It deliberately does NOT repeat the address the visitor typed.
export default async function CompareNotFound() {
  const { locale, t } = await getDictionary();
  return (
    <div role="alert" className="relative max-w-xl overflow-hidden rounded-2xl border border-ink/10 bg-white p-5 shadow-sm sm:p-6">
      <div aria-hidden="true" className="absolute inset-x-0 top-0 h-1 bg-linear-to-r from-brand-gold to-brand-red" />
      <h2 className="text-xl font-bold sm:text-2xl">{t.compare.notFoundHeading}</h2>
      <p className="mt-2 leading-relaxed text-ink/75">{t.compare.notFoundText}</p>
      <Link
        href={localePath(locale, "/compare")}
        className="mt-4 inline-flex items-center gap-2 rounded-full bg-brand-red px-5 py-2.5 font-semibold text-white transition-colors hover:bg-brand-red-dark focus-visible:outline-4 focus-visible:outline-offset-2 focus-visible:outline-brand-gold"
      >
        <span aria-hidden="true">←</span> {t.compare.notFoundBack}
      </Link>
    </div>
  );
}
