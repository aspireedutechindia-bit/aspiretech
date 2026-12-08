import type { Metadata } from "next";

import { ExamPage } from "@/components/sections/inner/exam-page";
import { getExam } from "@/data/exams";
import { satFaqs } from "@/data/faqs";
import { pageMetadata } from "@/lib/seo";

export const metadata: Metadata = pageMetadata({
  title: "SAT Coaching in Pune for Study Abroad",
  description:
    "Expert SAT coaching in Wakad, Pune: digital SAT format, personalised study plans, weekly mock tests and experienced mentors to help you score high for US, UK and Canadian universities.",
  path: "/sat-preparation/",
});

export default function SatPage() {
  return <ExamPage exam={getExam("sat")} faqs={satFaqs} />;
}
