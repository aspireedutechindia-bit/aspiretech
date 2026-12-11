/**
 * Long-form guide pages written to answer common questions directly (for search engines,
 * answer engines and AI assistants as much as for people). Each guide opens with a short
 * "quick answer", then question-style sections, steps and FAQs.
 *
 * TODO-review: general guidance written for the redesign — please check it matches how you
 * work. Rules change every year, so the copy avoids exact seat percentages and fees and points
 * readers to the current official brochures.
 */
import type { Faq } from "@/data/faqs";
import type { ImageRef } from "@/lib/images";

export type GuideSection = {
  /** H2, phrased as the question people ask. */
  q: string;
  paragraphs: string[];
  bullets?: string[];
};

export type GuideTable = {
  caption: string;
  columns: string[];
  rows: string[][];
};

export type Guide = {
  slug: string;
  href: string;
  /** Short name for menus and breadcrumbs. */
  name: string;
  seo: { title: string; description: string };
  eyebrow: string;
  title: string;
  intro: string;
  image: ImageRef;
  /** 40–60 word direct answer shown right under the hero. */
  quickAnswer: string;
  keyFacts: { label: string; value: string }[];
  table: GuideTable;
  sections: GuideSection[];
  steps: { title: string; text: string }[];
  documents: string[];
  faqs: Faq[];
  /** ISO date the guide was last reviewed. */
  reviewed: string;
};

