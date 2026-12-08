"use client";

import { useEffect, useRef } from "react";

type Props = { value: number; suffix?: string; className?: string };

/**
 * Indian digit grouping (1,00,000) without Intl: `toLocaleString("en-IN")` loads locale data
 * on first use, which costs hundreds of milliseconds on low-end phones.
 */
function groupIN(n: number) {
  const s = String(Math.round(n));
  if (s.length <= 3) return s;
  return `${s.slice(0, -3).replace(/\B(?=(\d{2})+(?!\d))/g, ",")},${s.slice(-3)}`;
}

/**
 * Counts up from 0 the first time it scrolls into view.
 * The final number is in the static HTML (good for SEO / no-JS); it is only reset to 0 if
 * the counter is still below the fold after the page loads, so there's no visible jump.
 * The Motion animation engine is fetched only when a counter actually comes into view.
 */
export function Counter({ value, suffix = "", className }: Props) {
  const ref = useRef<HTMLSpanElement>(null);

  useEffect(() => {
    const el = ref.current;
    if (!el || !("IntersectionObserver" in window)) return;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    if (el.getBoundingClientRect().top < window.innerHeight) return;

    const show = (n: number) => {
      el.textContent = `${groupIN(n)}${suffix}`;
    };
    show(0);

    let stop: (() => void) | undefined;
    let cancelled = false;
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (!entry?.isIntersecting) return;
        observer.disconnect();
        import("motion")
          .then(({ animate }) => {
            if (cancelled) return;
            const controls = animate(0, value, {
              duration: 1.6,
              ease: [0.16, 1, 0.3, 1],
              onUpdate: show,
            });
            stop = () => controls.stop();
          })
          .catch(() => show(value));
      },
      { rootMargin: "0px 0px -15% 0px" },
    );
    observer.observe(el);

    return () => {
      cancelled = true;
      observer.disconnect();
      stop?.();
    };
  }, [value, suffix]);

  return (
    <span ref={ref} className={className}>
      {`${groupIN(value)}${suffix}`}
    </span>
  );
}
