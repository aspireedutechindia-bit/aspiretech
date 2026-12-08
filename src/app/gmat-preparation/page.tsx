import type { Metadata } from "next";

import { ExamPage } from "@/components/sections/inner/exam-page";
import { getExam } from "@/data/exams";
import { gmatFaqs } from "@/data/faqs";
import { pageMetadata } from "@/lib/seo";

export const metadata: Metadata = pageMetadata({
  title: "GMAT Coaching in Pune for MBA Abroad",
  description:
    "GMAT Focus Edition coaching in Wakad, Pune: Quant, Verbal and Data Insights strategy, weekly mock tests and personalised mentoring for top business schools worldwide.",
  path: "/gmat-preparation/",
});

export default function GmatPage() {
  return <ExamPage exam={getExam("gmat")} faqs={gmatFaqs} />;
}
