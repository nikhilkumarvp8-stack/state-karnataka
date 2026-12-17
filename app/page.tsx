import Link from "next/link";
import KarnatakaMap from "@/components/KarnatakaMap";

export default function Home() {
  return (
    <section className="relative flex flex-1 items-center overflow-hidden lg:min-h-[640px]">
      {/* The map. Phones and tablets: faded behind the text.
          Desktop (lg and up): full colour on the right half. */}
      <div className="pointer-events-none absolute inset-0 flex items-center justify-center opacity-[0.18] lg:left-1/2 lg:justify-end lg:pr-6 lg:opacity-100">
        <div
          aria-hidden="true"
          className="absolute right-0 top-1/2 hidden h-[28rem] w-[28rem] -translate-y-1/2 rounded-full bg-brand-gold/25 blur-3xl lg:block"
        />
        <KarnatakaMap className="relative h-[92%] w-auto max-w-full" />
      </div>

      <div className="relative mx-auto w-full max-w-6xl px-4 py-20 sm:px-6 sm:py-28 lg:py-32">
        <div className="lg:max-w-[50%]">
          <div aria-hidden="true" className="mb-6 h-1.5 w-16 rounded-full bg-brand-gold" />
          <h1 className="text-5xl font-extrabold tracking-tight sm:text-7xl">
            State <span className="text-brand-red">Karnataka</span>
          </h1>
          <p className="mt-6 max-w-2xl text-lg text-ink/75 sm:text-2xl">
            Find your MLA and MP — every Karnataka constituency, mapped.
          </p>
          <Link
            href="/explore"
            className="mt-10 inline-flex w-full items-center justify-center gap-2 rounded-full bg-brand-red px-8 py-4 text-lg font-semibold text-white shadow-lg shadow-brand-red/25 transition-colors hover:bg-brand-red-dark focus-visible:outline-4 focus-visible:outline-offset-2 focus-visible:outline-brand-gold sm:w-auto"
          >
            Explore the map
            <span aria-hidden="true">→</span>
          </Link>
        </div>
      </div>
    </section>
  );
}
