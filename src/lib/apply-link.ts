/**
 * Apply-form links and the "open the apply pop-up" event. Kept apart from the college data so
 * that Apply buttons add almost nothing to a page's JavaScript.
 */
export const applyHref = (slug?: string) => (slug ? `/apply/?college=${slug}` : "/apply/");

export const APPLY_EVENT = "aspire:apply";

export type ApplyRequest = { college?: string; stream?: string };

/** Opens the apply pop-up (mounted once in the root layout). */
export function openApply(detail: ApplyRequest) {
  window.dispatchEvent(new CustomEvent<ApplyRequest>(APPLY_EVENT, { detail }));
}

/** Starts downloading the pop-up's code early (on hover or focus). */
export const preloadApplyDialog = () => import("@/components/apply/apply-dialog");
