import { Suspense } from "react";
import ComparePicker from "@/components/ComparePicker";
import { PickerSkeleton } from "@/components/Skeleton";
import { getDictionary } from "@/lib/i18n/server";

// Shared by /compare, /compare/sira and /compare/sira/ron: the heading and the
// two search boxes stay on screen while the comparison below changes.
export default async function CompareLayout({ children }: LayoutProps<"/[lang]/compare">) {
  const { t } = await getDictionary();
  return (
    <div className="mx-auto w-full max-w-6xl flex-1 px-4 pb-16 pt-6 sm:px-6 sm:pt-12">
      <div aria-hidden="true" className="mb-3 h-1.5 w-16 rounded-full bg-brand-gold sm:mb-4" />
      <h1 className="text-3xl font-extrabold tracking-tight sm:text-5xl">{t.compare.heading}</h1>
      <p className="mt-1 text-base font-semibold sm:mt-2 sm:text-xl">{t.compare.subheading}</p>

      <div className="mt-6 rounded-2xl border border-ink/10 bg-white p-4 shadow-sm sm:p-6">
        <Suspense fallback={<PickerSkeleton label={t.common.loading} />}>
          <ComparePicker />
        </Suspense>
      </div>

      <div className="mt-8">{children}</div>
    </div>
  );
}
