/** Lead statuses and labels — safe to import anywhere (no server code). */
export const leadStatuses = [
  { value: "new", label: "New", tone: "bg-brand-50 text-brand-700 ring-brand-200" },
  { value: "contacted", label: "Contacted", tone: "bg-amber-50 text-amber-800 ring-amber-200" },
  {
    value: "booked",
    label: "Counselling booked",
    tone: "bg-plum-50 text-plum-600 ring-plum-100",
  },
  { value: "admitted", label: "Admitted", tone: "bg-emerald-50 text-emerald-800 ring-emerald-200" },
  {
    value: "not_interested",
    label: "Not interested",
    tone: "bg-zinc-100 text-zinc-600 ring-zinc-200",
  },
] as const;

export type LeadStatus = (typeof leadStatuses)[number]["value"];

export const isLeadStatus = (v: unknown): v is LeadStatus =>
  leadStatuses.some((s) => s.value === v);

export const statusLabel = (v: string) => leadStatuses.find((s) => s.value === v)?.label ?? v;

/** Statuses that still need work — used for "follow-ups due". */
export const openStatuses: LeadStatus[] = ["new", "contacted", "booked"];

export const leadForms = [
  { value: "apply", label: "Apply form" },
  { value: "contact", label: "Contact form" },
] as const;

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
};

export type LeadFilters = {
  q?: string;
  status?: string;
  course?: string;
  quota?: string;
  form?: string;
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
