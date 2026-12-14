"use client";

import { ArrowRight, GraduationCap, X } from "lucide-react";
import { lazy, Suspense, useEffect, useState } from "react";

import {
  APPLY_EVENT,
  type ApplyRequest,
  AUTO_POPUP_DELAY_MS,
  claimAutoPopup,
  openApply,
  preloadApplyDialog,
  collegeForPath,
  streamForPath,
} from "@/lib/apply-link";

const ApplyDialog = lazy(() => import("@/components/apply/apply-dialog"));

/** Short course names for the phone prompt (kept here so pages don't load the college data). */
const courseNames: Record<string, string> = {
  engineering: "Engineering",
  medical: "MBBS",
  mba: "MBA",
  law: "Law",
  bba: "BBA",
};

/**
 * Shows the admission pop-up when an Apply / Enquire button is pressed anywhere on the site.
 *
 * Once per visit, 5 seconds after arrival, it also offers help by itself (unless the visitor
 * is typing in a form, another pop-up is open, or they have already enquired):
 * - laptops and desktops: the pop-up opens;
 * - phones: a small bar slides up above the contact bar instead. A full-screen pop-up on a
 *   phone right after arriving from Google counts as an "intrusive interstitial" and can lower
 *   the page's mobile ranking; a small banner doesn't. Tapping it opens the full form.
 *
 * The pop-up and its form are downloaded on first use, so pages don't pay for them up front.
 */
export function ApplyDialogHost() {
  const [request, setRequest] = useState<(ApplyRequest & { id: number }) | null>(null);
  const [prompt, setPrompt] = useState<{ stream?: string; college?: string } | null>(null);

  useEffect(() => {
    const onApply = (e: Event) => {
      setPrompt(null);
      setRequest({ ...(e as CustomEvent<ApplyRequest>).detail, id: Date.now() });
    };
    window.addEventListener(APPLY_EVENT, onApply);

    const timer = window.setTimeout(() => {
      const busy =
        document.querySelector("dialog[open], [role=dialog]") ||
        document.activeElement?.matches("input, textarea, select");
      const path = window.location.pathname;
      if (busy || document.visibilityState !== "visible" || !claimAutoPopup(path)) return;
      const stream = streamForPath(path);
      const college = collegeForPath(path);
      if (window.matchMedia("(max-width: 767px)").matches) {
        setPrompt({ stream, college });
        void preloadApplyDialog();
      } else {
        setRequest((current) => current ?? { stream, college, auto: true, id: Date.now() });
      }
    }, AUTO_POPUP_DELAY_MS);

    return () => {
      window.removeEventListener(APPLY_EVENT, onApply);
      window.clearTimeout(timer);
    };
  }, []);

  return (
    <>
      {prompt && (
        <PhonePrompt
          stream={prompt.stream}
          college={prompt.college}
          onClose={() => setPrompt(null)}
        />
      )}
      {request && (
        <Suspense fallback={null}>
          <ApplyDialog key={request.id} request={request} onClosed={() => setRequest(null)} />
        </Suspense>
      )}
    </>
  );
}

/** The phone version of the automatic offer: a slim bar, not a pop-up. */
function PhonePrompt({
  stream,
  college,
  onClose,
}: {
  stream?: string;
  college?: string;
  onClose: () => void;
}) {
  const course = stream ? courseNames[stream] : undefined;
  return (
    <aside
      aria-label="Admission help"
      className="fixed inset-x-3 bottom-[calc(4.5rem+env(safe-area-inset-bottom))] z-40 flex items-center gap-3 rounded-2xl bg-ink p-3 pr-2 text-white shadow-lift motion-safe:animate-rise md:hidden"
    >
      <span className="grid size-10 shrink-0 place-items-center rounded-xl bg-saffron-500 text-ink">
        <GraduationCap className="size-5" aria-hidden />
      </span>
      <button
        type="button"
        onClick={() => openApply({ stream, college, auto: true })}
        className="min-w-0 flex-1 text-left"
      >
        <span className="block text-sm leading-snug font-semibold">
          {course ? `${course} admission help` : "Direct admission help"}
        </span>
        <span className="flex items-center gap-1 text-xs text-saffron-300">
          Merit or management quota · Enquire now
          <ArrowRight className="size-3.5 shrink-0" aria-hidden />
        </span>
      </button>
      <button
        type="button"
        onClick={onClose}
        aria-label="Close"
        className="grid size-9 shrink-0 place-items-center rounded-full text-white/70 hover:bg-white/10 hover:text-white"
      >
        <X className="size-4" aria-hidden />
      </button>
    </aside>
  );
}
