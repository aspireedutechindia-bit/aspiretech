import {
  BookOpenCheck,
  FileCheck2,
  GraduationCap,
  type LucideIcon,
  Plane,
  School,
  Target,
} from "lucide-react";

export type Service = {
  slug: string;
  href: string;
  title: string;
  icon: LucideIcon;
  summary: string;
  highlights: string[];
};

/**
 * Core services (homepage cards, header menu, footer). Admission guidance for colleges in
 * Pune and Mumbai is the main focus; study abroad and test prep are secondary services.
 */
export const services: Service[] = [
  {
    slug: "admission-counselling",
    href: "/admission-counselling/",
    title: "College Admissions",
    icon: School,
    summary:
      "Admission guidance for MBA, engineering, medical and other programmes at top colleges in Pune and Mumbai — for students from across Maharashtra.",
    highlights: [
      "MBA · Engineering · Medical (NEET)",
      "CAP & counselling rounds",
      "Documents & deadlines",
    ],
  },
  {
    slug: "study-abroad",
    href: "/study-abroad/",
    title: "Study Abroad",
    icon: Plane,
    summary:
      "Complete guidance for admission to universities in the USA, UK, Canada, Australia and Europe — from applications to visas.",
    highlights: ["5 destinations", "University shortlisting", "Visa & pre-departure"],
  },
  {
    slug: "test-prep",
    href: "/test-prep/",
    title: "Test Preparation",
    icon: BookOpenCheck,
    summary:
      "Score high on the SAT, GRE and GMAT with expert-led coaching, mock tests and personalised study plans.",
    highlights: ["SAT · GRE · GMAT", "Weekly full-length mocks", "Personalised study plans"],
  },
];

/** "Why choose Aspire" points (homepage + About). */
export const whyChooseUs = [
  {
    icon: GraduationCap,
    title: "20+ years of expertise",
    text: "Over two decades and 5340+ successful admissions — guiding students and families in India and abroad.",
  },
  {
    icon: Target,
    title: "Every student is unique",
    text: "One-on-one counselling and a plan built around your scores, interests, budget and preferred city.",
  },
  {
    icon: FileCheck2,
    title: "End-to-end support",
    text: "From choosing a course to registrations, documents, admission rounds and reporting — one team.",
  },
  {
    icon: Plane,
    title: "Study abroad & test prep too",
    text: "Planning to study overseas? University applications and SAT, GRE and GMAT coaching under the same roof.",
  },
];

/** The student journey (homepage "How it works"). */
export { admissionsOverviewSteps as journeySteps } from "@/data/admissions";

/** The study-abroad journey (Study Abroad page). */
export const studyAbroadSteps = [
  {
    title: "Free counselling",
    text: "A one-on-one session to understand your goals, academic background and career interests.",
  },
  {
    title: "Course & country selection",
    text: "We shortlist the right countries, courses and universities for your profile and budget.",
  },
  {
    title: "Applications",
    text: "SOPs, LORs, essays and documents prepared carefully and submitted on time.",
  },
  {
    title: "Visa & pre-departure",
    text: "Visa filing, interview practice and pre-departure prep so you land with confidence.",
  },
];

/** About page feature lists (from the original About page). */
export const aboutFeatures = [
  "MBA, engineering & medical admission guidance",
  "CAP and counselling-round strategy",
  "Merit & management quota (paid seats) guidance",
  "Certified test prep experts",
  "Personalised counselling",
  "Free first counselling session",
  "SOP, LOR & essay writing help",
  "High success & scholarship rate",
  "5340+ successful admissions",
  "Global university network",
  "End-to-end visa support",
  "IELTS, SAT & GRE coaching available",
  "Transparent & ethical guidance",
];

export const aboutSteps = [
  {
    title: "Book a free counselling session",
    text: "Reach out online or visit our Wakad office to schedule a one-on-one session. We'll understand your goals, academic background and career interests.",
  },
  {
    title: "Get personalised guidance",
    text: "Our counsellors help you shortlist the right courses and colleges — in Pune and Mumbai or abroad — and assist with registrations, documents and applications.",
  },
  {
    title: "Secure your admission",
    text: "We stay with you through every admission round — and, if you're going abroad, through the visa process and pre-departure preparation — until you join your college.",
  },
];

export const values = [
  {
    title: "Student first",
    text: "Advice is shaped around your goals, profile and budget — what is right for you.",
  },
  {
    title: "Transparency",
    text: "Clear timelines, honest assessments and ethical guidance at every step.",
  },
  {
    title: "Excellence",
    text: "Certified mentors, proven methods and careful attention to every application.",
  },
  {
    title: "Care",
    text: "We stay with you and your family from the first question to your first day at college.",
  },
];

/* ---------------- Test prep overview page ---------------- */

export const testPrepProcess = [
  {
    title: "Free assessment & counselling",
    text: "Begin with a diagnostic assessment of your current level and goals. Our counsellors help you choose the right exam and build a tailored plan from day one.",
  },
  {
    title: "Customised learning roadmap",
    text: "Targeted coaching on your weak areas, on-demand doubt clearing and weekly mock tests that track your progress and build stamina.",
  },
  {
    title: "Final revision & mock drill",
    text: "Intensive revision and full-length mocks that simulate real test conditions, with expert feedback and score-boosting strategies before exam day.",
  },
];

export const testPrepWhy = [
  {
    title: "Expert trainers with proven results",
    text: "Experienced trainers with in-depth knowledge of each exam, sharing strategies that have helped many students achieve top scores.",
  },
  {
    title: "Personalised study plans",
    text: "Plans built around your strengths, weaknesses and target score, so every hour of preparation counts.",
  },
  {
    title: "Global guidance for overseas exams",
    text: "Preparation for the test and the admissions process together — wherever you plan to study.",
  },
];

export const examTips = [
  "Know the test format thoroughly",
  "Create a realistic study plan",
  "Use official materials first",
  "Take full-length practice tests",
  "Track your progress",
  "Strengthen your vocabulary",
  "Master time management",
  "Review mistakes — don't just practise",
  "Focus on reading comprehension",
  "Join a study group or course if needed",
];

/* ---------------- Study abroad page ---------------- */

export const courses = [
  {
    title: "Engineering",
    text: "Civil, mechanical, electrical and computer engineering at leading universities worldwide.",
  },
  {
    title: "MBA / Business",
    text: "Globally ranked MBA and business programmes in management, finance and entrepreneurship.",
  },
  {
    title: "Medicine & Health Sciences",
    text: "MBBS, nursing, public health and biomedical sciences across leading institutions.",
  },
  {
    title: "Law & Humanities",
    text: "Law, sociology, international relations and more — for critical thinkers who want impact.",
  },
  {
    title: "Design & Architecture",
    text: "Graphic design, fashion, UX/UI and architectural design at innovative global schools.",
  },
  {
    title: "Computer Science & IT",
    text: "Software development, AI, cybersecurity, data science and information systems.",
  },
];

export const studyAbroadIncluded = [
  "Country, course and university shortlisting",
  "Entrance and English test planning",
  "Application, SOP and LOR support",
  "Scholarship and budget planning",
  "Student visa filing and mock interviews",
  "Pre-departure and accommodation guidance",
];
