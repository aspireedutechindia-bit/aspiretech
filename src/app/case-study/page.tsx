import type { Metadata } from "next";

import { CaseStudyDetail } from "@/components/sections/inner/case-study-detail";
import { pageMetadata } from "@/lib/seo";

export const metadata: Metadata = pageMetadata({
  title: "Success Story: Priya Gupta — SAT 1250 to 1500",
  description:
    "How personalised SAT coaching helped Priya Gupta improve by 250 points, from 1250 to 1500, and reach the top 10% of test-takers.",
  path: "/case-study/",
});

export default function CaseStudyPage() {
  return <CaseStudyDetail slug="case-study" />;
}
