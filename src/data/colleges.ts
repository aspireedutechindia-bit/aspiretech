/**
 * College lists for the /colleges/ pages and the apply form.
 *
 * TODO-review: this is a starting list of well-known colleges in Pune and Mumbai. Please check
 * every entry (name, area, courses, exams, admission route) against the college's official
 * website and the State CET Cell notices before going live, and add or remove colleges as you
 * like. Fees, rankings and cut-offs are deliberately left out — they change every year.
 *
 * Aspire is an independent counselling service: never describe a college here as a partner,
 * and never promise admission.
 *
 * To add a college: copy an entry in the right list, give it a unique `slug`
 * (lowercase-with-dashes), and rebuild.
 */
import { BriefcaseBusiness, Cog, type LucideIcon, Scale } from "lucide-react";

export type StreamKey = "mba" | "law" | "engineering";
export type City = "Pune" | "Mumbai";

/**
 * How seats are filled:
 * - cap: Maharashtra State CET Cell's Centralised Admission Process (CAP rounds)
 * - own: the institute or university runs its own admission process
 * - national: national counselling or a national exam's process (e.g. JoSAA, CAT, CLAT)
 */
export type Route = "cap" | "own" | "national";

export type College = {
  slug: string;
  name: string;
  city: City;
  /** Locality, shown after the name. Leave out if unsure. */
  area?: string;
  courses: string[];
  /** Exams used for admission. Leave empty to show the stream's CAP exams (for `cap`) or
   *  "Institute's own process". */
  exams?: string[];
  route: Route;
  /** Short extra fact, e.g. "Women only". */
  note?: string;
  /** Shorter name for tight spaces such as the homepage (defaults to `name`). */
  short?: string;
};

export type Stream = {
  key: StreamKey;
  label: string;
  /** Plural noun for headings, e.g. "MBA colleges". */
  title: string;
  /** Word used mid-sentence, e.g. "Find your MBA college". */
  noun: string;
  href: string;
  icon: LucideIcon;
  /** Exams accepted in CAP rounds for this stream (shown for `cap` colleges without their own list). */
  capExams: string[];
  /** Related programme page with the full admission process. */
  programmeHref: string;
  intro: string;
  seo: { title: string; description: string };
  /** Slugs of the colleges shown on the homepage, in order (3 Pune + 3 Mumbai works well). */
  featured: string[];
  colleges: College[];
};

export const routeLabels: Record<Route, string> = {
  cap: "Maharashtra CAP",
  own: "Institute's own process",
  national: "National counselling",
};

