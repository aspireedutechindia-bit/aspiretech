"use client";

import { ArrowRight, ChevronLeft, ChevronRight } from "lucide-react";
import Link from "next/link";
import { useEffect, useState } from "react";

import { ApplyButton } from "@/components/apply/apply-button";
import { buttonVariants } from "@/components/ui/button";
import { cn } from "@/lib/utils";

export type HeroSlide = {
  eyebrow: string;
  title: string;
  /** Part of the title drawn in the brand gradient. */
  highlight: string;
  text: string;
  /** Pre-selects the course in the enquiry pop-up. */
  stream?: string;
  more: { href: string; label: string };
};

const INTERVAL_MS = 6000;

/**
 * The home page's rotating messages. Every slide is in the HTML (stacked in one grid cell, so
 * the height never jumps); only the current one is visible. It moves on every 6 seconds,
 * pauses while the pointer or keyboard focus is on it, and stays put for people who prefer
 * reduced motion.
 */
export function HeroSlider({ slides }: { slides: HeroSlide[] }) {
  const [index, setIndex] = useState(0);
  const [paused, setPaused] = useState(false);
  const go = (to: number) => setIndex((to + slides.length) % slides.length);

  useEffect(() => {
    if (paused || window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const timer = window.setTimeout(() => setIndex((i) => (i + 1) % slides.length), INTERVAL_MS);
    return () => window.clearTimeout(timer);
  }, [index, paused, slides.length]);

  return (
    <div
      role="region"
      aria-roledescription="carousel"
      aria-label="Ways we help you get admission"
      onPointerEnter={() => setPaused(true)}
      onPointerLeave={() => setPaused(false)}
      onFocus={() => setPaused(true)}
      onBlur={(e) => {
        if (!e.currentTarget.contains(e.relatedTarget)) setPaused(false);
      }}
    >
      {/* Slides move sideways from outside a clipped box rather than fading in. Chrome then
          counts each message as painted when the page loads, so a later, larger message
          isn't reported as the page's "largest paint" 30 s in (which would hurt mobile
          Core Web Vitals). */}
      <div className="grid overflow-x-clip [grid-template-areas:'slide']">
        {slides.map((s, i) => {
          const active = i === index;
          return (
            <div
              key={s.title}
              role="group"
              aria-roledescription="slide"
              aria-label={`${i + 1} of ${slides.length}`}
              aria-hidden={!active}
              inert={!active}
              className={cn(
                "transition-[translate] duration-700 ease-out [grid-area:slide] motion-reduce:transition-none",
                active
                  ? "translate-x-0"
                  : i < index
                    ? "pointer-events-none -translate-x-[110%]"
                    : "pointer-events-none translate-x-[110%]",
              )}
            >
              <p className="text-sm font-bold tracking-[0.14em] text-saffron-600 uppercase">
                {s.eyebrow}
              </p>
              <p className="mt-3 font-display text-display text-balance text-ink">
                {s.title}{" "}
                <span className="bg-gradient-to-r from-brand-600 via-brand-500 to-plum-500 bg-clip-text text-transparent">
                  {s.highlight}
                </span>
              </p>
              <p className="mt-6 max-w-xl text-lead text-ink-soft">{s.text}</p>
              <div className="mt-8 flex flex-col gap-3 sm:flex-row">
                <ApplyButton stream={s.stream} className={buttonVariants({ size: "lg" })}>
                  Enquire now
                  <ArrowRight className="transition-transform group-hover/button:translate-x-0.5" />
                </ApplyButton>
                <Link
                  href={s.more.href}
                  className={buttonVariants({ size: "lg", variant: "outline" })}
                >
                  {s.more.label}
                </Link>
              </div>
            </div>
          );
        })}
      </div>

      <div className="mt-7 flex items-center gap-3">
        <button
          type="button"
          onClick={() => go(index - 1)}
          aria-label="Previous message"
          className="grid size-9 place-items-center rounded-full border border-ink/15 bg-white text-ink transition-colors hover:border-brand-500 hover:text-brand-600"
        >
          <ChevronLeft className="size-4" aria-hidden />
        </button>
        <div className="flex items-center gap-1.5">
          {slides.map((s, i) => (
            <button
              key={s.title}
              type="button"
              onClick={() => go(i)}
              aria-label={`Show message ${i + 1}: ${s.title} ${s.highlight}`}
              aria-current={i === index ? "true" : undefined}
              className={cn(
                "h-2 rounded-full transition-all",
                i === index ? "w-7 bg-saffron-500" : "w-2 bg-ink/20 hover:bg-ink/40",
              )}
            />
          ))}
        </div>
        <button
          type="button"
          onClick={() => go(index + 1)}
          aria-label="Next message"
          className="grid size-9 place-items-center rounded-full border border-ink/15 bg-white text-ink transition-colors hover:border-brand-500 hover:text-brand-600"
        >
          <ChevronRight className="size-4" aria-hidden />
        </button>
      </div>
    </div>
  );
}
