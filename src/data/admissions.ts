/**
 * Admission guidance in Maharashtra — the programme pages (MBA, engineering, medical, other)
 * and the overview at /admission-counselling/.
 *
 * Aspire provides admission GUIDANCE only (no entrance-exam coaching) and does not name or
 * claim partnerships with specific colleges.
 *
 * TODO-review: exam names, eligibility rules and the typical timelines below follow the usual
 * State CET Cell / NTA / MCC pattern, but rules and dates change every year — please check
 * them before launch and once a year after that.
 */
import {
  BriefcaseBusiness,
  Cog,
  GraduationCap,
  type LucideIcon,
  Presentation,
  Scale,
  Stethoscope,
} from "lucide-react";

import type { KeyFact } from "@/components/sections/inner/quick-answer";
import type { Faq } from "@/data/faqs";
import type { ImageRef } from "@/lib/images";

export type Step = { title: string; text: string };
export type TimelineItem = { when: string; what: string };
export type Course = { title: string; text: string };

export type Programme = {
  slug: string;
  href: string;
  /** Short name for menus and cards. */
  label: string;
  /** Page heading. */
  title: string;
  icon: LucideIcon;
  /** Entrance exams / counselling processes involved (chips). */
  exams: string[];
  /** One or two sentences for cards. */
  summary: string;
  seo: { title: string; description: string };
  heroIntro: string;
  /** Answer-first block under the hero (40–80 words), with key facts and a review date. */
  quick?: { answer: string; facts: KeyFact[]; reviewed: string };
  /** Question-style heading for the overview, e.g. "How does MBA admission work in Maharashtra?". */
  overviewTitle?: string;
  overview: string[];
  /** Courses covered (shown as cards; optional). */
  courses?: Course[];
  eligibility: string[];
  steps: Step[];
  timeline: TimelineItem[];
  included: string[];
  audience: string[];
  faqs: Faq[];
  image: ImageRef;
};

const sharedFaqs: Faq[] = [
  {
    q: "Can you help with management quota admission?",
    a: "Yes. Private and unaided colleges may fill a share of seats at institute level (management quota or paid seats), as government rules allow. We explain the options and fees transparently and help you apply through the college's legal process — alongside the merit rounds.",
  },
  {
    q: "I live outside Pune. Can you still guide me?",
    a: "Yes. Most of the process — counselling, shortlisting, form filling and admission rounds — can be handled over phone and WhatsApp, and you're welcome to visit our Wakad office whenever you're in Pune.",
  },
  {
    q: "Do you guarantee admission?",
    a: "We don't make fake promises. Seats depend on your score, category, budget and each year's competition. What we do is work with accountability — a realistic college list across merit and management quota options, and forms and deadlines handled so you get the best possible chance.",
  },
];

