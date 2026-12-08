/**
 * Study destinations. Exam lists come from the original Study Abroad page.
 * TODO-review: "highlights" and the Europe card are new copy — please check they
 * match the advice you give students.
 */

import type { ImageRef } from "@/lib/images";

export type Country = {
  code: "usa" | "uk" | "canada" | "australia" | "europe";
  name: string;
  /** Short code shown on destination chips. */
  abbr: string;
  tagline: string;
  intro: string;
  highlights: string[];
  exams: { exam: string; note: string }[];
  /** Photo in assets/images (optional — Europe uses an illustrated card). */
  image?: ImageRef;
};

export const countries: Country[] = [
  {
    code: "usa",
    name: "USA",
    abbr: "US",
    tagline: "Study in the land of innovation",
    intro: "World-leading research universities, flexible majors and strong STEM opportunities.",
    highlights: ["Fall & Spring intakes", "Flexible majors", "OPT work options after study"],
    exams: [
      { exam: "SAT / ACT", note: "Undergraduate admissions" },
      { exam: "GRE / GMAT", note: "Graduate and MBA programmes" },
      { exam: "MCAT", note: "Medical schools" },
      { exam: "TOEFL / IELTS", note: "English proficiency" },
    ],
    image: { name: "country-usa", alt: "Statue of Liberty with the New York skyline and US flag" },
  },
  {
    code: "uk",
    name: "UK",
    abbr: "UK",
    tagline: "Home to Oxford & Cambridge",
    intro: "Centuries of academic tradition, with shorter degrees that save time and cost.",
    highlights: [
      "1-year Master's degrees",
      "September & January intakes",
      "Graduate Route work visa",
    ],
    exams: [
      { exam: "UCAT", note: "Medicine and dentistry" },
      { exam: "LNAT", note: "Law at leading universities" },
      { exam: "IELTS / PTE", note: "English proficiency" },
      { exam: "GMAT", note: "Preferred for top MBA programmes" },
    ],
    image: { name: "country-uk", alt: "Big Ben and the Houses of Parliament in London" },
  },
  {
    code: "canada",
    name: "Canada",
    abbr: "CA",
    tagline: "Quality education & residency pathways",
    intro: "Welcoming, safe and affordable, with co-op programmes and post-study work options.",
    highlights: [
      "Co-op & internship programmes",
      "Post-graduation work permit",
      "Sept, Jan & May intakes",
    ],
    exams: [
      { exam: "SAT / ACT", note: "Undergraduate (optional at some universities)" },
      { exam: "GMAT / GRE", note: "Postgraduate and MBA" },
      { exam: "IELTS / TOEFL", note: "English proficiency" },
      { exam: "MCAT", note: "Medical schools" },
    ],
    image: { name: "country-canada", alt: "Vancouver waterfront with a Canadian flag" },
  },
  {
    code: "australia",
    name: "Australia",
    abbr: "AU",
    tagline: "Flexible intakes & global reach",
    intro: "High-quality universities, a great lifestyle and post-study work rights.",
    highlights: [
      "February & July intakes",
      "Post-study work rights",
      "Globally ranked universities",
    ],
    exams: [
      { exam: "IELTS / PTE / TOEFL", note: "English proficiency" },
      { exam: "GMAT / GRE", note: "MBA and MS programmes" },
      { exam: "GAMSAT / MCAT", note: "Medical programmes" },
      { exam: "SAT / ACT", note: "Occasionally for undergraduate" },
    ],
    image: { name: "country-australia", alt: "Sydney Opera House and city skyline at dusk" },
  },
  {
    code: "europe",
    name: "Europe",
    abbr: "EU",
    tagline: "World-class education, accessible fees",
    intro:
      "Germany, Ireland, France, the Netherlands and more — with many English-taught programmes.",
    highlights: [
      "Low or no tuition at many public universities",
      "English-taught programmes",
      "Travel across the Schengen area",
    ],
    exams: [
      { exam: "IELTS / TOEFL", note: "English-taught programmes" },
      { exam: "GRE / GMAT", note: "Selected Master's and MBA programmes" },
      { exam: "Language tests", note: "e.g. German (TestDaF) for some courses" },
    ],
  },
];