export const managementQuotaGuide: Guide = {
  slug: "management-quota-admission",
  href: "/management-quota-admission/",
  name: "Management quota admission",
  seo: {
    title: "Management Quota Admission — How It Works",
    description:
      "What management quota (paid seats) admission is, who is eligible and how it works for engineering, MBBS, MBA and law in Maharashtra — legally and transparently.",
  },
  eyebrow: "Admission guide",
  title: "Management quota admission: how it works",
  intro:
    "A plain-language guide to management quota (institute-level) seats in Pune, Mumbai and across Maharashtra — for engineering, MBBS, MBA and law — and how to apply the legal way.",
  image: {
    name: "admission-counselling",
    alt: "A counsellor explaining admission options to a student",
  },
  quickAnswer:
    "Management quota — also called institute-level quota or paid seats — is the share of seats in private, unaided colleges that the institute fills itself, under rules set by the state's admission authority. You still need the course eligibility and entrance exam; fees are usually higher than merit seats. For MBBS, every seat needs NEET and goes through official counselling.",
  keyFacts: [
    { label: "Also called", value: "Institute-level (IL) quota, paid seats" },
    { label: "Which colleges", value: "Private, unaided institutes" },
    { label: "Entrance exam", value: "Still required (MHT-CET, JEE Main, NEET, CET, CAT…)" },
    { label: "Fees", value: "Higher than merit seats; set or approved by the authority" },
    { label: "MBBS", value: "NEET + official counselling only — no direct admission" },
    { label: "Legal?", value: "Yes, through the college's official process" },
  ],
  table: {
    caption: "Management quota by course in Maharashtra",
    columns: ["Course", "Entrance needed", "Who fills the seats", "Good to know"],
    rows: [
      [
        "Engineering (B.E. / B.Tech)",
        "MHT-CET or JEE Main",
        "The institute, in its institute-level round, under State CET Cell rules",
        "Runs alongside the CAP rounds — apply to each institute in its window",
      ],
      [
        "MBBS / BDS",
        "NEET-UG (qualified)",
        "State CET Cell counselling (private colleges) or MCC counselling (deemed universities)",
        "No direct admission — every seat goes through counselling",
      ],
      [
        "MBA / MMS / PGDM",
        "MAH-MBA/MMS CET, CAT, CMAT and others",
        "The institute, in its institute-level round",
        "Some institutes add their own GD / interview",
      ],
      [
        "Law (BA / BBA LLB)",
        "MH-CET Law or the university's own test",
        "The college or private university",
        "Private universities usually run their own admission",
      ],
    ],
  },
  sections: [
    {
      q: "What is management quota?",
      paragraphs: [
        "In Maharashtra most professional-course seats are filled on merit through centralised admission rounds (CAP) or national counselling. Private, unaided colleges may fill a share of their seats themselves — this is the institute-level quota, commonly called management quota or paid seats.",
        "The share of seats, eligibility and the admission schedule are fixed each year by the admission authority (for example the State CET Cell), and differ by course. NRI quota seats are a separate category with their own rules.",
      ],
    },
    {
      q: "Is management quota admission legal?",
      paragraphs: [
        "Yes — when it happens through the college's official process, under the admission authority's rules, with fees paid to the institute against an official receipt.",
        'Capitation fees and cash "donations" are prohibited by law in Maharashtra. Be careful of anyone who promises a guaranteed seat for an under-the-table payment. At Aspire we follow a 100% legal process with transparent fees — and we don\'t make fake promises.',
      ],
    },
    {
      q: "Who is eligible?",
      paragraphs: [
        "You need the same academic eligibility as any other student for the course, and normally a valid entrance exam score. Management quota relaxes the merit rank you need — not the eligibility rules.",
      ],
      bullets: [
        "Engineering: 10+2 with Physics and Mathematics, plus an MHT-CET or JEE Main score",
        "MBBS / BDS: NEET-UG qualified — required for every seat, including management and NRI seats",
        "MBA / MMS: a graduate degree and a valid CET, CAT, CMAT or similar score",
        "Law: 10+2 for 5-year LLB, with MH-CET Law or the university's own entrance test",
      ],
    },
    {
      q: "How much does a management quota seat cost?",
      paragraphs: [
        "Fees vary widely by college, course and city. In Maharashtra, fees for unaided professional colleges are approved by the Fee Regulating Authority, and deemed universities set their own. Always ask for the fee structure in writing.",
        "Our college lists show indicative yearly or total fees for each college, so you can compare before you apply.",
      ],
    },
    {
      q: "When should you apply?",
      paragraphs: [
        "Start before your entrance results: shortlist colleges and keep documents ready. Once results are out, register for CAP or counselling and watch each institute's notices — institute-level rounds usually run alongside or after the CAP rounds, and seats fill quickly.",
      ],
    },
  ],
  steps: [
    {
      title: "Free advisory meet",
      text: "We understand your score, course, budget and preferred cities — by appointment, in Wakad or on a call.",
    },
    {
      title: "Realistic college list",
      text: "Merit and management quota options side by side, with indicative fees, placements and cut-offs.",
    },
    {
      title: "Applications & documents",
      text: "CAP or counselling registration, institute-level forms and a complete document checklist.",
    },
    {
      title: "Rounds & confirmation",
      text: "We track every round and deadline, and help you decide when a seat is offered.",
    },
    {
      title: "Admission",
      text: "Reporting to the college and paying the official fee — always against a receipt.",
    },
  ],
  documents: [
    "10th and 12th mark sheets and passing certificates",
    "Entrance exam scorecard (MHT-CET, JEE Main, NEET, CET, CAT…)",
    "School / college leaving certificate",
    "Domicile or nationality certificate",
    "Category and non-creamy-layer certificates, if applicable",
    "Income certificate, for fee concessions where applicable",
    "Aadhaar card and passport-size photographs",
    "Gap certificate, if there is a gap in education",
  ],
  faqs: [
    {
      q: "Can I get MBBS admission through management quota without NEET?",
      a: "No. NEET-UG is required for every MBBS and BDS seat in India, including management and NRI quota seats, and those seats are allotted through official counselling — the State CET Cell for private colleges or MCC for deemed universities.",
    },
    {
      q: "Is management quota the same as NRI quota?",
      a: "No. NRI quota is a separate category for NRI, OCI, PIO or sponsored candidates, with its own eligibility, documents and usually higher fees. Management (institute-level) quota is open to resident students who meet the course eligibility.",
    },
    {
      q: "Can I get an engineering seat in Pune through management quota with a low MHT-CET percentile?",
      a: "Often yes, at many private colleges, as long as you meet the eligibility rules. The most sought-after colleges fill their institute-level seats quickly, so it helps to plan your options and apply as soon as each window opens.",
    },
    {
      q: "Are donations or capitation fees legal?",
      a: "No. Capitation fees are prohibited by law in Maharashtra. Pay only the official fee to the institute and always get a receipt.",
    },
    {
      q: "Can I apply for CAP rounds and management quota at the same time?",
      a: "Usually yes — many students keep both options open. We plan them together so you don't miss a deadline or lose a merit seat you would prefer.",
    },
    {
      q: "Do you guarantee a management quota seat?",
      a: "We don't make fake promises. Seats depend on eligibility, availability and each year's rules. What we do is find realistic options, handle forms and deadlines, and work with accountability until admission.",
    },
  ],
  reviewed: "2026-12-10",
};

