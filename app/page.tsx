import Link from "next/link";

export default function Home() {
  return (
    <section className="relative flex flex-1 items-center overflow-hidden">
      {/* Soft gold and red glows in the background (decoration only) */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -right-32 -top-32 h-96 w-96 rounded-full bg-brand-gold/40 blur-3xl"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -bottom-40 -left-32 h-96 w-96 rounded-full bg-brand-red/15 blur-3xl"
      />

      <div className="relative mx-auto w-full max-w-6xl px-4 py-20 sm:px-6 sm:py-28 lg:py-36">
        <div aria-hidden="true" className="mb-6 h-1.5 w-16 rounded-full bg-brand-gold" />
        <h1 className="text-5xl font-extrabold tracking-tight sm:text-7xl">
          State <span className="text-brand-red">Karnataka</span>
        </h1>
        <p className="mt-6 max-w-2xl text-lg text-ink/70 sm:text-2xl">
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
    </section>
  );
}
