/**
 * Apply-form links and the "open the apply pop-up" event. Kept apart from the college data so
 * that Apply buttons add almost nothing to a page's JavaScript.
 */
export const applyHref = (slug?: string) => (slug ? `/apply/?college=${slug}` : "/apply/");

export const APPLY_EVENT = "aspire:apply";

export type ApplyRequest = {
  college?: string;
  stream?: string;
  /** Opened by itself after a few seconds, not by a click. */
  auto?: boolean;
};

/** Opens the apply pop-up (mounted once in the root layout). */
export function openApply(detail: ApplyRequest) {
  window.dispatchEvent(new CustomEvent<ApplyRequest>(APPLY_EVENT, { detail }));
}

/** Starts downloading the pop-up's code early (on hover or focus). */
export const preloadApplyDialog = () => import("@/components/apply/apply-dialog");

/* ---------------------------------------------------------- Automatic enquiry pop-up ---- */

/** The pop-up opens by itself this long after someone arrives on the site. */
export const AUTO_POPUP_DELAY_MS = 5000;

const SHOWN_KEY = "aspire_popup_shown"; // sessionStorage: once per visit
const SENT_KEY = "aspire_enquiry_sent"; // localStorage: not again for 30 days after a form

/** Pages where a pop-up would get in the way: they already are the form. */
const NO_AUTO_POPUP = /^\/(apply|contact)(\/|$)/;

/** Course pages, college lists and college pages open the pop-up for their own course. */
const COLLEGE_PATH = /^\/colleges\/(engineering|medical|mba|law|bba)\/(?:([a-z0-9-]+)\/)?/;
const streamPages: [RegExp, string][] = [
  [/^\/engineering-admission\//, "engineering"],
  [/^\/medical-admission\//, "medical"],
  [/^\/mba-admission/, "mba"],
  [/^\/law-admission\//, "law"],
  [/^\/bba-admission\//, "bba"],
];

export function streamForPath(path: string) {
  const college = COLLEGE_PATH.exec(path);
  if (college) return college[1];
  return streamPages.find(([re]) => re.test(path))?.[1];
}

/** The college slug on a /colleges/<stream>/<slug>/ page, so the pop-up names that college. */
export function collegeForPath(path: string) {
  return COLLEGE_PATH.exec(path)?.[2];
}

/** Remembers that this visitor sent a form, so the automatic pop-up leaves them alone. */
export function markEnquirySent() {
  try {
    localStorage.setItem(SENT_KEY, String(Date.now()));
  } catch {
    // Storage blocked: the pop-up may show again, nothing else is affected.
  }
}

/** True once per visit, on pages without their own form, for people who haven't enquired. */
export function claimAutoPopup(path: string) {
  try {
    if (NO_AUTO_POPUP.test(path)) return false;
    if (sessionStorage.getItem(SHOWN_KEY)) return false;
    const sent = Number(localStorage.getItem(SENT_KEY));
    if (sent && Date.now() - sent < 30 * 86_400_000) return false;
    sessionStorage.setItem(SHOWN_KEY, "1");
    return true;
  } catch {
    return false;
  }
}
