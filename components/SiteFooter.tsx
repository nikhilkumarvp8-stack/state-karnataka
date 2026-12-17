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
    </footer>
  );
}
