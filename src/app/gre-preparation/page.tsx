import type { Metadata } from "next";

import { ExamPage } from "@/components/sections/inner/exam-page";
import { getExam } from "@/data/exams";
import { greFaqs } from "@/data/faqs";
import { pageMetadata } from "@/lib/seo";

export const metadata: Metadata = pageMetadata({
  title: "GRE Coaching in Pune for MS & PhD Abroad",
  description:
    "GRE preparation in Wakad, Pune: the shorter GRE format explained, a diagnostic test, a personal plan, weekly mocks and expert mentors for MS and PhD admissions.",
  path: "/gre-preparation/",
});

export default function GrePage() {
  return <ExamPage exam={getExam("gre")} faqs={greFaqs} />;
}
