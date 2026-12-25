import type { NextConfig } from "next";
import { securityHeaders, sharePictureHeaders } from "./lib/security-headers";

const nextConfig: NextConfig = {
  /* config options here */
  cacheComponents: true,
  // Two languages, one set of pages (app/[lang]): Kannada addresses start with
  // /kn; every other address is quietly served by the English pages, so English
  // links stay exactly as they were (/explore/ron, not /en/explore/ron).
  // "afterFiles": public files and icons are found first, untouched.
  async rewrites() {
    return {
      beforeFiles: [],
      afterFiles: [
        { source: "/", destination: "/en" },
        // Next.js loads pages in advance so links feel instant. On Vercel, those
        // requests for the homepage arrive as /index.segments/...; the files are in
        // /en.segments/. (Without this, the rule below sends them to the wrong place.)
        { source: "/index.segments/:path*", destination: "/en.segments/:path*" },
        { source: "/:path((?!kn(?:/|$)|en(?:/|$)|_next/).+)", destination: "/en/:path" },
      ],
      fallback: [],
    };
  },
  // Sent with every page and file (each one is explained in lib/security-headers.ts)
  async headers() {
    return [
      { source: "/:path*", headers: securityHeaders },
      // Fonts can be kept for a year: a new font gets a new file name
      { source: "/fonts/:path*", headers: [{ key: "Cache-Control", value: "public, max-age=31536000, immutable" }] },
      // When two rules set the same header, the later one wins
      { source: "/:path*/opengraph-image", headers: sharePictureHeaders },
    ];
  },
  // Someone typing /en/... gets the normal English address instead
  async redirects() {
    return [
      { source: "/en", destination: "/", permanent: true },
      { source: "/en/:path((?!.*opengraph-image).*)", destination: "/:path", permanent: true },
    ];
  },
  partialPrefetching: true,
  // app/global-not-found.tsx: one friendly page for every unknown address
  experimental: { globalNotFound: true },
  turbopack: {
    rules: {
      "*.css": {
        loaders: ["@tailwindcss/turbopack"],
        as: "*.css",
      },
    },
  },
};

export default nextConfig;
