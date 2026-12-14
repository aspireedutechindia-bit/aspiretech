import type { MetadataRoute } from "next";

import { programmes } from "@/data/admissions";
import { calendarUpdated } from "@/data/calendar";
import { streams } from "@/data/colleges";
import { collegeHref, hasCollegePage } from "@/data/college-meta";
import { caseStudies } from "@/data/case-studies";
import { guides } from "@/data/guides";
import { site } from "@/data/site";

export const dynamic = "force-static";

/**
 * Date the site's content last changed. Bump it when you edit page content, so search
 * engines get a truthful "last modified" (a build date on every page would be ignored).
 */
const CONTENT_UPDATED = "2026-12-14";

const routes: { path: string; priority: number; updated?: string }[] = [
  { path: "/", priority: 1 },
  { path: "/about-us/", priority: 0.8 },
  { path: "/admission-counselling/", priority: 0.95 },
  ...programmes.map((p) => ({ path: p.href, priority: 0.9 })),
  { path: "/colleges/", priority: 0.9 },
  ...streams.map((s) => ({ path: s.href, priority: 0.9 })),
  ...guides.map((g) => ({ path: g.href, priority: 0.9, updated: g.reviewed })),
  { path: "/admission-calendar/", priority: 0.85, updated: calendarUpdated },
  ...streams.flatMap((s) =>
    s.colleges
      .filter(hasCollegePage)
      .map((c) => ({ path: collegeHref(s.key, c.slug), priority: 0.6 })),
  ),
  { path: "/apply/", priority: 0.7 },
  { path: "/test-prep/", priority: 0.8 },
  { path: "/sat-preparation/", priority: 0.8 },
  { path: "/gre-preparation/", priority: 0.8 },
  { path: "/gmat-preparation/", priority: 0.8 },
  { path: "/study-abroad/", priority: 0.8 },
  { path: "/case-studies/", priority: 0.7 },
  { path: "/contact/", priority: 0.8 },
  ...caseStudies.map((c) => ({ path: c.href, priority: 0.5 })),
];

export default function sitemap(): MetadataRoute.Sitemap {
  return routes.map((r) => ({
    url: `${site.url}${r.path}`,
    lastModified: r.updated ?? CONTENT_UPDATED,
    changeFrequency: "monthly",
    priority: r.priority,
  }));
}
