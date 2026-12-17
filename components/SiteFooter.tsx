import { cacheLife } from "next/cache";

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
      <div className="mx-auto flex max-w-6xl flex-col items-center justify-between gap-1 px-4 py-6 text-sm text-ink/60 sm:flex-row sm:px-6">
        <p>
          Built by <span className="font-semibold text-ink">Nikhil Kumar</span>
        </p>
        <p>
          © <CurrentYear /> State Karnataka
        </p>
      </div>
      <p className="mx-auto max-w-6xl px-4 pb-6 text-center text-xs text-ink/50 sm:px-6 sm:text-left">
        Map data:{" "}
        <a
          href="https://www.openstreetmap.org/copyright"
          className="underline decoration-ink/30 underline-offset-2 hover:text-ink"
        >
          © OpenStreetMap contributors
        </a>
        , licensed under the{" "}
        <a
          href="https://opendatacommons.org/licenses/odbl/1-0/"
          className="underline decoration-ink/30 underline-offset-2 hover:text-ink"
        >
          ODbL
        </a>
        . Constituency boundaries:{" "}
        <a
          href="https://github.com/datameet/maps"
          className="underline decoration-ink/30 underline-offset-2 hover:text-ink"
        >
          DataMeet India community
        </a>
        ,{" "}
        <a
          href="https://creativecommons.org/licenses/by/2.5/in/"
          className="underline decoration-ink/30 underline-offset-2 hover:text-ink"
        >
          CC BY 2.5 India
        </a>{" "}
        (modified).
      </p>
    </footer>
  );
}
