/**
 * SAT / GRE / GMAT page content.
 *
 * TODO-review: exam formats were corrected to the current official formats
 * (digital SAT, shorter GRE since Sept 2023, GMAT Focus Edition since 2024).
 * Exam bodies change formats occasionally — re-check collegeboard.org, ets.org/gre
 * and mba.com once a year.
 */

import type { ImageRef } from "@/lib/images";

export type ExamSection = {
  name: string;
  duration: string;
  questions: string;
  focus: string;
};

export type Exam = {
  slug: "sat" | "gre" | "gmat";
  href: string;
  name: string;
  fullName: string;
  heroTitle: string;
  heroText: string;
  cardText: string;
  audience: string;
  overview: string[];
  sections: ExamSection[];
  totalTime: string;
  scoring: { range: string; detail: string };
  facts: { label: string; value: string }[];
  acceptedIn: string[];
  acceptanceText: string;
  whoFor: string[];
  image: ImageRef;
  secondaryImage: ImageRef;
};

export const exams: Exam[] = [
  {
    slug: "sat",
    href: "/sat-preparation/",
    name: "SAT",
    fullName: "Scholastic Assessment Test",
    heroTitle: "SAT Coaching for Study Abroad — Score High, Dream Big",
    heroText:
      "Join Aspire EduTech's expert SAT programme and boost your chances of studying in the USA, Canada, UK and beyond.",
    cardText:
      "The standardised test for undergraduate admissions in the USA and other countries, assessing Reading, Writing and Math.",
    audience: "Undergraduate admissions",
    overview: [
      "The SAT is a standardised exam used by universities and colleges — especially in the United States and Canada — to assess a student's readiness for undergraduate study.",
      "It evaluates the core academic skills of Reading, Writing and Math, helping institutions make informed admission decisions. Since 2024 the SAT is fully digital and section-adaptive: how you perform in the first module of each section shapes the difficulty of the second.",
    ],
    sections: [
      {
        name: "Reading & Writing",
        duration: "64 minutes",
        questions: "54 questions",
        focus: "Grammar, vocabulary in context, comprehension and logical reasoning.",
      },
      {
        name: "Math",
        duration: "70 minutes",
        questions: "44 questions",
        focus:
          "Algebra, advanced math, problem-solving, data analysis and geometry. A calculator is allowed throughout.",
      },
    ],
    totalTime: "2 hours 14 minutes (plus a 10-minute break)",
    scoring: {
      range: "400 – 1600",
      detail: "Each section is scored from 200 to 800; the two combine for your total score.",
    },
    facts: [
      { label: "Format", value: "Digital, adaptive" },
      { label: "Total time", value: "2 h 14 min" },
      { label: "Score range", value: "400 – 1600" },
      { label: "Calculator", value: "Allowed (built-in)" },
    ],
    acceptedIn: ["United States", "Canada", "United Kingdom", "Australia"],
    acceptanceText:
      "The SAT is accepted by thousands of universities across the globe and is a key requirement for many undergraduate programmes abroad. Planning ahead ensures you're ready when deadlines approach.",
    whoFor: [
      "Class 10–12 students planning a bachelor's degree abroad",
      "Students targeting US universities and scholarships",
      "Students who want a strong score to stand out in competitive applications",
    ],
    image: { name: "sat-answer-sheet", alt: "SAT answer sheet with a pencil marking an answer" },
    secondaryImage: {
      name: "sat-mentoring",
      alt: "Aspire mentor discussing an SAT study plan with a student",
    },
  },
  {
    slug: "gre",
    href: "/gre-preparation/",
    name: "GRE",
    fullName: "Graduate Record Examinations",
    heroTitle: "GRE Coaching for Study Abroad — Score High, Dream Big",
    heroText:
      "Join Aspire EduTech's expert GRE programme and boost your chances of a Master's or PhD in the USA, Canada, UK and Europe.",
    cardText:
      "Required by many graduate and PhD programmes abroad. It evaluates verbal, quantitative and analytical writing skills.",
    audience: "Master's, MBA & PhD",
    overview: [
      "The GRE General Test is accepted by thousands of graduate schools worldwide, especially in the USA, Canada, UK and Europe. It is commonly required for admission to Master's, MBA and PhD programmes.",
      "It evaluates Verbal Reasoning, Quantitative Reasoning and Analytical Writing. Since September 2023 the test is shorter — under two hours — with a single essay task.",
    ],
    sections: [
      {
        name: "Analytical Writing",
        duration: "30 minutes",
        questions: "1 task",
        focus: "“Analyze an Issue” essay — assesses critical thinking and clear written argument.",
      },
      {
        name: "Verbal Reasoning",
        duration: "41 minutes",
        questions: "27 questions",
        focus: "Reading comprehension, text completion and sentence equivalence.",
      },
      {
        name: "Quantitative Reasoning",
        duration: "47 minutes",
        questions: "27 questions",
        focus:
          "Arithmetic, algebra, geometry and data analysis. An on-screen calculator is provided.",
      },
    ],
    totalTime: "About 1 hour 58 minutes",
    scoring: {
      range: "260 – 340",
      detail:
        "Verbal and Quantitative are each scored 130–170 and combine for your total. Analytical Writing is reported separately on a 0–6 scale.",
    },
    facts: [
      { label: "Format", value: "Section-adaptive" },
      { label: "Total time", value: "≈ 1 h 58 min" },
      { label: "Score range", value: "260 – 340" },
      { label: "Score validity", value: "5 years" },
    ],
    acceptedIn: ["United States", "Canada", "United Kingdom", "Australia", "Europe"],
    acceptanceText:
      "The GRE is recognised by thousands of graduate and business schools for Master's, MBA and PhD admissions. Planning your GRE early helps align your score with application deadlines and scholarship opportunities.",
    whoFor: [
      "Final-year students and graduates applying for an MS or PhD",
      "Professionals applying to business schools that accept the GRE",
      "Students targeting funded or scholarship-based programmes",
    ],
    image: { name: "gre-student", alt: "Student solving GRE practice questions at a desk" },
    secondaryImage: {
      name: "gre-mentoring",
      alt: "Aspire mentor reviewing GRE progress with a student",
    },
  },
  {
    slug: "gmat",
    href: "/gmat-preparation/",
    name: "GMAT",
    fullName: "Graduate Management Admission Test",
    heroTitle: "GMAT Coaching for Study Abroad — Score High, Dream Big",
    heroText:
      "Join Aspire EduTech's expert GMAT programme and boost your chances at top business schools in the USA, UK, Canada, Europe and beyond.",
    cardText:
      "A globally accepted entrance exam for MBA and business schools, testing quantitative, verbal and data reasoning.",
    audience: "MBA & business schools",
    overview: [
      "The GMAT is a standardised exam used by business schools and management programmes — especially in the United States, Canada, Europe and Asia — to evaluate readiness for graduate-level business education.",
      "The current GMAT Focus Edition has three equally weighted sections: Quantitative Reasoning, Verbal Reasoning and Data Insights. It is used for MBA, MS in Finance and other management programmes.",
    ],
    sections: [
      {
        name: "Quantitative Reasoning",
        duration: "45 minutes",
        questions: "21 questions",
        focus: "Arithmetic and algebra problem solving — without a calculator.",
      },
      {
        name: "Verbal Reasoning",
        duration: "45 minutes",
        questions: "23 questions",
        focus: "Reading comprehension and critical reasoning.",
      },
      {
        name: "Data Insights",
        duration: "45 minutes",
        questions: "20 questions",
        focus:
          "Data sufficiency, multi-source reasoning, table and graphics analysis. An on-screen calculator is provided.",
      },
    ],
    totalTime: "2 hours 15 minutes (plus an optional 10-minute break)",
    scoring: {
      range: "205 – 805",
      detail:
        "All three sections (each scored 60–90) count equally towards your total score. You can choose the order of sections.",
    },
    facts: [
      { label: "Format", value: "Computer-adaptive" },
      { label: "Total time", value: "2 h 15 min" },
      { label: "Score range", value: "205 – 805" },
      { label: "Score validity", value: "5 years" },
    ],
    acceptedIn: ["United States", "Canada", "United Kingdom", "Australia", "Europe"],
    acceptanceText:
      "The GMAT is recognised by thousands of business schools around the world for MBA and graduate management programmes.",
    whoFor: [
      "Graduates and working professionals applying for an MBA",
      "Applicants to MS Finance, Business Analytics and Management programmes",
      "Candidates aiming for scholarships at top business schools",
    ],
    image: { name: "gmat-blocks", alt: "Wooden blocks spelling out GMAT EXAM" },
    secondaryImage: {
      name: "gmat-mentoring",
      alt: "Aspire mentor helping a student plan GMAT preparation",
    },
  },
];

export const getExam = (slug: Exam["slug"]) => exams.find((e) => e.slug === slug)!;

/** How our coaching works — shared across the three exam pages. */
export const coachingFeatures = [
  {
    title: "Diagnostic test",
    text: "We start by measuring where you stand, section by section, to set a realistic target.",
  },
  {
    title: "Personalised study plan",
    text: "A week-by-week plan built around your strengths, weak areas and test date.",
  },
  {
    title: "Experienced mentors",
    text: "Small-group and one-on-one sessions with mentors who know the exam inside out.",
  },
  {
    title: "Mock tests & analysis",
    text: "Weekly full-length mocks with detailed analysis of accuracy, pacing and question types.",
  },
  {
    title: "On-demand doubt clearing",
    text: "Get stuck questions resolved quickly so momentum never stalls.",
  },
  {
    title: "Admission & visa guidance",
    text: "Your score is one step — we also help with applications, SOPs and visas.",
  },
];
