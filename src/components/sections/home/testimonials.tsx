"use client";

import { ArrowLeft, ArrowRight, Quote } from "lucide-react";
import { useEffect, useRef, useState } from "react";

import { Button } from "@/components/ui/button";
import type { Testimonial } from "@/data/testimonials";
import { cn } from "@/lib/utils";

const initials = (name: string) =>
  name
    .split(" ")
    .map((p) => p[0])
    .join("")
    .slice(0, 2);

/**
 * Testimonial carousel built on CSS scroll-snap: swipe, trackpad and keyboard scrolling
 * work natively; the buttons and counter are a thin layer on top.
 */
export function Testimonials({ items }: { items: Testimonial[] }) {
  const trackRef = useRef<HTMLUListElement>(null);
  const [index, setIndex] = useState(0);
  const count = items.length;

  useEffect(() => {
    const track = trackRef.current;
    if (!track) return;
    let frame = 0;
    const onScroll = () => {
      cancelAnimationFrame(frame);
      frame = requestAnimationFrame(() =>
        setIndex(Math.round(track.scrollLeft / Math.max(track.clientWidth, 1))),
      );
    };
    track.addEventListener("scroll", onScroll, { passive: true });
    return () => {
      track.removeEventListener("scroll", onScroll);
      cancelAnimationFrame(frame);
    };
  }, []);

  const go = (to: number) => {
    const track = trackRef.current;
    if (!track) return;
    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    track.scrollTo({ left: to * track.clientWidth, behavior: reduce ? "auto" : "smooth" });
  };

  return (
    <section aria-labelledby="testimonials-title" className="section bg-white">
      <div className="container-page grid gap-12 lg:grid-cols-[0.8fr_1.2fr] lg:gap-16">
        <div className="flex flex-col">
          <p className="eyebrow">Student stories</p>
          <h2 id="testimonials-title" className="mt-4 text-h2">
            What our students say about us
          </h2>
          <p className="mt-5 text-lead text-ink-soft">
            Real words from students we&apos;ve coached and counselled.
          </p>
          <div className="mt-8 flex items-center gap-3 lg:mt-auto">
            <Button
              variant="outline"
              size="icon"
              aria-label="Previous testimonial"
              onClick={() => go(index - 1)}
              disabled={index === 0}
            >
              <ArrowLeft />
            </Button>
            <Button
              variant="outline"
              size="icon"
              aria-label="Next testimonial"
              onClick={() => go(index + 1)}
              disabled={index === count - 1}
            >
              <ArrowRight />
            </Button>
            <p className="ml-2 font-display text-lg text-ink-soft" aria-live="polite">
              <span className="text-ink">{String(index + 1).padStart(2, "0")}</span> /{" "}
              {String(count).padStart(2, "0")}
            </p>
          </div>
        </div>

        <div className="min-w-0">
          <ul
            ref={trackRef}
            aria-label="Student testimonials"
            // Focusable so keyboard users can scroll it with the arrow keys.
            tabIndex={0}
            className="flex snap-x snap-mandatory [scrollbar-width:none] overflow-x-auto overscroll-x-contain rounded-[2rem] [&::-webkit-scrollbar]:hidden"
          >
            {items.map((t, i) => (
              <li
                key={t.name}
                aria-label={`Testimonial ${i + 1} of ${count}`}
                className="w-full shrink-0 snap-start snap-always"
              >
                <figure className="relative flex h-full flex-col overflow-hidden rounded-[2rem] border border-line bg-paper p-8 md:p-12">
                  <span
                    aria-hidden
                    className="mb-6 grid size-12 place-items-center rounded-2xl bg-saffron-500 text-ink"
                  >
                    <Quote className="size-5" fill="currentColor" strokeWidth={0} />
                  </span>
                  <blockquote className="relative font-display text-xl leading-relaxed text-ink md:text-[1.75rem] md:leading-snug">
                    “{t.quote}”
                  </blockquote>
                  <figcaption className="relative mt-10 flex items-center gap-4 border-t border-line pt-6">
                    <span
                      aria-hidden
                      className="grid size-12 place-items-center rounded-full bg-gradient-to-br from-brand-500 to-plum-500 font-semibold text-white"
                    >
                      {initials(t.name)}
                    </span>
                    <span>
                      <span className="block font-semibold text-ink">{t.name}</span>
                      <span className="block text-sm text-ink-soft">{t.role}</span>
                    </span>
                  </figcaption>
                </figure>
              </li>
            ))}
          </ul>
          <div className="mt-6 flex gap-2" aria-hidden>
            {items.map((t, i) => (
              <span
                key={t.name}
                className={cn(
                  "h-1.5 rounded-full transition-all duration-300",
                  i === index ? "w-8 bg-saffron-500" : "w-3 bg-line",
                )}
              />
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