const mba: College[] = [
  // Pune
  {
    slug: "sibm-pune",
    short: "SIBM Pune",
    name: "Symbiosis Institute of Business Management (SIBM), Pune",
    city: "Pune",
    area: "Lavale",
    courses: ["MBA"],
    exams: ["SNAP"],
    route: "own",
  },
  {
    slug: "scmhrd",
    short: "SCMHRD",
    name: "Symbiosis Centre for Management and Human Resource Development (SCMHRD)",
    city: "Pune",
    area: "Hinjewadi",
    courses: ["MBA"],
    exams: ["SNAP"],
    route: "own",
  },
  {
    slug: "siib",
    name: "Symbiosis Institute of International Business (SIIB)",
    city: "Pune",
    area: "Hinjewadi",
    courses: ["MBA"],
    exams: ["SNAP"],
    route: "own",
  },
  {
    slug: "pumba",
    short: "PUMBA (SPPU)",
    name: "Department of Management Sciences (PUMBA), Savitribai Phule Pune University",
    city: "Pune",
    area: "Ganeshkhind",
    courses: ["MBA"],
    route: "cap",
  },
  {
    slug: "siom",
    name: "Sinhgad Institute of Management (SIOM)",
    city: "Pune",
    area: "Vadgaon Budruk",
    courses: ["MBA"],
    route: "cap",
  },
  {
    slug: "imdr",
    name: "Institute of Management Development and Research (IMDR)",
    city: "Pune",
    area: "Deccan Gymkhana",
    courses: ["PGDM"],
    exams: ["CAT", "XAT", "CMAT", "MAT"],
    route: "own",
  },
  {
    slug: "pibm",
    name: "Pune Institute of Business Management (PIBM)",
    city: "Pune",
    courses: ["PGDM"],
    exams: ["CAT", "XAT", "CMAT", "MAT"],
    route: "own",
  },
  {
    slug: "bimm",
    name: "Balaji Institute of Modern Management (BIMM), Sri Balaji University",
    city: "Pune",
    area: "Tathawade",
    courses: ["MBA"],
    route: "own",
  },
  {
    slug: "mitwpu-business",
    name: "MIT World Peace University — School of Business",
    city: "Pune",
    area: "Kothrud",
    courses: ["MBA"],
    route: "own",
  },
  {
    slug: "bv-imed",
    name: "Bharati Vidyapeeth Institute of Management and Entrepreneurship Development (IMED)",
    city: "Pune",
    area: "Erandwane",
    courses: ["MBA"],
    route: "own",
  },
  // Mumbai
  {
    slug: "jbims",
    short: "JBIMS",
    name: "Jamnalal Bajaj Institute of Management Studies (JBIMS)",
    city: "Mumbai",
    area: "Churchgate",
    courses: ["MMS / MBA"],
    route: "cap",
  },
  {
    slug: "simsree",
    name: "Sydenham Institute of Management Studies, Research and Entrepreneurship Education (SIMSREE)",
    city: "Mumbai",
    area: "Churchgate",
    courses: ["MMS / MBA"],
    route: "cap",
  },
  {
    slug: "iim-mumbai",
    name: "Indian Institute of Management (IIM) Mumbai — formerly NITIE",
    city: "Mumbai",
    area: "Powai",
    courses: ["MBA"],
    exams: ["CAT"],
    route: "national",
  },
  {
    slug: "sjmsom-iitb",
    name: "Shailesh J. Mehta School of Management, IIT Bombay",
    city: "Mumbai",
    area: "Powai",
    courses: ["MBA"],
    exams: ["CAT"],
    route: "national",
  },
  {
    slug: "spjimr",
    short: "SPJIMR",
    name: "S. P. Jain Institute of Management and Research (SPJIMR)",
    city: "Mumbai",
    area: "Andheri West",
    courses: ["PGDM"],
    exams: ["CAT", "GMAT"],
    route: "own",
  },
  {
    slug: "nmims-sbm",
    short: "NMIMS SBM",
    name: "NMIMS School of Business Management",
    city: "Mumbai",
    area: "Vile Parle West",
    courses: ["MBA"],
    exams: ["NMAT"],
    route: "own",
  },
  {
    slug: "kjsim",
    name: "K J Somaiya Institute of Management",
    city: "Mumbai",
    area: "Vidyavihar",
    courses: ["MBA"],
    exams: ["CAT", "XAT", "CMAT", "GMAT"],
    route: "own",
  },
  {
    slug: "weschool",
    name: "Welingkar Institute of Management (WeSchool)",
    city: "Mumbai",
    area: "Matunga",
    courses: ["PGDM"],
    exams: ["CAT", "XAT", "CMAT", "GMAT"],
    route: "own",
  },
  {
    slug: "chetanas",
    name: "Chetana's Institute of Management and Research",
    city: "Mumbai",
    area: "Bandra East",
    courses: ["MMS"],
    route: "cap",
  },
  {
    slug: "llim",
    name: "Lala Lajpatrai Institute of Management",
    city: "Mumbai",
    area: "Mahalaxmi",
    courses: ["MMS"],
    route: "cap",
  },
  {
    slug: "met-iom",
    name: "MET Institute of Management",
    city: "Mumbai",
    area: "Bandra West",
    courses: ["MMS"],
    route: "cap",
  },
  {
    slug: "nl-dalmia",
    name: "N. L. Dalmia Institute of Management Studies and Research",
    city: "Mumbai",
    area: "Mira Road",
    courses: ["PGDM"],
    exams: ["CAT", "XAT", "CMAT", "MAT"],
    route: "own",
  },
];