export const programmes: Programme[] = [
  {
    slug: "mba-admission",
    href: "/mba-admission/",
    label: "MBA / MMS",
    title: "MBA & MMS admissions in Pune and Mumbai",
    icon: BriefcaseBusiness,
    exams: ["MAH-MBA/MMS CET", "CAT", "CMAT", "CAP rounds"],
    summary:
      "From choosing your entrance exams to Maharashtra CAP rounds and final reporting — guidance for MBA and MMS admissions at top colleges in Pune and Mumbai.",
    seo: {
      title: "MBA / MMS Admission Guidance — Pune & Mumbai",
      description:
        "MBA and MMS admission guidance for top colleges in Pune and Mumbai — MAH-CET, CAT and CMAT, CAP rounds, institute rounds and management quota. Free first meet.",
    },
    heroIntro:
      "Your entrance score is only half the story. We help you choose the right colleges in Pune and Mumbai, handle every registration and make smart decisions in each CAP round.",
    quick: {
      answer:
        "MBA and MMS admission in Maharashtra is mainly through the State CET Cell's CAP rounds, using MAH-MBA/MMS CET scores or other accepted tests such as CAT and CMAT. You need a bachelor's degree in any discipline, usually with 50% marks (45% for reserved categories of Maharashtra). Many private universities run their own tests, and private unaided colleges may fill some seats at institute level (management quota).",
      facts: [
        { label: "Entrance exams", value: "MAH-MBA/MMS CET · CAT · CMAT" },
        { label: "Main process", value: "State CET Cell CAP rounds" },
        { label: "Eligibility", value: "Any bachelor's degree, usually 50%" },
        { label: "Other routes", value: "Private-university tests · institute-level quota" },
        { label: "MBA vs MMS", value: "Same CAP process; MMS is the Mumbai University name" },
        { label: "Typical year", value: "CET Mar–Apr · CAP rounds Jul–Sep" },
      ],
      reviewed: "2026-12-14",
    },
    overviewTitle: "How does MBA admission work in Maharashtra?",
    overview: [
      "Most MBA and MMS seats in Maharashtra are filled through the Centralised Admission Process (CAP) run by the State CET Cell, using MAH-MBA/MMS CET scores and other accepted national tests such as CAT and CMAT. Many private universities also run their own entrance tests and admission processes.",
      "With dozens of colleges, several rounds and strict deadlines, small mistakes — a missed registration or a poorly ordered preference list — can cost you a good seat. We plan each step with you.",
    ],
    eligibility: [
      "A bachelor's degree in any discipline with the minimum marks set by the State CET Cell (usually 50%; 45% for reserved categories of Maharashtra).",
      "A valid score in MAH-MBA/MMS CET or another accepted entrance test.",
      "Final-year students can usually apply, provided they complete their degree by the date the CET Cell sets.",
    ],
    steps: [
      {
        title: "Score & profile review",
        text: "We look at your scores, academics, budget and preferred city to set realistic targets.",
      },
      {
        title: "College shortlist",
        text: "Pune and Mumbai colleges that fit your score, specialisation and fees, using previous years' cut-offs.",
      },
      {
        title: "Registrations & documents",
        text: "CET Cell registration, document upload and verification, and private-university applications — on time.",
      },
      {
        title: "CAP rounds",
        text: "A carefully ordered preference list for each round, and advice on whether to accept a seat or aim higher.",
      },
      {
        title: "Admission",
        text: "Reporting to the allotted college, fee payment and confirming your admission.",
      },
    ],
    timeline: [
      { when: "Jan – Feb", what: "Registration for MAH-MBA/MMS CET" },
      { when: "Mar – Apr", what: "Entrance exams (MAH-CET; CAT is held earlier, in November)" },
      { when: "May – Jun", what: "Results and CAP registration" },
      { when: "Jul – Sep", what: "CAP rounds, institute-level rounds and reporting" },
    ],
    included: [
      "Score and profile assessment",
      "College shortlist for Pune and Mumbai",
      "Exam and deadline calendar",
      "Registration and document checklist",
      "CAP preference-list strategy",
      "Round-by-round guidance",
      "Private-university application guidance",
      "Help comparing fees, specialisations and location",
    ],
    audience: [
      "Final-year graduates planning an MBA or MMS",
      "Working professionals returning to study",
      "Students from across Maharashtra aiming for Pune or Mumbai B-schools",
      "Parents who want a clear, well-planned process",
    ],
    faqs: [
      {
        q: "Which exams are accepted for MBA admissions in Maharashtra?",
        a: "For the state's CAP rounds, MAH-MBA/MMS CET is the main exam, and scores from other national tests such as CAT and CMAT are also accepted. Private universities often use their own tests. We'll tell you exactly which ones match your shortlist.",
      },
      {
        q: "What is the difference between MBA and MMS?",
        a: "Both are two-year management master's programmes filled through the same CAP process. MMS (Master of Management Studies) is the name used by colleges affiliated to the University of Mumbai; the content and career outcomes are broadly similar.",
      },
      ...sharedFaqs,
    ],
    image: {
      name: "gmat-mentoring",
      alt: "A counsellor and a student reviewing options together on a laptop",
    },
  },
  {
    slug: "engineering-admission",
    href: "/engineering-admission/",
    label: "Engineering",
    title: "Engineering admissions (B.E. / B.Tech)",
    icon: Cog,
    exams: ["MHT-CET", "JEE Main", "CAP rounds", "JoSAA"],
    summary:
      "Using your MHT-CET or JEE Main score to find the right college and branch in Pune and Mumbai — with guidance through every CAP and JoSAA round.",
    seo: {
      title: "Engineering Admission — MHT-CET, JEE & CAP",
      description:
        "Engineering admission guidance in Pune and Mumbai — MHT-CET and JEE Main, CAP and JoSAA rounds, management quota and documents. Free first advisory meet.",
    },
    heroIntro:
      "Hundreds of colleges, dozens of branches and cut-offs that change every round. We help you build the right option form and make confident choices at each step.",
    quick: {
      answer:
        "Engineering (B.E./B.Tech) admission in Maharashtra is mainly through the State CET Cell's CAP rounds. State-quota seats use your MHT-CET (PCM) score, and a share of seats in many colleges is open to students from across India on JEE Main. Strong JEE Main ranks can also join JoSAA counselling for NITs and IIITs. Private unaided colleges may fill some seats at institute level (management quota).",
      facts: [
        { label: "Entrance exams", value: "MHT-CET (PCM) · JEE Main" },
        { label: "Main process", value: "State CET Cell CAP rounds" },
        { label: "NITs & IIITs", value: "JoSAA counselling on JEE Main rank" },
        { label: "Other route", value: "Institute-level (management) quota in private colleges" },
        { label: "Eligibility", value: "Class 12 with Physics & Maths, usually 45%" },
        { label: "Typical year", value: "Exams Jan–May · CAP rounds Jul–Sep" },
      ],
      reviewed: "2026-12-14",
    },
    overviewTitle: "How does engineering admission work in Maharashtra?",
    overview: [
      "In Maharashtra, most B.E./B.Tech seats are filled through the State CET Cell's CAP rounds. State-quota seats use MHT-CET (PCM) merit, while a share of seats in many colleges is open to students from across India on the basis of JEE Main. Students with strong JEE Main ranks can also take part in JoSAA counselling for NITs, IIITs and other centrally funded institutes.",
      "Choosing between a better college and a preferred branch, ordering hundreds of options and deciding what to do after each allotment is where most families need help.",
    ],
    eligibility: [
      "Class 12 (HSC) or equivalent with Physics and Mathematics plus one of the allowed science or technical subjects, with the minimum marks the State CET Cell sets (usually 45%; 40% for reserved categories of Maharashtra).",
      "A valid MHT-CET (PCM) score for state-quota seats, or a JEE Main score for all-India seats.",
      "Maharashtra domicile for most state-quota seats (other candidate types have their own rules).",
    ],
    steps: [
      {
        title: "Score & preference review",
        text: "We understand your scores, preferred branches, cities and budget.",
      },
      {
        title: "College & branch shortlist",
        text: "A realistic list of Pune and Mumbai colleges and branches, based on previous rounds' cut-offs.",
      },
      {
        title: "CAP registration",
        text: "Online registration, document upload and verification, with nothing missed.",
      },
      {
        title: "Option form & rounds",
        text: "A well-ordered option form for each round, and clear advice after every allotment.",
      },
      {
        title: "Reporting",
        text: "Reporting to the allotted college, fee payment and confirming your seat.",
      },
    ],
    timeline: [
      { when: "Jan & Apr", what: "JEE Main sessions" },
      { when: "Apr – May", what: "MHT-CET exam" },
      { when: "Jun – Jul", what: "Results, CAP registration and JoSAA rounds" },
      { when: "Jul – Sep", what: "CAP rounds, institute-level rounds and reporting" },
    ],
    included: [
      "Score and preference assessment",
      "College and branch shortlist",
      "Cut-off analysis from previous rounds",
      "CAP registration and document checklist",
      "Option-form strategy for every round",
      "JoSAA guidance for eligible students",
      "Advice after each allotment",
      "Help comparing fees, location and branch",
    ],
    audience: [
      "Class 12 students who have taken MHT-CET or JEE Main",
      "Students from other cities aiming for Pune or Mumbai colleges",
      "Families unsure how CAP rounds and option forms work",
      "Students who want a second opinion on their option form",
    ],
    faqs: [
      {
        q: "Can I get admission in Maharashtra with only a JEE Main score?",
        a: "Yes, for all-India seats in Maharashtra colleges and through JoSAA counselling. State-quota seats need an MHT-CET score, which is why most students from Maharashtra take both exams.",
      },
      {
        q: "What happens in the CAP rounds?",
        a: "You fill an option form listing colleges and branches in order of preference. Seats are allotted on merit, round by round; after each allotment you decide whether to accept it or try for a better option in the next round. A well-ordered option form makes a big difference.",
      },
      {
        q: "Should I choose the better college or the branch I want?",
        a: "It depends on your goals and the gap between the options. We compare colleges and branches with you — looking at curriculum, location, fees and your interests — so the choice is yours and well informed.",
      },
      ...sharedFaqs,
    ],
    image: {
      name: "gre-student",
      alt: "A student working through papers at a table",
    },
  },
  {
    slug: "medical-admission",
    href: "/medical-admission/",
    label: "Medical (NEET)",
    title: "Medical admissions through NEET",
    icon: Stethoscope,
    exams: ["NEET-UG", "All India Quota", "State quota", "MBBS · BDS · AYUSH"],
    summary:
      "Admission guidance for MBBS, BDS, BAMS, BHMS and related courses through NEET-UG — state-quota and all-India counselling, step by step.",
    seo: {
      title: "NEET Admission Guidance — MBBS, BDS & AYUSH",
      description:
        "NEET-UG admission guidance for MBBS, BDS and AYUSH — state and all-India counselling, private and deemed colleges, management and NRI quota. Free first meet.",
    },
    heroIntro:
      "Two counselling processes, several rounds and rules that change every year. We help you understand your options and make the right choice in each round.",
    quick: {
      answer:
        "Admission to MBBS, BDS and AYUSH courses (BAMS, BHMS, BUMS) is based on NEET-UG. 15% of seats in government medical colleges, and deemed-university seats, are filled through national counselling — MCC for MBBS/BDS and AACCC for AYUSH. State-quota seats and private-college seats in Maharashtra go through state counselling. Every seat needs a NEET score, and most students register for both processes.",
      facts: [
        { label: "Entrance exam", value: "NEET-UG (needed for every seat)" },
        { label: "National counselling", value: "MCC (MBBS/BDS) · AACCC (AYUSH)" },
        { label: "State counselling", value: "Maharashtra state quota & private colleges" },
        { label: "Courses", value: "MBBS · BDS · BAMS · BHMS · BUMS" },
        { label: "Eligibility", value: "Class 12 PCB + English, NEET qualifying percentile" },
        { label: "Typical year", value: "NEET in May · counselling Jul–Oct" },
      ],
      reviewed: "2026-12-14",
    },
    overviewTitle: "How does NEET medical admission work?",
    overview: [
      "Admission to MBBS, BDS and AYUSH courses (BAMS, BHMS, BUMS) is based on NEET-UG. Seats are filled through separate counselling processes: All India Quota and deemed-university seats nationally (MCC for MBBS/BDS, AACCC for AYUSH courses), and state-quota and private-college seats through Maharashtra's state counselling.",
      "Each process has its own registration, fees, rounds and rules — and most students take part in more than one. We help you keep track of everything and choose well at each step.",
    ],
    courses: [
      { title: "MBBS", text: "Bachelor of Medicine and Bachelor of Surgery." },
      { title: "BDS", text: "Bachelor of Dental Surgery." },
      { title: "BAMS", text: "Ayurvedic medicine and surgery." },
      { title: "BHMS", text: "Homoeopathic medicine and surgery." },
      { title: "BUMS", text: "Unani medicine and surgery." },
      { title: "Allied courses", text: "Physiotherapy and other NEET-based courses — ask us." },
    ],
    eligibility: [
      "Class 12 with Physics, Chemistry, Biology/Biotechnology and English, with the minimum marks required under NMC rules.",
      "A NEET-UG score at or above the qualifying percentile for your category.",
      "Maharashtra domicile for most state-quota seats.",
    ],
    steps: [
      {
        title: "Score & rank review",
        text: "We understand your NEET score, category, budget and preferred courses.",
      },
      {
        title: "College & course shortlist",
        text: "Government, private and deemed options that are realistic for your rank.",
      },
      {
        title: "Counselling registrations",
        text: "All India and state counselling registrations, fees and documents — on time.",
      },
      {
        title: "Choice filling & rounds",
        text: "A well-ordered choice list for each round, and clear advice after every allotment.",
      },
      {
        title: "Reporting",
        text: "Reporting to the allotted college and completing your admission.",
      },
    ],
    timeline: [
      { when: "Feb – Mar", what: "NEET-UG registration" },
      { when: "May", what: "NEET-UG exam" },
      { when: "Jun", what: "Results" },
      { when: "Jul – Oct", what: "All India and state counselling rounds" },
    ],
    included: [
      "Score, rank and category assessment",
      "College and course shortlist",
      "All India Quota and state counselling guidance",
      "Registration, fee and document checklist",
      "Choice-filling strategy for every round",
      "Advice after each allotment",
      "Help comparing fees and bond conditions",
      "Guidance for AYUSH and allied courses",
    ],
    audience: [
      "Students who have taken NEET-UG",
      "Families from across Maharashtra planning medical admission",
      "Students weighing MBBS, BDS and AYUSH options",
      "Anyone confused by multiple counselling processes",
    ],
    faqs: [
      {
        q: "What is the difference between All India Quota and state quota?",
        a: "15% of seats in government medical colleges are filled through All India Quota counselling, open to students from every state. The remaining 85% are state-quota seats, mostly for Maharashtra-domicile students, and seats in private colleges are also filled through state counselling.",
      },
      {
        q: "Can I take part in both national and state counselling?",
        a: "Yes — most eligible students register for both. The rules on holding seats, upgrading and refundable deposits differ between processes and change from year to year, so we explain the current rules before each round.",
      },
      ...sharedFaqs,
    ],
    image: {
      name: "test-prep-study",
      alt: "A student studying with a stack of books",
    },
  },
  {
    slug: "law-admission",
    href: "/law-admission/",
    label: "Law (LLB)",
    title: "Law admissions: 5-year and 3-year LLB",
    icon: Scale,
    exams: ["CLAT", "MAH-LLB 5-year CET", "MAH-LLB 3-year CET", "CAP rounds"],
    summary:
      "BA LLB, BBA LLB and 3-year LLB admission in Pune, Mumbai and at national law universities — CLAT, MAH-LLB CET and CAP rounds, step by step.",
    seo: {
      title: "Law Admission — CLAT, MAH-LLB CET & CAP Rounds",
      description:
        "LLB admission guidance in Pune and Mumbai: 5-year BA/BBA LLB and 3-year LLB through CLAT, MAH-LLB CET and CAP rounds, private universities and documents.",
    },
    heroIntro:
      "National law universities, state CAP seats and private universities each have their own test and process. We help you pick the right exams, colleges and rounds for your goals.",
    quick: {
      answer:
        "Law admission in India has two main tracks. The 5-year integrated LLB (BA LLB, BBA LLB) needs Class 12 and an entrance test: CLAT for most national law universities, MAH-LLB 5-year CET for Maharashtra's CAP seats, or a university's own test. The 3-year LLB needs a degree and, in Maharashtra, the MAH-LLB 3-year CET followed by CAP rounds.",
      facts: [
        { label: "5-year LLB", value: "After Class 12 — BA LLB, BBA LLB" },
        { label: "3-year LLB", value: "After graduation" },
        { label: "National law universities", value: "CLAT (AILET for NLU Delhi)" },
        { label: "Maharashtra seats", value: "MAH-LLB CET + CAP rounds" },
        { label: "2027 state CETs", value: "5-yr: 28–29 Mar, 24 May · 3-yr: 4–5 May" },
        { label: "Private universities", value: "Own tests or accepted scores" },
      ],
      reviewed: "2026-12-14",
    },
    overviewTitle: "How does law admission work in Maharashtra?",
    overview: [
      "Seats in Maharashtra's law colleges are filled mainly through the State CET Cell's CAP rounds — MAH-LLB 5-year CET for integrated courses after Class 12, and MAH-LLB 3-year CET for the LLB after graduation. For 2027 the 5-year CET has two attempts (28–29 March and 24 May, tentative) and the 3-year CET is on 4–5 May.",
      "The national law universities, including the three in Maharashtra (Mumbai, Nagpur and Chh. Sambhajinagar), admit through CLAT, run by the Consortium of NLUs and usually held in December for the following year. Private universities often use their own tests — for example SLAT for Symbiosis law schools.",
    ],
    eligibility: [
      "5-year LLB: Class 12 (any stream) with the minimum marks set by the admission authority — usually 45%, lower for reserved categories.",
      "3-year LLB: a bachelor's degree in any discipline, usually with 45% marks (lower for reserved categories).",
      "A valid score in CLAT, MAH-LLB CET or the university's own test, as the college requires.",
    ],
    steps: [
      {
        title: "Goal & exam plan",
        text: "5-year or 3-year LLB, national law university or state college — and the right tests for each.",
      },
      {
        title: "College shortlist",
        text: "Law colleges in Pune, Mumbai and the NLUs that fit your score, budget and city.",
      },
      {
        title: "Registrations",
        text: "CET Cell, CLAT counselling and university applications — documents and deadlines handled.",
      },
      {
        title: "CAP & counselling rounds",
        text: "A well-ordered preference list for each round, and advice after every allotment.",
      },
      { title: "Admission", text: "Reporting, fee payment and confirming your seat." },
    ],
    timeline: [
      { when: "Mar – May", what: "MAH-LLB 5-year and 3-year CETs (2027 dates announced)" },
      { when: "Jun – Jul", what: "Results and CAP registration" },
      { when: "Jul – Sep", what: "CAP rounds, institute-level rounds and reporting" },
      { when: "Dec", what: "CLAT for the following year's NLU admission" },
    ],
    included: [
      "Course and career guidance (5-year vs 3-year LLB)",
      "Entrance-test plan: CLAT, MAH-LLB CET, university tests",
      "College shortlist for Pune, Mumbai and the NLUs",
      "Registration and document checklist",
      "CAP preference-list strategy",
      "Round-by-round guidance",
      "Private-university application guidance",
      "Help comparing fees and location",
    ],
    audience: [
      "Class 12 students considering BA LLB or BBA LLB",
      "Graduates planning a 3-year LLB",
      "Students from across Maharashtra aiming for Pune or Mumbai law colleges",
      "Parents who want a clear, honest plan",
    ],
    faqs: [
      {
        q: "Is CLAT needed for law colleges in Maharashtra?",
        a: "Only for the national law universities and colleges that accept CLAT. Most other law colleges in Maharashtra admit through MAH-LLB CET and CAP rounds, and private universities often run their own tests.",
      },
      {
        q: "Which is better: a 5-year or a 3-year LLB?",
        a: "The 5-year LLB suits students who are sure about law after Class 12 and saves a year overall. The 3-year LLB suits graduates who decide on law later. Both lead to the same LLB qualification to practise.",
      },
      ...sharedFaqs,
    ],
    image: {
      name: "team-discussion",
      alt: "Students and a mentor discussing law college options around a table",
    },
  },
  {
    slug: "bba-admission",
    href: "/bba-admission/",
    label: "BBA / BMS / BCA",
    title: "BBA, BMS and BCA admissions",
    icon: Presentation,
    exams: ["MAH-BBA/BCA CET", "SET", "NPAT", "CUET-UG"],
    summary:
      "BBA, BMS, BBM and BCA admission in Pune and Mumbai — the state CET and CAP rounds, private-university tests and documents.",
    seo: {
      title: "BBA, BMS & BCA Admission — CET & University Tests",
      description:
        "BBA, BMS and BCA admission guidance in Pune and Mumbai: MAH-BBA/BCA CET and CAP rounds, private-university tests such as SET and NPAT, eligibility and documents.",
    },
    heroIntro:
      "A state CET, several private-university tests and different deadlines for each. We help you choose the right tests and colleges and handle every round.",
    quick: {
      answer:
        "In Maharashtra, BBA, BMS, BBM and BCA seats in colleges under the state process are filled through the MAH-BBA/BCA/BMS/BBM CET and CAP rounds; for 2027 the CET has two attempts, on 28–30 April and 27–28 May (tentative). Many private universities run their own tests instead — such as SET for Symbiosis and NPAT for NMIMS — and some central universities use CUET-UG.",
      facts: [
        { label: "Courses", value: "BBA · BMS · BBM · BCA" },
        { label: "State exam", value: "MAH-BBA/BCA/BMS/BBM CET" },
        { label: "2027 CET", value: "28–30 Apr · 27–28 May (tentative)" },
        { label: "Private universities", value: "Own tests, e.g. SET, NPAT" },
        { label: "Eligibility", value: "Class 12, any stream" },
        { label: "Rounds", value: "CAP + institute-level, Jun – Aug" },
      ],
      reviewed: "2026-12-14",
    },
    overviewTitle: "How does BBA, BMS and BCA admission work?",
    overview: [
      "Since 2024, colleges in Maharashtra's state admission process fill BBA, BMS, BBM and BCA seats through a common entrance test run by the State CET Cell, followed by CAP rounds. For 2027 the CET is scheduled in two attempts — 28–30 April and 27–28 May (tentative).",
      "Private and deemed universities in Pune and Mumbai usually run their own admission process — Symbiosis through SET and NMIMS through NPAT, for example — each with its own dates. Applying to the right mix is where most families need help.",
    ],
    eligibility: [
      "Class 12 (HSC) or equivalent in any stream, with the minimum marks the admission authority sets — usually 45%, lower for reserved categories.",
      "A valid MAH-BBA/BCA CET score for colleges in the state CAP process, or the university's own test score.",
      "Maharashtra domicile for most state-quota seats.",
    ],
    steps: [
      {
        title: "Course & goals",
        text: "BBA, BMS or BCA — and what each leads to, from MBA plans to IT careers.",
      },
      {
        title: "Test plan",
        text: "The state CET plus the university tests that match your shortlist.",
      },
      {
        title: "College shortlist",
        text: "Pune and Mumbai colleges that fit your marks, fees and location.",
      },
      {
        title: "Applications & CAP",
        text: "Registrations, documents and preference lists for every round.",
      },
      { title: "Admission", text: "Reporting, fee payment and confirming your seat." },
    ],
    timeline: [
      { when: "Jan – Mar", what: "CET and university test registrations" },
      { when: "Apr – May", what: "MAH-BBA/BCA CET (two attempts) and university tests" },
      { when: "Jun – Jul", what: "Results and CAP registration" },
      { when: "Jul – Aug", what: "CAP rounds, institute-level rounds and reporting" },
    ],
    included: [
      "Course guidance: BBA vs BMS vs BCA",
      "Entrance-test plan: state CET and university tests",
      "College shortlist for Pune and Mumbai",
      "Deadline calendar",
      "Registration and document checklist",
      "CAP preference-list strategy",
      "Round-by-round guidance",
      "Help comparing fees and location",
    ],
    audience: [
      "Class 12 students from any stream",
      "Students planning a management or IT career",
      "Families comparing state colleges and private universities",
      "Students from across Maharashtra aiming for Pune or Mumbai",
    ],
    faqs: [
      {
        q: "Is a CET compulsory for BBA in Maharashtra?",
        a: "For colleges filled through the state's CAP process, yes — the MAH-BBA/BCA/BMS/BBM CET. Private and deemed universities usually run their own tests instead, so many students take the CET and one or two university tests.",
      },
      {
        q: "BBA or BMS — which should I choose?",
        a: "Both are three-year management degrees. BMS is the name used by colleges affiliated to the University of Mumbai; BBA is used elsewhere. Compare the college, curriculum, placements and fees rather than the name.",
      },
      ...sharedFaqs,
    ],
    image: {
      name: "about-classroom",
      alt: "Students in a classroom during a lecture",
    },
  },
  {
    slug: "other-admissions",
    href: "/other-admissions/",
    label: "Other programmes",
    title: "Admissions for other programmes",
    icon: GraduationCap,
    exams: ["Pharmacy", "Law", "BBA / BCA", "Nursing", "Architecture"],
    summary:
      "Pharmacy, law, BBA/BCA, nursing, architecture and more — guidance through the entrance exam and admission process for each.",
    seo: {
      title: "Pharmacy, Law, BBA & More — Admission Help",
      description:
        "Admission guidance for pharmacy, law, BBA/BCA, nursing, architecture and more in Pune and Mumbai — entrance exams, CAP rounds, documents and management quota.",
    },
    heroIntro:
      "Every course has its own entrance test, admission rounds and rules. Tell us what you want to study and we'll guide you through the process for it.",
    overview: [
      "Beyond MBA, engineering and medicine, many professional courses in Maharashtra are filled through state entrance tests and CAP rounds, while some universities run their own admissions. The details differ for each course — which is where we help.",
      "We'll explain the right entrance test, key dates and documents for your course, shortlist colleges in Pune and Mumbai that fit you, and guide you through each admission round.",
    ],
    // TODO: confirm which of these courses Aspire guides for, and add or remove as needed.
    courses: [
      {
        title: "Pharmacy (B.Pharm / Pharm.D)",
        text: "Admission through MHT-CET and the state CAP rounds.",
      },
      {
        title: "Law (3-year & 5-year LLB)",
        text: "MAH-LLB CET for state seats; CLAT for national law universities. See our law admission page.",
      },
      {
        title: "BBA / BCA / BMS",
        text: "State CET for many colleges; private universities run their own tests. See our BBA admission page.",
      },
      {
        title: "Nursing (B.Sc Nursing)",
        text: "The state nursing entrance test and counselling rounds.",
      },
      {
        title: "Architecture (B.Arch)",
        text: "NATA or JEE Main Paper 2 scores, followed by state CAP rounds.",
      },
      {
        title: "Something else?",
        text: "Ask us about your course — we'll tell you honestly whether we can help.",
      },
    ],
    eligibility: [
      "Eligibility depends on the course: usually Class 12 (or a degree, for 3-year LLB) in the required subjects, with minimum marks.",
      "A valid score in the course's entrance test, where one applies.",
      "Maharashtra domicile for most state-quota seats.",
    ],
    steps: [
      {
        title: "Understand your goal",
        text: "Which course, which city and what budget — we start with what matters to you.",
      },
      {
        title: "Entrance & eligibility",
        text: "The right entrance tests, eligibility rules and key dates for your course.",
      },
      {
        title: "College shortlist",
        text: "Colleges in Pune and Mumbai that fit your score, interests and fees.",
      },
      {
        title: "Forms & rounds",
        text: "Registrations, documents and preference lists for every admission round.",
      },
      {
        title: "Admission",
        text: "Reporting, fee payment and confirming your seat.",
      },
    ],
    timeline: [
      { when: "Jan – Mar", what: "Entrance test registrations" },
      { when: "Mar – May", what: "Entrance tests" },
      { when: "Jun – Jul", what: "Results and admission registrations" },
      { when: "Jul – Sep", what: "CAP rounds, institute-level rounds and reporting" },
    ],
    included: [
      "Course and career guidance",
      "Entrance-test and eligibility advice",
      "College shortlist for Pune and Mumbai",
      "Deadline calendar",
      "Registration and document checklist",
      "Preference-list strategy",
      "Round-by-round guidance",
      "Help comparing fees and location",
    ],
    audience: [
      "Class 12 students exploring professional courses",
      "Graduates planning a 3-year LLB",
      "Students from across Maharashtra aiming for Pune or Mumbai",
      "Parents who want clear, honest guidance",
    ],
    faqs: [
      {
        q: "My course isn't listed. Can you still help?",
        a: "Ask us. We'll tell you how admission to your course works and honestly whether our guidance is a good fit.",
      },
      ...sharedFaqs,
    ],
    image: {
      name: "team-discussion",
      alt: "Students and a mentor discussing options around a table",
    },
  },
];

