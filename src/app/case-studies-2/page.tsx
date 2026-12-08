import type { Metadata } from "next";

import { CaseStudyDetail } from "@/components/sections/inner/case-study-detail";
import { pageMetadata } from "@/lib/seo";

export const metadata: Metadata = pageMetadata({
  title: "Success Story: Neha Joshi — GRE 310 to 340",
  description:
    "How customised GRE coaching helped Neha Joshi improve from 310 to 340 in a 10-week programme and strengthen her MBA applications.",
  path: "/case-studies-2/",
});

export default function CaseStudies2Page() {
  return <CaseStudyDetail slug="case-studies-2" />;
}
