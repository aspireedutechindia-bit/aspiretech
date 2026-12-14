import type { NextConfig } from "next";

/**
 * Hosted on Vercel. Public pages are prerendered at build time (static HTML, as fast as
 * before); the lead API (/api/leads/) and the admin area (/admin/) run on the server.
 * `trailingSlash: true` keeps every URL identical to the old WordPress site (e.g. /about-us/).
 */

/** Old WordPress addresses and short aliases → the right new page (301, keeps Google rankings). */
const legacyRedirects: [source: string, destination: string][] = [
  // WordPress system paths, feeds, sitemaps, demo blog and archives
  ["/:wp(wp-admin|wp-login\\.php|wp-content|wp-includes|wp-json)/:path*", "/"],
  [
    "/:f(wp-sitemap.*\\.xml|sitemap_index\\.xml|page-sitemap\\.xml|post-sitemap\\.xml)",
    "/sitemap.xml",
  ],
  ["/feed/:path*", "/"],
  ["/comments/feed/:path*", "/"],
  ["/:year((?:19|20)\\d{2})/:path*", "/"],
  ["/:section(category|tag|author|blog|news)/:path*", "/"],
  ["/page/:n(\\d+)", "/"],
  [
    "/:old(consulting-leads-to-achieve-aim|planning-business-goals-with-specialist|consulting-among-the-team-mates|main-reasons-to-progress-business)",
    "/",
  ],
  // Likely alternate slugs
  ["/about", "/about-us/"],
  ["/contact-us", "/contact/"],
  ["/portfolio", "/case-studies/"],
  ["/:s(services|our-services)", "/"],
  ["/:exam(sat|gre|gmat)", "/:exam-preparation/"],
  ["/admission-counseling", "/admission-counselling/"],
  ["/:t(test-preparation|testprep)", "/test-prep/"],
  // Short, easy-to-share addresses
  ["/:a(mba|mms|mba-admissions)", "/mba-admission/"],
  ["/:a(engineering|jee|mht-cet|engineering-admissions)", "/engineering-admission/"],
  ["/:a(medical|neet|mbbs|medical-admissions)", "/medical-admission/"],
  ["/:a(admission|admissions|admission-guidance)", "/admission-counselling/"],
  ["/:a(law|llb|clat|law-admissions)", "/law-admission/"],
  ["/:a(bba|bms|bca|bba-admissions)", "/bba-admission/"],
  ["/:a(cap|cap-round|cap-rounds|option-form)", "/cap-round-guide/"],
  ["/:a(calendar|exam-calendar|exam-dates|admission-dates)", "/admission-calendar/"],
  ["/:c(mba|law|engineering|medical|bba)-colleges", "/colleges/:c/"],
  ["/:c(mbbs-colleges|mbbs-college|medical-college)", "/colleges/medical/"],
  ["/:c(college|college-list)", "/colleges/"],
  ["/:m(management-quota|mq|paid-seat|paid-seats)", "/management-quota-admission/"],
  ["/:n(nri|nri-admissions|study-in-india)", "/nri-admission/"],
  ["/:a(apply-now|application)", "/apply/"],
  ["/login", "/admin/login/"],
];

const nextConfig: NextConfig = {
  trailingSlash: true,
  reactStrictMode: true,
  poweredByHeader: false,
  // Images are pre-optimised to AVIF/WebP by scripts/optimize-images.mjs.
  images: { unoptimized: true },
  turbopack: {
    rules: {
      "*.css": {
        loaders: ["@tailwindcss/turbopack"],
        as: "*.css",
      },
    },
  },
  async redirects() {
    // WordPress query links (/?p=123, /?page_id=…) are not redirected: Next.js keeps the query
    // string on the destination, so "/?p=1 → /" would loop. They simply serve the homepage,
    // whose canonical URL is "/".
    return [
      // www → main domain, kept in code so it works whatever the host's domain settings say.
      // Two rules so the trailing slash is kept and it is a single hop.
      ...[
        { source: "/", destination: "https://aspireedutech.in/" },
        // Files (sitemap.xml, llms.txt, images) keep their address without a trailing slash.
        {
          source: "/:file((?:.+/)?[^/]+\\.[a-zA-Z0-9]+)",
          destination: "https://aspireedutech.in/:file",
        },
        { source: "/:path+", destination: "https://aspireedutech.in/:path+/" },
      ].map((r) => ({
        ...r,
        has: [{ type: "host" as const, value: "www.aspireedutech.in" }],
        permanent: true,
      })),
      ...legacyRedirects.map(([source, destination]) => ({
        source,
        destination,
        permanent: true,
      })),
    ];
  },
  async headers() {
    return [
      {
        source: "/:dir(images|assets)/:file*",
        headers: [{ key: "Cache-Control", value: "public, max-age=2592000" }],
      },
      {
        source: "/:path*",
        headers: [
          { key: "X-Content-Type-Options", value: "nosniff" },
          { key: "X-Frame-Options", value: "SAMEORIGIN" },
          { key: "Referrer-Policy", value: "strict-origin-when-cross-origin" },
          { key: "Permissions-Policy", value: "camera=(), microphone=(), geolocation=()" },
        ],
      },
      {
        // The admin area and API must never be cached or indexed.
        source: "/:area(admin|api)/:path*",
        headers: [
          { key: "Cache-Control", value: "no-store" },
          { key: "X-Robots-Tag", value: "noindex, nofollow" },
        ],
      },
    ];
  },
};

export default nextConfig;
