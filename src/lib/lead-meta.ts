/** Lead statuses, labels and shared helpers — safe to import anywhere (no server code). */

/** Badge colours: light, then dark mode. */
const tone = {
  blue: "bg-brand-50 text-brand-700 ring-brand-200 dark:bg-brand-500/15 dark:text-brand-200 dark:ring-brand-400/30",
  sky: "bg-sky-50 text-sky-800 ring-sky-200 dark:bg-sky-400/10 dark:text-sky-200 dark:ring-sky-400/30",
  amber:
    "bg-amber-50 text-amber-800 ring-amber-200 dark:bg-amber-400/10 dark:text-amber-200 dark:ring-amber-400/30",
  orange:
    "bg-saffron-50 text-saffron-700 ring-saffron-100 dark:bg-saffron-400/10 dark:text-saffron-300 dark:ring-saffron-400/30",
  teal: "bg-teal-50 text-teal-800 ring-teal-200 dark:bg-teal-400/10 dark:text-teal-200 dark:ring-teal-400/30",
  plum: "bg-plum-50 text-plum-600 ring-plum-100 dark:bg-plum-400/15 dark:text-plum-100 dark:ring-plum-400/30",
  green:
    "bg-emerald-50 text-emerald-800 ring-emerald-200 dark:bg-emerald-400/10 dark:text-emerald-200 dark:ring-emerald-400/30",
  grey: "bg-zinc-100 text-zinc-600 ring-zinc-200 dark:bg-zinc-400/10 dark:text-zinc-300 dark:ring-zinc-400/25",
  red: "bg-red-50 text-red-700 ring-red-200 dark:bg-red-400/10 dark:text-red-200 dark:ring-red-400/30",
};

/** In the order a lead usually moves through them. */
export const leadStatuses = [
  { value: "new", label: "New", tone: tone.blue },
  { value: "not_picked", label: "Not picked", tone: tone.amber },
  { value: "call_back", label: "Call back later", tone: tone.orange },
  { value: "contacted", label: "Contacted", tone: tone.sky },
  { value: "interested", label: "Interested", tone: tone.teal },
  { value: "booked", label: "Counselling booked", tone: tone.plum },
  { value: "admitted", label: "Admitted", tone: tone.green },
  { value: "not_interested", label: "Not interested", tone: tone.grey },
  { value: "invalid", label: "Wrong number / spam", tone: tone.red },
] as const;

export type LeadStatus = (typeof leadStatuses)[number]["value"];

export const isLeadStatus = (v: unknown): v is LeadStatus =>
  leadStatuses.some((s) => s.value === v);

export const statusLabel = (v: string) => leadStatuses.find((s) => s.value === v)?.label ?? v;

/** Statuses that still need work — used for "follow-ups due". */
export const openStatuses: LeadStatus[] = [
  "new",
  "not_picked",
  "call_back",
  "contacted",
  "interested",
  "booked",
];

export const leadForms = [
  { value: "apply", label: "Apply form" },
  { value: "contact", label: "Contact form" },
  { value: "alerts", label: "WhatsApp alerts" },
] as const;

/** The form a lead came from: the label the page sent, or the form type's own name. */
export const formName = (form: string, label: string | null) =>
  label ?? leadForms.find((f) => f.value === form)?.label ?? "Contact form";

/** Where the visitor came from, worked out when the lead is saved (src/lib/server/traffic.ts). */
export const leadSources = [
  "Google",
  "Google Ads",
  "Bing",
  "Instagram",
  "Facebook",
  "WhatsApp",
  "YouTube",
  "LinkedIn",
  "AI assistant",
  "Other search",
  "Email",
  "Referral",
  "Direct",
] as const;

export const roles = [
  { value: "admin", label: "Admin", help: "Sees every lead, assigns leads, manages the team" },
  {
    value: "counsellor",
    label: "Counsellor",
    help: "Sees and updates only leads assigned to them",
  },
] as const;

export type Role = (typeof roles)[number]["value"];
export const isRole = (v: unknown): v is Role => roles.some((r) => r.value === v);

