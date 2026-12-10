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

/** Course pages and college lists open the pop-up for their own course. */
const streamPages: [RegExp, string][] = [
  [/^\/colleges\/(engineering|medical|mba|law|bba)\//, "$1"],
  [/^\/engineering-admission\//, "engineering"],
  [/^\/medical-admission\//, "medical"],
  [/^\/mba-admission\//, "mba"],
];

export function streamForPath(path: string) {
  for (const [re, key] of streamPages)
    if (re.test(path)) return path.replace(re, key).split("/")[0];
  return undefined;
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
