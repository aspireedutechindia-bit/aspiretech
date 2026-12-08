"use client";

import { usePathname } from "next/navigation";
import { useEffect } from "react";

/**
 * Drives every `data-reveal` element on the page (see reveal.tsx). Mounted once in the
 * root layout and re-run after each client-side navigation.
 *
 * Elements already on screen (or scrolled past) are marked shown immediately, so nothing
 * visible ever disappears; the rest are hidden by CSS once `html[data-reveal-ready]` is set and
 * revealed as they enter the viewport.
 */
export function RevealObserver() {
  const pathname = usePathname();

  useEffect(() => {
    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (reduce || !("IntersectionObserver" in window)) return;

    const observer = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          if (!entry.isIntersecting) continue;
          (entry.target as HTMLElement).dataset.shown = "";
          observer.unobserve(entry.target);
        }
      },
      { rootMargin: "0px 0px -10% 0px" },
    );

    const fold = window.innerHeight;
    for (const el of document.querySelectorAll<HTMLElement>("[data-reveal]:not([data-shown])")) {
      if (el.getBoundingClientRect().top < fold) el.dataset.shown = "";
      else observer.observe(el);
    }
    document.documentElement.dataset.revealReady = "";

    return () => observer.disconnect();
  }, [pathname]);

  return null;
}