const law: College[] = [
  // Pune
  {
    slug: "ils-law-college",
    short: "ILS Law College",
    name: "ILS Law College",
    city: "Pune",
    area: "Law College Road",
    courses: ["5-year LLB", "3-year LLB"],
    route: "cap",
  },
  {
    slug: "sls-pune",
    short: "Symbiosis Law School, Pune",
    name: "Symbiosis Law School (SLS), Pune",
    city: "Pune",
    area: "Viman Nagar",
    courses: ["BA LLB", "BBA LLB"],
    exams: ["SLAT"],
    route: "own",
  },
  {
    slug: "bv-new-law-college",
    short: "BV New Law College",
    name: "Bharati Vidyapeeth New Law College",
    city: "Pune",
    area: "Erandwane",
    courses: ["5-year LLB", "3-year LLB"],
    route: "own",
  },
  {
    slug: "navalmal-firodia-law",
    name: "Shri Navalmal Firodia Law College",
    city: "Pune",
    courses: ["5-year LLB", "3-year LLB"],
    route: "cap",
  },
  {
    slug: "shankarrao-chavan-law",
    name: "Marathwada Mitra Mandal's Shankarrao Chavan Law College",
    city: "Pune",
    courses: ["5-year LLB", "3-year LLB"],
    route: "cap",
  },
  {
    slug: "modern-law-college",
    name: "Modern Law College",
    city: "Pune",
    area: "Ganeshkhind",
    courses: ["5-year LLB", "3-year LLB"],
    route: "cap",
  },
  {
    slug: "mitwpu-law",
    name: "MIT World Peace University — Faculty of Law",
    city: "Pune",
    area: "Kothrud",
    courses: ["BA LLB", "BBA LLB"],
    route: "own",
  },
  // Mumbai
  {
    slug: "glc-mumbai",
    short: "Government Law College",
    name: "Government Law College (GLC), Mumbai",
    city: "Mumbai",
    area: "Churchgate",
    courses: ["5-year LLB", "3-year LLB"],
    route: "cap",
  },
  {
    slug: "mnlu-mumbai",
    short: "MNLU Mumbai",
    name: "Maharashtra National Law University (MNLU), Mumbai",
    city: "Mumbai",
    courses: ["BA LLB (Hons)"],
    exams: ["CLAT"],
    route: "national",
  },
  {
    slug: "nmims-law",
    short: "NMIMS School of Law",
    name: "Kirit P. Mehta School of Law, NMIMS",
    city: "Mumbai",
    area: "Vile Parle West",
    courses: ["BA LLB", "BBA LLB"],
    exams: ["NMIMS LAT"],
    route: "own",
  },
  {
    slug: "siddharth-law",
    name: "Siddharth College of Law",
    city: "Mumbai",
    area: "Fort",
    courses: ["5-year LLB", "3-year LLB"],
    route: "cap",
  },
  {
    slug: "kc-law",
    name: "K. C. Law College",
    city: "Mumbai",
    area: "Churchgate",
    courses: ["5-year LLB", "3-year LLB"],
    route: "cap",
  },
  {
    slug: "jitendra-chauhan-law",
    name: "Jitendra Chauhan College of Law",
    city: "Mumbai",
    area: "Vile Parle West",
    courses: ["5-year LLB", "3-year LLB"],
    route: "cap",
  },
  {
    slug: "pravin-gandhi-law",
    name: "Pravin Gandhi College of Law",
    city: "Mumbai",
    area: "Vile Parle West",
    courses: ["5-year LLB", "3-year LLB"],
    route: "cap",
  },
  {
    slug: "rizvi-law",
    name: "Rizvi Law College",
    city: "Mumbai",
    area: "Bandra West",
    courses: ["5-year LLB", "3-year LLB"],
    route: "cap",
  },
];