/** The person signed in to the admin. */
export type Viewer = { id: number; email: string; name: string; role: Role; owner: boolean };

export type Lead = {
  id: number;
  created_at: string;
  updated_at: string;
  form: string;
  name: string;
  phone: string;
  email: string;
  city: string | null;
  course: string | null;
  college: string | null;
  quota: string | null;
  exam: string | null;
  location: string | null;
  message: string | null;
  page: string | null;
  status: LeadStatus;
  notes: string;
  follow_up: string | null;
  /** e.g. "Apply pop-up", "Contact page". */
  form_label: string | null;
  /** First page of the visit that led to the form. */
  landing_page: string | null;
  source: string | null;
  referrer: string | null;
  utm_source: string | null;
  utm_medium: string | null;
  utm_campaign: string | null;
  assigned_to: number | null;
  assignee_name: string | null;
  assignee_email: string | null;
  /** Times the same phone number sent a form again after the first time. */
  repeat_count: number;
  last_enquiry_at: string;
  /** Courses and colleges asked about in repeat enquiries (not the first one). */
  also_asked: string[];
};

/** One later form submission from a phone number that already had a lead. */
export type Enquiry = {
  id: number;
  created_at: string;
  form: string;
  form_label: string | null;
  course: string | null;
  college: string | null;
  quota: string | null;
  exam: string | null;
  city: string | null;
  location: string | null;
  message: string | null;
  page: string | null;
  landing_page: string | null;
  source: string | null;
  name: string;
  email: string;
};

export type LeadFilters = {
  q?: string;
  status?: string;
  course?: string;
  quota?: string;
  form?: string;
  source?: string;
  /** A user id, or "none" for unassigned leads. */
  assigned?: string;
  /** "yes" = only leads that asked more than once. */
  repeat?: string;
  /** yyyy-mm-dd, inclusive, India time. */
  from?: string;
  to?: string;
  /** "due" = follow-up date today or earlier on open leads. */
  followUp?: string;
};

export type Params = Record<string, string | string[] | undefined>;

export const one = (v: string | string[] | undefined) =>
  (Array.isArray(v) ? v[0] : v)?.trim() || undefined;

/** Reads the filters from the address bar (?q=…&status=…). */
export function readFilters(sp: Params): LeadFilters {
  return {
    q: one(sp.q),
    status: one(sp.status),
    course: one(sp.course),
    quota: one(sp.quota),
    form: one(sp.form),
    source: one(sp.source),
    assigned: one(sp.assigned),
    repeat: one(sp.repeat),
    from: one(sp.from),
    to: one(sp.to),
    followUp: one(sp.followUp),
  };
}

export const filtersToQuery = (filters: LeadFilters, extra: Record<string, string> = {}) => {
  const qs = new URLSearchParams();
  for (const [k, v] of Object.entries({ ...filters, ...extra })) if (v) qs.set(k, v);
  const s = qs.toString();
  return s ? `?${s}` : "";
};

/** Last 10 digits: how repeat enquiries from one phone number are matched. */
export const phoneKey = (phone: string) => phone.replace(/\D/g, "").slice(-10);

/** Digits for wa.me links: Indian 10-digit numbers get the 91 country code. */
export function whatsappNumber(phone: string) {
  const digits = phone.replace(/\D/g, "").replace(/^0+/, "");
  return digits.length === 10 ? `91${digits}` : digits;
}

export const TIME_ZONE = "Asia/Kolkata";

export const formatDateTime = (iso: string) =>
  new Intl.DateTimeFormat("en-IN", {
    dateStyle: "medium",
    timeStyle: "short",
    timeZone: TIME_ZONE,
  }).format(new Date(iso));

export const formatDate = (isoDate: string) =>
  new Intl.DateTimeFormat("en-IN", { dateStyle: "medium", timeZone: "UTC" }).format(
    new Date(`${isoDate.slice(0, 10)}T00:00:00Z`),
  );

/** "/colleges/coep/" → "/colleges/coep/"; "/" → "Home page". */
export const pageName = (path: string | null) =>
  !path ? null : path === "/" ? "Home page" : path.length > 60 ? `${path.slice(0, 57)}…` : path;