export const nriGuide: Guide = {
  slug: "nri-admission",
  href: "/nri-admission/",
  name: "NRI admission",
  seo: {
    title: "NRI, OCI & PIO Admission in India — UAE & Gulf",
    description:
      "Admission in India for NRI, OCI, PIO and CIWG (CIWGC) students in the UAE and Gulf — DASA for NITs, JEE Main, BITSAT, VITEEE and NRI quota seats.",
  },
  eyebrow: "For NRI, OCI, PIO & CIWG families in the UAE & Gulf",
  title: "NRI admission in India: study engineering at top colleges",
  intro:
    "Your dream of studying in India starts here. We guide NRI, OCI, PIO and CIWG students and parents in the UAE and other Gulf countries to engineering admission at NITs, BITS Pilani, VIT, SRM, COEP, VJTI and more — remotely, step by step.",
  image: {
    name: "study-abroad-map",
    alt: "A map with travel routes, representing students moving between countries",
  },
  quickAnswer:
    "NRI students and children of Indian workers in the Gulf can get engineering admission in India through the DASA scheme (including CIWG) for NITs and other central institutes, through JEE Main if they are Indian citizens, through institute exams like BITSAT and VITEEE, and through NRI quota seats at private colleges.",
  keyFacts: [
    { label: "Who it's for", value: "NRI, OCI, PIO and CIWG students in the UAE & Gulf" },
    { label: "NITs & IIITs", value: "DASA scheme (CIWG for Gulf workers' children)" },
    { label: "Private institutes", value: "BITSAT, VITEEE, SRMJEEE, MET and NRI categories" },
    { label: "Maharashtra colleges", value: "NRI / OCI / PIO seats via the State CET Cell" },
    { label: "Where", value: "Mostly online — counselling by WhatsApp and video" },
    { label: "Contact", value: "Amit Kumar, Business Development Manager" },
  ],
  table: {
    caption: "Admission routes for NRI and Gulf students",
    columns: ["Route", "Colleges", "How it works"],
    rows: [
      [
        "DASA (incl. CIWG)",
        "NITs, IIITs and other centrally funded institutes — e.g. NIT Trichy, Surathkal, Warangal",
        "Online application; eligibility, exam and fees as per that year's DASA brochure. CIWG is for children of Indian workers in Gulf countries.",
      ],
      [
        "JEE Main + JoSAA",
        "NITs, IIITs and (with JEE Advanced) IITs",
        "Indian citizens living abroad can take JEE Main and join JoSAA counselling like any Indian student.",
      ],
      [
        "Institute entrance exams",
        "BITS Pilani (BITSAT), VIT (VITEEE), SRM (SRMJEEE), Manipal (MET)",
        "Apply directly; many also have separate NRI / international admission categories.",
      ],
      [
        "NRI quota in Maharashtra",
        "Private engineering colleges in Pune, Mumbai and across the state",
        "Seats for NRI, OCI, PIO and foreign nationals are filled through the State CET Cell's process, as per that year's rules.",
      ],
    ],
  },
  sections: [
    {
      q: "NRI, OCI, PIO and CIWG — which category is my child?",
      paragraphs: [
        "These are the four categories families abroad usually come across. Each admission authority words its rules a little differently — usually based on citizenship, where the student studied and where the parents live and work — so we check your case against the current year's brochures before you apply.",
      ],
      bullets: [
        "NRI (Non-Resident Indian): an Indian citizen living abroad. In many NRI quotas, a close relative living abroad can also sponsor the student.",
        "OCI (Overseas Citizen of India): a foreign citizen of Indian origin with an OCI card. For most admissions, OCI cardholders are treated like NRIs and apply for NRI or supernumerary seats.",
        "PIO (Person of Indian Origin): PIO cards were merged into OCI in 2015, so PIO cardholders follow the OCI rules. Many brochures still list PIO as a category.",
        "CIWG (Children of Indian Workers in Gulf countries, also written CIWGC): Indian students whose parents work in the Gulf, applying through the DASA scheme.",
      ],
    },
    {
      q: "What is CIWG (CIWGC)?",
      paragraphs: [
        "CIWG stands for Children of Indian Workers in Gulf countries — a category within the DASA scheme for students whose parents work in the Gulf. It lets eligible students apply for seats at NITs and other centrally funded institutes, usually at a lower fee than other DASA seats. You may also see it written as CIWGC.",
      ],
    },
    {
      q: "Do I need to come to India for the admission process?",
      paragraphs: [
        "Most of it can be done from the UAE or the Gulf — counselling, applications, document checks and online rounds. You will need to be present when you report to the college, and some exams have centres only in India.",
      ],
    },
    {
      q: "Why study in India?",
      paragraphs: [
        "India's top engineering colleges offer strong academics, campus placements and much lower costs than studying in the West — and you stay close to family.",
      ],
      bullets: ["Top colleges", "Best guidance", "Stronger career"],
    },
  ],
  steps: [
    {
      title: "Counselling call",
      text: "A WhatsApp or video call at a time that suits you in the Gulf.",
    },
    {
      title: "Route & college plan",
      text: "DASA / CIWG, JEE Main, institute exams or NRI quota — we pick the right mix for you.",
    },
    {
      title: "Applications",
      text: "Exam registrations and college applications, with every deadline tracked.",
    },
    {
      title: "Documents",
      text: "Passport, residence and sponsor documents, transcripts and certificates — checked before submission.",
    },
    {
      title: "Seat & reporting",
      text: "Counselling rounds, seat acceptance and help with reporting to your college in India.",
    },
  ],
  documents: [
    "Student's passport (and parent's or sponsor's passport)",
    "Visa / residence permit or Emirates ID (or equivalent) of the parent",
    "Employer certificate for the parent, for CIWG",
    "10th and 12th mark sheets and transcripts",
    "Equivalence certificate (AIU) if you studied a non-Indian board",
    "Entrance exam scorecard, if applicable",
    "Passport-size photographs",
  ],
  faqs: [
    {
      q: "Can NRI students get admission in NITs?",
      a: "Yes. NRI, OCI, PIO and foreign national students can apply to NITs and other centrally funded institutes through the DASA scheme, and children of Indian workers in Gulf countries can apply under CIWG. Indian citizens living abroad can also take JEE Main and join JoSAA counselling.",
    },
    {
      q: "Can I take JEE Main from the UAE or the Gulf?",
      a: "NTA has offered JEE Main exam centres in several Gulf cities. Check the current information bulletin for the list of centres when you register.",
    },
    {
      q: "Can OCI or PIO cardholders apply for NRI quota seats?",
      a: "Usually yes. For most admissions in India, OCI cardholders — and PIO cardholders, whose cards now count as OCI — are treated like NRIs and apply for NRI or supernumerary seats rather than general seats. Some colleges and states word this differently, so we check the current brochure for every college on your list.",
    },
    {
      q: "Are fees higher for NRI seats?",
      a: "Usually yes. NRI and DASA seats generally carry higher fees, often quoted in US dollars, while CIWG candidates in DASA typically pay a reduced fee. We share the current fee details for every college on your list.",
    },
    {
      q: "Which colleges do you help NRI students with?",
      a: "Engineering admissions in top Indian colleges such as NIT Trichy, NIT Surathkal, NIT Warangal, BITS Pilani, VIT Vellore, SRM Chennai, COEP Pune and VJTI Mumbai — and many more across India.",
    },
    {
      q: "How do I contact Aspire from the Gulf?",
      a: "Message Amit Kumar, our Business Development Manager, on WhatsApp at +91 87673 31852, or email aspireedutech.india@gmail.com. Counselling happens over WhatsApp or video call.",
    },
  ],
  reviewed: "2026-12-11",
};

export const guides = [managementQuotaGuide, nriGuide];
