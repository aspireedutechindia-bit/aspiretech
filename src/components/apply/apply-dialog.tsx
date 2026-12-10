"use client";

import { BadgeCheck, X } from "lucide-react";
import { useEffect, useId, useRef } from "react";

import { ApplyForm } from "@/components/apply/apply-form";
import { findCollege, streams } from "@/data/colleges";
import { site, trustPoints } from "@/data/site";
import type { ApplyRequest } from "@/lib/apply-link";

/**
 * Admission pop-up: a native <dialog> (focus is kept inside, Escape and the backdrop close it,
 * and focus returns to the Apply button afterwards).
 */
export default function ApplyDialog({
  request,
  onClosed,
}: {
  request: ApplyRequest;
  onClosed: () => void;
}) {
  const ref = useRef<HTMLDialogElement>(null);
  const titleId = useId();
  const found = request.college ? findCollege(request.college) : undefined;
  const collegeName = found ? (found.college.short ?? found.college.name) : undefined;
  const stream = streams.find((s) => s.key === (found?.stream.key ?? request.stream));
  const title = collegeName
    ? `Get admission in ${collegeName}`
    : stream
      ? `Get direct admission in a top ${stream.noun} college`
      : "Get direct admission in your dream college";

  useEffect(() => {
    const dialog = ref.current;
    if (!dialog) return;
    dialog.showModal();
    // Keep the page behind from scrolling while the pop-up is open.
    const { overflow } = document.documentElement.style;
    document.documentElement.style.overflow = "hidden";
    return () => {
      document.documentElement.style.overflow = overflow;
    };
  }, []);

  return (
    <dialog
      ref={ref}
      aria-labelledby={titleId}
      onClose={onClosed}
      onClick={(e) => {
        // A click on the backdrop (outside the panel) closes the pop-up.
        if (e.target === e.currentTarget) e.currentTarget.close();
      }}
      className="apply-dialog m-auto max-h-[calc(100dvh-1.5rem)] w-[min(40rem,calc(100vw-1.5rem))] overflow-hidden rounded-3xl bg-transparent p-0 text-ink shadow-2xl backdrop:bg-ink/60 backdrop:backdrop-blur-sm"
    >
      <div className="flex max-h-[calc(100dvh-1.5rem)] flex-col overflow-y-auto overscroll-contain rounded-3xl bg-white">
        <div className="relative shrink-0 overflow-hidden bg-gradient-to-br from-brand-700 via-brand-600 to-plum-600 px-6 pt-6 pb-7 text-white sm:px-8">
          <div aria-hidden className="dot-grid absolute inset-0 opacity-20 invert" />
          <button
            type="button"
            onClick={() => ref.current?.close()}
            aria-label="Close"
            className="absolute top-4 right-4 z-10 grid size-10 place-items-center rounded-full bg-white/15 text-white transition-colors hover:bg-white/25"
          >
            <X className="size-5" aria-hidden />
          </button>
          <p className="relative text-xs font-bold tracking-[0.16em] text-saffron-300 uppercase">
            Admission help · {site.experienceYears}+ years
          </p>
          <h2
            id={titleId}
            className="relative mt-2 pr-10 font-display text-2xl leading-tight text-white sm:text-3xl"
          >
            {title}
          </h2>
          <p className="relative mt-3 text-sm leading-relaxed text-white/85 sm:text-base">
            We&apos;ll help you get admission — through merit (CAP) rounds or{" "}
            <strong className="font-semibold text-white">
              direct admission under the management quota
            </strong>
            , with a 100% legal and transparent process.
          </p>
          <ul className="relative mt-4 flex flex-wrap gap-2">
            {[...trustPoints, "Free first advisory meet"].map((t) => (
              <li
                key={t}
                className="inline-flex items-center gap-1.5 rounded-full bg-white/12 px-3 py-1 text-xs font-semibold text-white ring-1 ring-white/20"
              >
                <BadgeCheck className="size-3.5 text-saffron-300" aria-hidden />
                {t}
              </li>
            ))}
          </ul>
        </div>
        <ApplyForm
          variant="dialog"
          preset={{ stream: found?.stream.key ?? request.stream, college: request.college }}
          formLabel={request.auto ? "Auto pop-up" : "Apply pop-up"}
        />
      </div>
    </dialog>
  );
}
