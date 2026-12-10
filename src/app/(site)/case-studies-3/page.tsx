import type { Metadata } from "next";

import { CaseStudyDetail } from "@/components/sections/inner/case-study-detail";
import { pageMetadata } from "@/lib/seo";

export const metadata: Metadata = pageMetadata({
  title: "Success Story: Rohan Patil — GMAT 640 to 740",
  description:
    "How strategic GMAT coaching helped Rohan Patil raise his score by 100 points, from 640 to 740, for top business school applications.",
  path: "/case-studies-3/",
});

export default function CaseStudies3Page() {
  return <CaseStudyDetail slug="case-studies-3" />;
}
