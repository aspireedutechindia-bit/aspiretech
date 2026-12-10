import type { MetadataRoute } from "next";

import { site } from "@/data/site";

export const dynamic = "force-static";

/**
 * Search engines and AI assistants are explicitly welcome: being read and cited by ChatGPT,
 * Claude, Perplexity, Gemini and Copilot is how many students now find colleges and advisors.
 * Remove a crawler from the list (and add a disallow rule) to opt it out.
 */
const aiCrawlers = [
  "GPTBot",
  "OAI-SearchBot",
  "ChatGPT-User",
  "ClaudeBot",
  "Claude-SearchBot",
  "Claude-User",
  "PerplexityBot",
  "Perplexity-User",
  "Google-Extended",
  "Applebot-Extended",
  "Bingbot",
  "CCBot",
];

export default function robots(): MetadataRoute.Robots {
  return {
    rules: [
      // The admin area and the form API are private (they also send noindex headers).
      { userAgent: "*", allow: "/", disallow: ["/admin/", "/api/"] },
      { userAgent: aiCrawlers, allow: "/", disallow: ["/admin/", "/api/"] },
    ],
    sitemap: `${site.url}/sitemap.xml`,
  };
}
