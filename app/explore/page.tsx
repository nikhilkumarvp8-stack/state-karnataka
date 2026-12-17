import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Explore",
};

export default function ExplorePage() {
  return (
    <section className="mx-auto w-full max-w-6xl px-4 py-16 sm:px-6 sm:py-24">
      <div aria-hidden="true" className="mb-6 h-1.5 w-16 rounded-full bg-brand-gold" />
      <h1 className="text-4xl font-extrabold tracking-tight sm:text-6xl">Explore</h1>
    </section>
  );
}
