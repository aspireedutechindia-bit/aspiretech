/**
 * Success stories (from the original case study pages — lightly edited for clarity).
 * Each `href` keeps the old WordPress URL so existing links and rankings keep working.
 * Adding a new story: add an object here AND create a route folder with a page.tsx that
 * renders <CaseStudyDetail slug="..." /> (copy src/app/case-study/page.tsx).
 */
import type { ImageRef } from "@/lib/images";

export type CaseStudy = {
  slug: string;
  href: string;
  title: string;
  cardTitle: string;
  student: string;
  profile: string;
  exam: "SAT" | "GRE" | "GMAT";
  service: string;
  timeline: string;
  scoreFrom: number;
  scoreTo: number;
  improvement: string;
  outcome: string;
  summary: string;
  approach: string[];
  story: string[];
  feedback: string;
  image: ImageRef;
};

export const caseStudies: CaseStudy[] = [
  {
    slug: "case-study",
    href: "/case-study/",
    title: "Achieving a top SAT score with targeted strategies and expert support",
    cardTitle: "Tailored coaching",
    student: "Priya Gupta",
    profile: "High school senior",
    exam: "SAT",
    service: "SAT test preparation & personalised coaching",
    timeline: "10-week SAT preparation programme",
    scoreFrom: 1250,
    scoreTo: 1500,
    improvement: "+250 points",
    outcome: "Top 10% of test-takers",
    summary:
      "Personalised coaching and 24/7 support helped Priya raise her SAT score by 250 points, placing her in the top 10% and strengthening her college applications.",
    approach: [
      "Comprehensive diagnostic session",
      "Customised one-on-one coaching plan",
      "Targeted Math, Reading and Writing practice",
      "Weekly mock tests to track progress",
      "On-demand tutoring for doubt clearing",
      "Time-management strategies",
    ],
    story: [
      "We took a personalised approach to Priya's SAT preparation, starting with a comprehensive diagnostic session to assess her strengths and weaknesses. Based on the results, we built a customised plan that combined one-on-one coaching with online resources.",
      "The plan included targeted coaching in Math, Reading and Writing, weekly mock tests to track progress, on-demand tutoring for doubt clarification, and time-management strategies to help Priya handle the exam efficiently. Round-the-clock support and personalised attention gave her the confidence she needed.",
      "After intensive preparation, Priya took the SAT and improved by 250 points — from 1250 to 1500 — placing her in the top 10% of test-takers. She also gained confidence in managing the exam, which made her college applications far more competitive.",
    ],
    feedback:
      "I'll be honest — I was hesitant about spending the money at first. But after seeing my results, I can confidently say it was absolutely worth it. Aspire EduTech didn't just help me prepare for the SAT — they transformed my entire approach to the exam. Their personalised attention, mock tests and strategies helped me improve my score and feel confident during the test. They genuinely care about your success.",
    image: {
      name: "case-priya-sat",
      alt: "Mentor guiding a student through SAT practice on a laptop",
    },
  },
  {
    slug: "case-studies-2",
    href: "/case-studies-2/",
    title: "From struggles to success: how customised coaching helped crack the GRE",
    cardTitle: "Focused coaching",
    student: "Neha Joshi",
    profile: "B.Tech graduate",
    exam: "GRE",
    service: "GRE test preparation & customised coaching",
    timeline: "10-week GRE preparation programme",
    scoreFrom: 310,
    scoreTo: 340,
    improvement: "+30 points",
    outcome: "Top percentile",
    summary:
      "Personalised GRE coaching and 24/7 support helped Neha improve from 310 to 340, placing her in the top percentile and strengthening her MBA applications.",
    approach: [
      "Comprehensive diagnostic test",
      "Tailored Quant and Verbal plan",
      "Focused work on complex math problems",
      "Vocabulary and reading-comprehension drills",
      "Weekly mock tests to build stamina",
      "On-demand tutoring and feedback",
    ],
    story: [
      "We took a highly personalised approach to Neha's GRE preparation, starting with a diagnostic test to assess her strengths and weaknesses. The resulting plan focused on both the Quantitative and Verbal sections.",
      "Coaching concentrated on overcoming her struggles with complex math problems in Quantitative Reasoning and on improving vocabulary and reading comprehension in Verbal Reasoning. Weekly mock tests tracked progress and built stamina, while on-demand tutoring sessions let Neha clarify doubts and get personal feedback. Time-management strategies helped her pace the exam.",
      "She achieved a 30-point improvement — from 310 to 340 — placing her in the top percentile. Beyond the score, Neha developed a deeper understanding of the test, improved her time management and strengthened her MBA applications for top business schools.",
    ],
    feedback:
      "At first, I was sceptical about spending so much on test prep. But the results speak for themselves. Aspire EduTech's personalised approach made a huge difference — not just in my score, but in how confident and calm I felt during the test. The on-demand coaching and tailored strategies made the whole preparation far more manageable. The investment was definitely worth it!",
    image: { name: "case-neha-gre", alt: "Mentor reviewing GRE practice work with a student" },
  },
  {
    slug: "case-studies-3",
    href: "/case-studies-3/",
    title: "Strategic support that lifted a GMAT score by 100 points",
    cardTitle: "Strategic support",
    student: "Rohan Patil",
    profile: "Graduate school aspirant",
    exam: "GMAT",
    service: "GMAT test preparation & customised coaching",
    timeline: "10–12 week GMAT preparation programme",
    scoreFrom: 640,
    scoreTo: 740,
    improvement: "+100 points",
    outcome: "Top percentile",
    summary:
      "A diagnostic test, focused coaching, weekly mocks and 24/7 support helped Rohan raise his GMAT score from 640 to 740 and stand out in his MBA applications.",
    approach: [
      "Comprehensive diagnostic test",
      "Tailored Quant and Verbal plan",
      "Data sufficiency & problem-solving drills",
      "Critical reasoning and reading practice",
      "Weekly exam-condition mock tests",
      "Pacing strategies for the adaptive format",
    ],
    story: [
      "We took a highly personalised approach to Rohan's GMAT preparation, starting with a diagnostic test to assess his strengths and weaknesses. His plan focused on both the Quantitative and Verbal sections.",
      "Coaching gave special attention to data sufficiency and complex problem-solving in Quant, and to critical reasoning and reading comprehension in Verbal. Weekly mock tests simulated the real exam and built endurance; on-demand tutoring gave him one-on-one feedback; and pacing strategies helped him handle the adaptive format under time pressure.",
      "After three months of focused preparation, Rohan improved by 100 points — from 640 to 740 — placing him in the top percentile. He gained a strong command of the exam format and significantly strengthened his MBA applications to top-tier business schools.",
    ],
    feedback:
      "Aspire EduTech completely transformed the way I approached the GMAT. From the very first diagnostic test, their team built a study plan that addressed my exact needs. I had been struggling with data sufficiency and time management, and the Verbal section always felt overwhelming — but the personalised coaching and constant feedback helped me steadily improve. What truly stood out was the 24/7 support. I can confidently say I wouldn't have achieved this without them.",
    image: { name: "case-rohan-gmat", alt: "Mentor coaching a group of students in a classroom" },
  },
];

export const getCaseStudy = (slug: string) => caseStudies.find((c) => c.slug === slug)!;
