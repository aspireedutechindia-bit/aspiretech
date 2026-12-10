"use client";

import { applyHref, openApply, preloadApplyDialog } from "@/lib/apply-link";

type Props = Omit<React.ComponentProps<"a">, "href" | "onClick"> & {
  /** College slug from src/data/colleges.ts — pre-fills the form. */
  college?: string;
  /** Course key (e.g. "engineering", "abroad") — pre-selects the course. */
  stream?: string;
};

/**
 * "Apply" link that opens the admission pop-up. It's a real link to /apply/, so it still works
 * before JavaScript loads, with modifier keys (new tab) and with JavaScript turned off.
 */
export function ApplyButton({ college, stream, children, ...rest }: Props) {
  const href = college
    ? applyHref(college)
    : stream
      ? `${applyHref()}?stream=${stream}`
      : applyHref();
  return (
    <a
      {...rest}
      href={href}
      onPointerEnter={() => void preloadApplyDialog()}
      onFocus={() => void preloadApplyDialog()}
      onClick={(e) => {
        if (
          e.defaultPrevented ||
          e.button !== 0 ||
          e.metaKey ||
          e.ctrlKey ||
          e.shiftKey ||
          e.altKey
        )
          return;
        e.preventDefault();
        openApply({ college, stream });
      }}
    >
      {children}
    </a>
  );
}