const BE = ["B.E. / B.Tech"];

const engineering: College[] = [
  // Pune
  {
    slug: "coep",
    short: "COEP Tech University",
    name: "COEP Technological University",
    city: "Pune",
    area: "Shivajinagar",
    courses: ["B.Tech"],
    route: "cap",
  },
  {
    slug: "pict",
    short: "PICT",
    name: "Pune Institute of Computer Technology (PICT)",
    city: "Pune",
    area: "Dhankawadi",
    courses: BE,
    route: "cap",
  },
  {
    slug: "vit-pune",
    short: "VIT Pune",
    name: "Vishwakarma Institute of Technology (VIT)",
    city: "Pune",
    area: "Bibwewadi",
    courses: BE,
    route: "cap",
  },
  {
    slug: "viit-pune",
    name: "Vishwakarma Institute of Information Technology (VIIT)",
    city: "Pune",
    area: "Kondhwa",
    courses: BE,
    route: "cap",
  },
  {
    slug: "cummins",
    name: "MKSSS's Cummins College of Engineering for Women",
    city: "Pune",
    area: "Karvenagar",
    courses: BE,
    route: "cap",
    note: "Women only",
  },
  {
    slug: "pccoe",
    name: "Pimpri Chinchwad College of Engineering (PCCOE)",
    city: "Pune",
    area: "Nigdi",
    courses: BE,
    route: "cap",
  },
  {
    slug: "dypcoe-akurdi",
    name: "D. Y. Patil College of Engineering, Akurdi",
    city: "Pune",
    area: "Akurdi",
    courses: BE,
    route: "cap",
  },
  {
    slug: "scoe",
    name: "Sinhgad College of Engineering",
    city: "Pune",
    area: "Vadgaon Budruk",
    courses: BE,
    route: "cap",
  },
  {
    slug: "aissms-coe",
    name: "AISSMS College of Engineering",
    city: "Pune",
    area: "Shivajinagar",
    courses: BE,
    route: "cap",
  },
  {
    slug: "mmcoe",
    name: "Marathwada Mitra Mandal's College of Engineering",
    city: "Pune",
    area: "Karvenagar",
    courses: BE,
    route: "cap",
  },
  {
    slug: "jspm-rscoe",
    name: "JSPM's Rajarshi Shahu College of Engineering",
    city: "Pune",
    area: "Tathawade",
    courses: BE,
    route: "cap",
  },
  {
    slug: "mitaoe",
    name: "MIT Academy of Engineering",
    city: "Pune",
    area: "Alandi",
    courses: BE,
    route: "cap",
  },
  {
    slug: "pes-modern-coe",
    name: "PES Modern College of Engineering",
    city: "Pune",
    area: "Shivajinagar",
    courses: BE,
    route: "cap",
  },
  {
    slug: "ait-pune",
    name: "Army Institute of Technology (AIT)",
    city: "Pune",
    area: "Dighi",
    courses: BE,
    exams: ["JEE Main"],
    route: "own",
    note: "For wards of Army personnel",
  },
  {
    slug: "mitwpu-engineering",
    name: "MIT World Peace University — Engineering",
    city: "Pune",
    area: "Kothrud",
    courses: ["B.Tech"],
    route: "own",
  },
  {
    slug: "bvcoe-pune",
    name: "Bharati Vidyapeeth College of Engineering, Pune",
    city: "Pune",
    area: "Dhankawadi",
    courses: ["B.Tech"],
    route: "own",
  },
  {
    slug: "sit-pune",
    name: "Symbiosis Institute of Technology (SIT)",
    city: "Pune",
    area: "Lavale",
    courses: ["B.Tech"],
    route: "own",
  },
  // Mumbai
  {
    slug: "iit-bombay",
    short: "IIT Bombay",
    name: "Indian Institute of Technology (IIT) Bombay",
    city: "Mumbai",
    area: "Powai",
    courses: ["B.Tech"],
    exams: ["JEE Advanced"],
    route: "national",
  },
  {
    slug: "ict-mumbai",
    name: "Institute of Chemical Technology (ICT)",
    city: "Mumbai",
    area: "Matunga",
    courses: ["B.Tech"],
    exams: ["MHT-CET", "JEE Main"],
    route: "own",
  },
  {
    slug: "vjti",
    short: "VJTI",
    name: "Veermata Jijabai Technological Institute (VJTI)",
    city: "Mumbai",
    area: "Matunga",
    courses: ["B.Tech"],
    route: "cap",
  },
  {
    slug: "spit",
    short: "SPIT",
    name: "Sardar Patel Institute of Technology (SPIT)",
    city: "Mumbai",
    area: "Andheri West",
    courses: BE,
    route: "cap",
  },
  {
    slug: "djsce",
    name: "Dwarkadas J. Sanghvi College of Engineering",
    city: "Mumbai",
    area: "Vile Parle West",
    courses: BE,
    route: "cap",
  },
  {
    slug: "tsec",
    name: "Thadomal Shahani Engineering College",
    city: "Mumbai",
    area: "Bandra West",
    courses: BE,
    route: "cap",
  },
  {
    slug: "fr-crce",
    name: "Fr. Conceicao Rodrigues College of Engineering",
    city: "Mumbai",
    area: "Bandra West",
    courses: BE,
    route: "cap",
  },
  {
    slug: "vesit",
    name: "Vivekanand Education Society's Institute of Technology (VESIT)",
    city: "Mumbai",
    area: "Chembur",
    courses: BE,
    route: "cap",
  },
  {
    slug: "kjsit",
    name: "K. J. Somaiya Institute of Technology",
    city: "Mumbai",
    area: "Sion",
    courses: BE,
    route: "cap",
  },
  {
    slug: "sakec",
    name: "Shah & Anchor Kutchhi Engineering College",
    city: "Mumbai",
    area: "Chembur",
    courses: BE,
    route: "cap",
  },
  {
    slug: "tcet",
    name: "Thakur College of Engineering and Technology",
    city: "Mumbai",
    area: "Kandivali East",
    courses: BE,
    route: "cap",
  },
  {
    slug: "dbit",
    name: "Don Bosco Institute of Technology",
    city: "Mumbai",
    area: "Kurla West",
    courses: BE,
    route: "cap",
  },
  {
    slug: "rgit",
    name: "Rajiv Gandhi Institute of Technology",
    city: "Mumbai",
    area: "Andheri West",
    courses: BE,
    route: "cap",
  },
  {
    slug: "dmce",
    name: "Datta Meghe College of Engineering",
    city: "Mumbai",
    area: "Airoli, Navi Mumbai",
    courses: BE,
    route: "cap",
  },
  {
    slug: "mpstme",
    name: "NMIMS Mukesh Patel School of Technology Management & Engineering",
    city: "Mumbai",
    area: "Vile Parle West",
    courses: ["B.Tech"],
    exams: ["NMIMS-CET"],
    route: "own",
  },
  {
    slug: "kjsce",
    name: "K J Somaiya College of Engineering",
    city: "Mumbai",
    area: "Vidyavihar",
    courses: ["B.Tech"],
    route: "own",
  },
  {
    slug: "rait",
    name: "Ramrao Adik Institute of Technology",
    city: "Mumbai",
    area: "Nerul, Navi Mumbai",
    courses: ["B.Tech"],
    route: "own",
  },
];

