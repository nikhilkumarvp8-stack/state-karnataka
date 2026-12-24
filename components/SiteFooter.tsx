import Link from "next/link";
import { cacheLife } from "next/cache";
import { localePath } from "@/lib/i18n/config";
import { rich } from "@/lib/i18n/format";
import { getDictionary } from "@/lib/i18n/server";

// inline-block + py-1 makes each small link at least 24px tall, an easy tap target
const creditLink = "inline-block py-1 underline decoration-ink/30 underline-offset-2 hover:text-ink";

// Works out the current year. "use cache" + cacheLife("days") tells Next.js:
// "you can reuse this answer, but check again once a day", so the year
// changes by itself on 1 January.
async function CurrentYear() {
  "use cache";
  cacheLife("days");
  return <>{new Date().getFullYear()}</>;
}

export default async function SiteFooter() {
  const { locale, t } = await getDictionary();
  return (
    <footer className="border-t border-ink/10">
      {/* Thin gold and red stripe */}
      <div aria-hidden="true" className="flex h-1">
        <div className="flex-1 bg-brand-gold" />
        <div className="flex-1 bg-brand-red" />
      </div>
      <div className="mx-auto flex max-w-6xl flex-col items-center justify-between gap-1 px-4 py-6 text-sm text-ink/70 sm:flex-row sm:px-6">
        <p>{rich(t.footer.builtBy, { name: <span className="font-semibold text-ink">Nikhil Kumar</span> })}</p>
        <p>
          © <CurrentYear /> State Karnataka
        </p>
      </div>
      {/* Data credits. Each licence asks us to name the source and link to the licence. */}
      <ul className="mx-auto max-w-6xl space-y-1 px-4 pb-6 text-center text-xs leading-relaxed text-ink/70 sm:px-6 sm:text-left">
        <li>
          {t.footer.districts}{" "}
          <a href="https://www.openstreetmap.org/copyright" className={creditLink}>
            © OpenStreetMap contributors
          </a>
          ,{" "}
          <a href="https://opendatacommons.org/licenses/odbl/1-0/" className={creditLink}>
            ODbL 1.0
          </a>
        </li>
        <li>
          {t.footer.constituencies}{" "}
          <a href="https://github.com/datameet/maps" className={creditLink}>
            DataMeet India community
          </a>
          ,{" "}
          <a href="https://creativecommons.org/licenses/by/2.5/in/" className={creditLink}>
            CC BY 2.5 India
          </a>{" "}
          {t.footer.modified}
        </li>
        <li>
          {t.footer.baseMap}{" "}
          <a href="https://openfreemap.org/" className={creditLink}>
            OpenFreeMap
          </a>{" "}
          <a href="https://www.openmaptiles.org/" className={creditLink}>
            © OpenMapTiles
          </a>
          {t.footer.dataFrom}{" "}
          <a href="https://www.openstreetmap.org/copyright" className={creditLink}>
            OpenStreetMap
          </a>
        </li>
        <li>
          {t.footer.pincodes}{" "}
          <a href="https://www.data.gov.in/resource/all-india-pincode-directory-till-last-month" className={creditLink}>
            India Post, All India Pincode Directory
          </a>{" "}
          (data.gov.in),{" "}
          <a href="https://www.data.gov.in/Godl" className={creditLink}>
            Government Open Data License – India
          </a>
        </li>
        <li>
          <Link href={`${localePath(locale, "/about")}#sources`} className={creditLink}>
            {t.footer.allSources}
          </Link>{" "}
          ·{" "}
          <Link href={localePath(locale, "/security")} className={creditLink}>
            {t.footer.security}
          </Link>
        </li>
      </ul>
    </footer>
  );
}