export const getProgramme = (slug: string) => programmes.find((p) => p.slug === slug)!;

/** The student journey — homepage "How it works" and the overview page. */
export const admissionsOverviewSteps: Step[] = [
  {
    title: "Free counselling",
    text: "We understand your goals, scores, preferred city and budget.",
  },
  {
    title: "Course & exam planning",
    text: "The right courses and entrance exams for you, with every key date.",
  },
  {
    title: "College shortlist",
    text: "Pune and Mumbai colleges that match your score, interests and fees.",
  },
  {
    title: "Forms & admission rounds",
    text: "Registrations, documents, preference lists and advice after every allotment.",
  },
  {
    title: "Admission confirmed",
    text: "Reporting to your college, fee payment and joining with confidence.",
  },
];

/* ---------------- Overview page (/admission-counselling/) ---------------- */

export const admissionsOverview = {
  /** Cities shown in the homepage hero illustration. TODO-review: cities your students come from. */
  cities: ["Nashik", "Chh. Sambhajinagar", "Amravati", "Nagpur", "Latur", "Solapur", "Kolhapur"],
  steps: admissionsOverviewSteps,
  included: [
    "One-on-one counselling for students and parents",
    "Course and entrance-exam planning",
    "College shortlisting for Pune and Mumbai",
    "Deadline tracking for every registration",
    "Document checklist and verification help",
    "CAP and counselling-round strategy",
    "Advice after each seat allotment",
    "Support until you report to your college",
  ],
  audience: [
    "Students from cities across Maharashtra who want to study in Pune or Mumbai",
    "Class 12 students heading into engineering, medical and other courses",
    "Graduates planning an MBA or MMS",
    "Parents who want a transparent, well-planned process",
  ],
  /** Documents commonly needed for Maharashtra admissions. TODO-review. */
  documents: [
    {
      title: "Mark sheets",
      text: "Class 10 (SSC) and Class 12 (HSC) mark sheets — plus degree mark sheets for MBA/MMS.",
    },
    {
      title: "Entrance scorecards",
      text: "MHT-CET, JEE Main, NEET, MAH-CET, CAT or other scorecards your course needs.",
    },
    {
      title: "Domicile & nationality",
      text: "Domicile certificate and nationality certificate (or an accepted alternative).",
    },
    {
      title: "Category certificates",
      text: "Caste certificate, caste validity and non-creamy-layer certificates, if applicable.",
    },
    {
      title: "Income certificate",
      text: "Needed for fee concessions, EWS seats and many scholarships.",
    },
    {
      title: "Leaving certificate & ID",
      text: "School/college leaving certificate, Aadhaar and passport-size photographs.",
    },
  ],
};
