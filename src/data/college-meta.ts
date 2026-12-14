/**
 * College types and labels without the college data itself, so client components can use
 * them without downloading every college. The lists live in src/data/colleges.ts.
 */

export type StreamKey = "engineering" | "medical" | "mba" | "law" | "bba";

/** Used by the location filter. "Mumbai" includes Navi Mumbai, Thane and Kalyan. */
export type Region = "Pune" | "Mumbai" | "Maharashtra" | "India";

export const regionLabels: Record<Region, string> = {
  Pune: "Pune",
  Mumbai: "Mumbai",
  Maharashtra: "Rest of Maharashtra",
  India: "Across India",
};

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
  /** Shorter name for tight spaces such as the homepage (defaults to `name`). */
  short?: string;
  /** Town or city shown on the card. */
  city: string;
  region: Region;
  /** Locality, shown after the city. */
  area?: string;
  courses: string[];
  /** Exams used for admission. Leave empty to show the stream's CAP exams (for `cap`). */
  exams?: string[];
  route?: Route;
  /** Indicative figures (brochure, 2026). Free text, shown as written. */
  fees?: string;
  placement?: string;
  cutoff?: string;
  workEx?: string;
  /** Short extra fact, e.g. "Women only". */
  note?: string;
  /** Government, government-aided or a state university department: merit seats only, no management quota. */
  government?: boolean;
};

export const routeLabels: Record<Route, string> = {
  cap: "Maharashtra CAP",
  own: "Institute's own process",
  national: "National counselling",
};

/** Exams to show on a college card. */
export const examsFor = (stream: { capExams: string[] }, c: College) =>
  c.exams && c.exams.length > 0 ? c.exams : c.route === "cap" ? stream.capExams : [];

/**
 * Colleges with brochure figures (fees, placement or cut-off) get their own page at
 * /colleges/<stream>/<slug>/. Colleges without figures stay in the list only, so the site
 * never publishes near-empty pages.
 */
export const hasCollegePage = (c: College) => Boolean(c.fees || c.placement || c.cutoff);

export const collegeHref = (stream: StreamKey | string, slug: string) =>
  `/colleges/${stream}/${slug}/`;
