import type { NextConfig } from "next";

/**
 * Fully static export (no Node server): hosted on Vercel, and also deployable as plain files
 * to Apache/LiteSpeed hosting (see vercel.json and public/.htaccess for redirects and headers).
 * `trailingSlash: true` keeps every URL identical to the old WordPress site
 * (e.g. /about-us/ → out/about-us/index.html).
 */
const nextConfig: NextConfig = {
  output: "export",
  trailingSlash: true,
  reactStrictMode: true,
  poweredByHeader: false,
  // Images are pre-optimised to AVIF/WebP by scripts/optimize-images.mjs,
  // because the built-in optimiser needs a server.
  images: { unoptimized: true },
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