export const streams: Stream[] = [
  {
    key: "mba",
    label: "MBA / MMS / PGDM",
    title: "MBA colleges",
    noun: "MBA",
    href: "/colleges/mba/",
    icon: BriefcaseBusiness,
    capExams: ["MAH-MBA/MMS CET", "CAT", "CMAT"],
    programmeHref: "/mba-admission/",
    intro:
      "Well-known MBA, MMS and PGDM colleges in Pune and Mumbai — from CAP-round colleges to institutes with their own admission process.",
    seo: {
      title: "MBA Colleges in Pune & Mumbai — Apply with Admission Guidance",
      description:
        "List of top MBA, MMS and PGDM colleges in Pune and Mumbai with the entrance exams they use — MAH-CET, CAT, CMAT, SNAP, NMAT and more. Apply for free admission guidance from Aspire EduTech.",
    },
    featured: ["sibm-pune", "scmhrd", "pumba", "jbims", "nmims-sbm", "spjimr"],
    colleges: mba,
  },
  {
    key: "law",
    label: "Law (LLB)",
    title: "Law colleges",
    noun: "law",
    href: "/colleges/law/",
    icon: Scale,
    capExams: ["MH-CET Law"],
    programmeHref: "/other-admissions/",
    intro:
      "Leading law colleges in Pune and Mumbai for 5-year and 3-year LLB programmes — admission through MH-CET Law CAP rounds, CLAT or the college's own exam.",
    seo: {
      title: "Law Colleges in Pune & Mumbai — Apply with Admission Guidance",
      description:
        "List of top law colleges in Pune and Mumbai for 5-year and 3-year LLB, with the entrance exams they use — MH-CET Law, CLAT, SLAT and more. Apply for free admission guidance from Aspire EduTech.",
    },
    featured: [
      "ils-law-college",
      "sls-pune",
      "bv-new-law-college",
      "glc-mumbai",
      "mnlu-mumbai",
      "nmims-law",
    ],
    colleges: law,
  },
  {
    key: "engineering",
    label: "Engineering (B.E. / B.Tech)",
    title: "Engineering colleges",
    noun: "engineering",
    href: "/colleges/engineering/",
    icon: Cog,
    capExams: ["MHT-CET", "JEE Main"],
    programmeHref: "/engineering-admission/",
    intro:
      "Top engineering colleges in Pune and Mumbai — most fill seats through MHT-CET / JEE Main CAP rounds, while some run their own admission process.",
    seo: {
      title: "Engineering Colleges in Pune & Mumbai — Apply with Admission Guidance",
      description:
        "List of top engineering colleges in Pune and Mumbai with the entrance exams they use — MHT-CET, JEE Main, JEE Advanced and more. Apply for free admission guidance from Aspire EduTech.",
    },
    featured: ["coep", "pict", "vit-pune", "iit-bombay", "vjti", "spit"],
    colleges: engineering,
  },
];

export const getStream = (key: StreamKey) => {
  const s = streams.find((x) => x.key === key);
  if (!s) throw new Error(`Unknown stream: ${key}`);
  return s;
};

export const findCollege = (slug: string) => {
  for (const s of streams) {
    const c = s.colleges.find((x) => x.slug === slug);
    if (c) return { stream: s, college: c };
  }
  return undefined;
};

/** Exams to show on a college card. */
export const examsFor = (stream: Stream, c: College) =>
  c.exams && c.exams.length > 0 ? c.exams : c.route === "cap" ? stream.capExams : [];

/** The stream's homepage picks, in the order given by `featured`. */
export const featuredColleges = (stream: Stream) =>
  stream.featured.flatMap((slug) => stream.colleges.filter((c) => c.slug === slug));

export const applyHref = (slug?: string) => (slug ? `/apply/?college=${slug}` : "/apply/");

export const collegesDisclaimer =
  "Aspire EduTech is an independent admission counselling service. We are not affiliated with, or an official admission partner of, the colleges listed here; names are shown for information only. Admission is always through each college's official process, and details such as exams and courses can change every year — check the latest official notices.";
