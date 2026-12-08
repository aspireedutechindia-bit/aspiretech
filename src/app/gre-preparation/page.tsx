import type { Metadata } from "next";

import { ExamPage } from "@/components/sections/inner/exam-page";
import { getExam } from "@/data/exams";
import { greFaqs } from "@/data/faqs";
import { pageMetadata } from "@/lib/seo";

export const metadata: Metadata = pageMetadata({
  title: "GRE Coaching in Pune for MS & PhD Abroad",
  description:
    "GRE preparation in Wakad, Pune: the current shorter GRE format explained, diagnostic test, personalised plan, weekly mocks and expert mentors for Master's and PhD admissions abroad.",
  path: "/gre-preparation/",
});

export default function GrePage() {
  return <ExamPage exam={getExam("gre")} faqs={greFaqs} />;
}
