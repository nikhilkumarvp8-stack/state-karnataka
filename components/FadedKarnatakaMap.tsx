// A faded picture of Karnataka's districts, used as a page background on the
// Explore and About pages. It's a plain image file (made by `npm run map:build`),
// so the browser downloads it once, caches it, and draws it without slowing the page.
// It's decoration only, so screen readers skip it (empty alt text).
export default function FadedKarnatakaMap({ className = "" }: { className?: string }) {
  return (
    // eslint-disable-next-line @next/next/no-img-element -- an SVG needs no image optimisation
    <img
      src="/images/karnataka-districts.svg"
      alt=""
      width={1000}
      height={1568}
      loading="lazy"
      decoding="async"
      className={className}
    />
  );
}
