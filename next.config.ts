import type { NextConfig } from "next";
import { securityHeaders } from "./lib/security-headers";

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
        { source: "/:path((?!kn(?:/|$)|en(?:/|$)|_next/).+)", destination: "/en/:path" },
      ],
      fallback: [],
    };
  },
  // Sent with every page and file (each one is explained in lib/security-headers.ts)
  async headers() {
    return [{ source: "/:path*", headers: securityHeaders }];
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
