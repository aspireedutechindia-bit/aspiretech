/**
 * FAQ content. Every set is also emitted as FAQPage structured data for Google.
 * TODO-review: answers marked as new copy were written for the redesign — please check
 * they match how you work (fees, timelines, etc.).
 */
export type Faq = { q: string; a: string };

/** Homepage (new copy, TODO-review). */
export const homeFaqs: Faq[] = [
  {
    q: "Is the first counselling session really free?",
    a: "Yes. Your first counselling session is completely free and there is no obligation. We'll understand your goals, review your scores and suggest the right next steps — no fees, no pressure, just honest advice.",
  },
  {
    q: "Which courses do you help with?",
    a: "Admission guidance for MBA/MMS, engineering (JEE Main / MHT-CET), medical courses through NEET, and other programmes such as pharmacy, law, BBA/BCA, nursing and architecture — mainly at colleges in Pune and Mumbai. We also guide students who plan to study abroad.",
  },
  {
    q: "I'm not from Pune. Can you still help me?",
    a: "Yes — supporting students from cities across Maharashtra is our main focus. Counselling, shortlisting, form filling and admission rounds can be handled over phone and WhatsApp, and you're welcome to visit our Wakad office whenever you're in Pune.",
  },
  {
    q: "What is CAP?",
    a: "CAP (Centralised Admission Process) is how Maharashtra's State CET Cell fills seats in professional courses such as engineering, MBA/MMS and pharmacy. You register, verify your documents and submit an option form listing colleges in order of preference; seats are then allotted on merit over several rounds.",
  },
  {
    q: "When should I contact you?",
    a: "Ideally before you register for your entrance exams, because many deadlines come months before the admission rounds. If your results are already out, contact us straight away — admission rounds move quickly.",
  },
  {
    q: "Do you help with documents and verification?",
    a: "Yes. We give you a clear checklist — mark sheets, scorecards, domicile, category and income certificates where applicable — and help you get everything ready before each deadline.",
  },
  {
    q: "Do you guarantee admission?",
    a: "No one can honestly guarantee a seat — allotments depend on your score, category and the competition each year. What we do is make sure your choices, forms and deadlines give you the best realistic chance.",
  },
  {
    q: "Do you still help with study abroad and test prep?",
    a: "Yes. Study abroad counselling and SAT, GRE and GMAT coaching remain part of what we do — see our Study Abroad and Test Prep pages.",
  },
];

/** Admission guidance overview (/admission-counselling/) — new copy, TODO-review. */
export const admissionFaqs: Faq[] = [
  {
    q: "Do you coach for JEE, NEET or MBA entrance exams?",
    a: "No — for these courses we provide admission guidance: choosing courses and colleges, registrations, documents and every admission round. (We do offer coaching for SAT, GRE and GMAT.)",
  },
  {
    q: "Which colleges do you help with?",
    a: "We focus on colleges in Pune and Mumbai — government, aided, private and university-run — and shortlist the ones that fit your score, course, budget and preferences. You can browse our lists of MBA, law and engineering colleges on the Colleges page and apply online.",
  },
  homeFaqs[2]!,
  homeFaqs[3]!,
  {
    q: "Is there a fee for counselling?",
    a: "Your first counselling session is free. After that we'll recommend a guidance plan based on your course and needs, and explain the fee upfront.",
  },
  homeFaqs[6]!,
];

/** Test prep overview (new copy, TODO-review). */
export const testPrepFaqs: Faq[] = [
  {
    q: "Which exams do you coach for?",
    a: "Our core programmes are SAT, GRE and GMAT. We also offer coaching for IELTS and guidance for other entrance exams such as NEET PG — ask us about your exam.",
  },
  {
    q: "Do you offer a free assessment?",
    a: "Yes. Every student starts with a free assessment and counselling session so we can recommend the right exam, target score and study plan.",
  },
  {
    q: "How many mock tests will I take?",
    a: "Mock tests are weekly in most programmes, with detailed analysis after each one so you know exactly what to work on next.",
  },
  {
    q: "How long does preparation take?",
    a: "Most courses run 6 to 12 weeks, depending on the exam, your starting level and your target score.",
  },
];

const examFaqs = (exam: string, extra: Faq[]): Faq[] => [
  {
    q: `How long does ${exam} preparation take at Aspire?`,
    a: "Most students prepare for 6 to 12 weeks, depending on their starting level and target score. We set your timeline after a diagnostic test.",
  },
  {
    q: `Do you provide ${exam} mock tests?`,
    a: "Yes — weekly full-length mock tests in exam-like conditions, followed by detailed analysis of accuracy, timing and question types.",
  },
  ...extra,
  {
    q: "Will you also help with university applications?",
    a: "Yes. Test prep is one part of our end-to-end support — we also help with shortlisting, SOPs, applications and visas.",
  },
];

export const satFaqs = examFaqs("SAT", [
  {
    q: "What is a good SAT score?",
    a: "It depends on the universities you're targeting. Competitive US universities often look for 1400+, while many good universities admit students in the 1200–1400 range. We'll set a target based on your shortlist.",
  },
  {
    q: "How many times can I take the SAT?",
    a: "There's no official limit, and many universities consider your best score (superscoring). We usually plan for one or two attempts.",
  },
]);

export const greFaqs = examFaqs("GRE", [
  {
    q: "What is a good GRE score?",
    a: "Targets vary by programme. Many strong MS programmes look for 310–320+, and top programmes often expect 325+. We'll set your target based on your university shortlist.",
  },
  {
    q: "How long is a GRE score valid?",
    a: "GRE scores are valid for five years from the test date.",
  },
]);

export const gmatFaqs = examFaqs("GMAT", [
  {
    q: "What is a good GMAT Focus score?",
    a: "On the GMAT Focus Edition (205–805), scores of 645+ are competitive for many good MBA programmes, and top schools often see averages of 655–705+. We'll set a target based on your shortlist.",
  },
  {
    q: "Should I take the GMAT or the GRE for an MBA?",
    a: "Most business schools accept both. We'll help you choose based on your strengths and the programmes you're targeting.",
  },
]);

/** Study abroad (new copy, TODO-review). */
export const studyAbroadFaqs: Faq[] = [
  {
    q: "Which country is best for me?",
    a: "It depends on your course, budget, career plans and preferences such as post-study work options. In your free counselling session we compare countries side by side for your profile.",
  },
  {
    q: "Can I apply to more than one country?",
    a: "Yes. Many of our students apply to two or three countries at once, and we plan applications so deadlines and documents don't clash.",
  },
  {
    q: "Do I need IELTS or TOEFL?",
    a: "Most universities require an English test such as IELTS, TOEFL or PTE. Some accept alternatives — we'll confirm requirements for each university on your list.",
  },
  {
    q: "Do you help with the student visa?",
    a: "Yes. We help you organise financial and visa documents, prepare for visa interviews and get ready for departure.",
  },
];
