import Link from "next/link";
import { cacheLife } from "next/cache";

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

export default function SiteFooter() {
  return (
    <footer className="border-t border-ink/10">
      {/* Thin gold and red stripe */}
      <div aria-hidden="true" className="flex h-1">
        <div className="flex-1 bg-brand-gold" />
        <div className="flex-1 bg-brand-red" />
      </div>
      <div className="mx-auto flex max-w-6xl flex-col items-center justify-between gap-1 px-4 py-6 text-sm text-ink/70 sm:flex-row sm:px-6">
        <p>
          Built by <span className="font-semibold text-ink">Nikhil Kumar</span>
        </p>
        <p>
          © <CurrentYear /> State Karnataka
        </p>
      </div>
      {/* Data credits. Each licence asks us to name the source and link to the licence. */}
      <ul className="mx-auto max-w-6xl space-y-1 px-4 pb-6 text-center text-xs leading-relaxed text-ink/70 sm:px-6 sm:text-left">
        <li>
          District boundaries:{" "}
          <a href="https://www.openstreetmap.org/copyright" className={creditLink}>
            © OpenStreetMap contributors
          </a>
          ,{" "}
          <a href="https://opendatacommons.org/licenses/odbl/1-0/" className={creditLink}>
            ODbL 1.0
          </a>
        </li>
        <li>
          Assembly and Lok Sabha constituency boundaries:{" "}
          <a href="https://github.com/datameet/maps" className={creditLink}>
            DataMeet India community
          </a>
          ,{" "}
          <a href="https://creativecommons.org/licenses/by/2.5/in/" className={creditLink}>
            CC BY 2.5 India
          </a>{" "}
          (modified)
        </li>
        <li>
          Base map:{" "}
          <a href="https://openfreemap.org/" className={creditLink}>
            OpenFreeMap
          </a>{" "}
          <a href="https://www.openmaptiles.org/" className={creditLink}>
            © OpenMapTiles
          </a>
          , data from{" "}
          <a href="https://www.openstreetmap.org/copyright" className={creditLink}>
            OpenStreetMap
          </a>
        </li>
        <li>
          PIN codes:{" "}
          <a href="https://www.data.gov.in/resource/all-india-pincode-directory-till-last-month" className={creditLink}>
            India Post, All India Pincode Directory
          </a>{" "}
          (data.gov.in),{" "}
          <a href="https://www.data.gov.in/Godl" className={creditLink}>
            Government Open Data License – India
          </a>
        </li>
        <li>
          <Link href="/about#sources" className={creditLink}>
            All data sources and licences
          </Link>
        </li>
      </ul>
    </footer>
  );
}
