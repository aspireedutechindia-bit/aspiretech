import { GraduationCap } from "lucide-react";

import { RevealGroup, RevealItem } from "@/components/motion/reveal";
import { SectionHeading } from "@/components/shared/section-heading";
import { journeySteps } from "@/data/services";

/** "How it works" — a dotted flight route linking the five steps. */
export function Journey() {
  return (
    <section aria-labelledby="journey-title" className="section relative overflow-hidden">
      <div aria-hidden className="dot-grid absolute inset-0 opacity-60" />
      <div className="container-page relative">
        <SectionHeading
          id="journey-title"
          eyebrow="How it works"
          title="Your journey, from first conversation to your first day at college"
          align="center"
        />

        <RevealGroup as="ol" className="relative mt-16 grid gap-10 lg:grid-cols-5 lg:gap-6">
          {/* the route line */}
          <span
            aria-hidden
            className="absolute top-7 right-[10%] left-[10%] hidden border-t-2 border-dashed border-brand-300 lg:block"
          />
          <span
            aria-hidden
            className="absolute top-0 bottom-0 left-7 border-l-2 border-dashed border-brand-300 lg:hidden"
          />
          {journeySteps.map((s, i) => (
            <RevealItem
              as="li"
              key={s.title}
              className="relative flex gap-5 lg:flex-col lg:items-center lg:text-center"
            >
              <span className="relative z-10 grid size-14 shrink-0 place-items-center rounded-full border-4 border-paper bg-brand-500 font-display text-lg font-semibold text-white shadow-soft">
                {i === journeySteps.length - 1 ? (
                  <GraduationCap className="size-6" aria-hidden />
                ) : (
                  i + 1
                )}
              </span>
              <div className="pt-2 lg:pt-0">
                <h3 className="font-sans text-lg font-bold text-ink lg:mt-5">{s.title}</h3>
                <p className="mt-2 text-sm leading-relaxed text-ink-soft">{s.text}</p>
              </div>
            </RevealItem>
          ))}
        </RevealGroup>
      </div>
    </section>
  );
}
