import { CompareSkeleton } from "@/components/Skeleton";
import { getDictionary } from "@/lib/i18n/server";

// Shown straight away while a comparison nobody has opened before is being made
export default async function CompareLoading() {
  const { t } = await getDictionary();
  return <CompareSkeleton label={t.compare.loading} />;
}
