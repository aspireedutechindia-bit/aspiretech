import { Check } from "lucide-react";

import { RevealGroup, RevealItem } from "@/components/motion/reveal";
import { SectionHeading } from "@/components/shared/section-heading";
import { cn } from "@/lib/utils";

type Step = { title: string; text: string };

/** Numbered process steps joined by a dashed "route". */
export function ProcessSteps({
  id,
  eyebrow = "Our process",
  title,
  intro,
  steps,
  className,
}: {
  id: string;
  eyebrow?: string;
  title: string;
  intro?: string;
  steps: Step[];
  className?: string;
}) {
  return (
    <section aria-labelledby={id} className={cn("section", className)}>
      <div className="container-page">
        <SectionHeading id={id} eyebrow={eyebrow} title={title} intro={intro} />
        <RevealGroup
          as="ol"
          className={cn(
            "mt-14 grid gap-6",
            steps.length === 3
              ? "md:grid-cols-3"
              : steps.length === 5
                ? "sm:grid-cols-2 lg:grid-cols-5 lg:gap-4"
                : "md:grid-cols-2 lg:grid-cols-4",
          )}
        >
          {steps.map((s, i) => (
            <RevealItem
              as="li"
              key={s.title}
              className={cn(
                "relative rounded-3xl border border-line bg-white shadow-soft",
                steps.length === 5 ? "p-6" : "p-7",
              )}
            >
              <div className="flex items-center gap-3">
                <span className="grid size-11 place-items-center rounded-full bg-brand-500 font-display text-lg font-semibold text-white">
                  {i + 1}
                </span>
                <span
                  aria-hidden
                  className="h-0 flex-1 border-t-2 border-dashed border-brand-200"
                />
              </div>
              <h3 className="mt-6 font-sans text-lg font-bold">{s.title}</h3>
              <p className="mt-2 leading-relaxed text-ink-soft">{s.text}</p>
            </RevealItem>
          ))}
        </RevealGroup>
      </div>
    </section>
  );
}

/** Two-column check list ("What's included"). */
export function CheckList({ items, className }: { items: string[]; className?: string }) {
  return (
    <ul className={cn("grid gap-x-8 gap-y-3.5 sm:grid-cols-2", className)}>
      {items.map((item) => (
        <li key={item} className="flex gap-3">
          <span className="mt-0.5 grid size-6 shrink-0 place-items-center rounded-full bg-saffron-100 text-saffron-700">
            <Check className="size-3.5" strokeWidth={3} aria-hidden />
          </span>
          <span className="text-ink">{item}</span>
        </li>
      ))}
    </ul>
  );
}

/** "What's included" + "Who it's for" side by side. */
export function IncludedAndAudience({
  included,
  audience,
  includedTitle = "What's included",
  className,
}: {
  included: string[];
  audience: string[];
  includedTitle?: string;
  className?: string;
}) {
  return (
    <section
      aria-label="What's included and who it's for"
      className={cn("section bg-white", className)}
    >
      <div className="container-page grid gap-8 lg:grid-cols-[1.3fr_1fr]">
        <div className="rounded-3xl border border-line bg-paper p-8 md:p-10">
          <h2 className="text-h3 md:text-[1.75rem]">{includedTitle}</h2>
          <CheckList items={included} className="mt-8" />
        </div>
        <div className="relative overflow-hidden rounded-3xl bg-ink p-8 text-white md:p-10">
          <div
            aria-hidden
            className="absolute -top-20 -right-20 size-64 rounded-full bg-brand-500/40 blur-3xl"
          />
          <h2 className="relative text-h3 text-white md:text-[1.75rem]">Who it&apos;s for</h2>
          <ul className="relative mt-8 space-y-4">
            {audience.map((a) => (
              <li key={a} className="flex gap-3 text-white/85">
                <span
                  aria-hidden
                  className="mt-2.5 size-1.5 shrink-0 rounded-full bg-saffron-400"
                />
                {a}
              </li>
            ))}
          </ul>
        </div>
      </div>
    </section>
  );
}
