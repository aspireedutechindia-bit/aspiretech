import { CalendarClock, Lightbulb } from "lucide-react";

export type KeyFact = { label: string; value: string };

export const formatDate = (iso: string) =>
  new Date(iso).toLocaleDateString("en-IN", { day: "numeric", month: "long", year: "numeric" });

/**
 * Answer-first block under a page hero: a short, self-contained answer that search engines
 * and AI assistants can quote, the date it was last checked, and key facts at a glance.
 */
export function QuickAnswer({
  answer,
  reviewed,
  source,
  facts,
}: {
  answer: string;
  /** ISO date the answer was last checked. */
  reviewed?: string;
  /** Shown instead of the review date, e.g. where the figures come from. */
  source?: string;
  facts: KeyFact[];
}) {
  return (
    <section aria-labelledby="quick-answer" className="pt-4 pb-16 md:pb-20">
      <div className="container-page grid gap-6 lg:grid-cols-[1.2fr_1fr]">
        <div className="relative overflow-hidden rounded-3xl border border-brand-100 bg-white p-7 shadow-soft md:p-9">
          <div aria-hidden className="absolute inset-y-0 left-0 w-1.5 bg-saffron-500" />
          <h2
            id="quick-answer"
            className="flex items-center gap-2 font-sans text-sm font-bold tracking-[0.14em] text-brand-600 uppercase"
          >
            <Lightbulb className="size-4" aria-hidden />
            Quick answer
          </h2>
          <p className="mt-4 text-lg leading-relaxed text-ink md:text-xl">{answer}</p>
          {(reviewed || source) && (
            <p className="mt-6 flex items-start gap-2 text-sm text-ink-soft">
              <CalendarClock className="mt-0.5 size-4 shrink-0" aria-hidden />
              {reviewed ? (
                <span>
                  Last reviewed <time dateTime={reviewed}>{formatDate(reviewed)}</time> by the
                  Aspire EduTech admissions team
                </span>
              ) : (
                <span>{source}</span>
              )}
            </p>
          )}
        </div>
        <dl className="grid grid-cols-2 gap-3">
          {facts.map((f) => (
            <div key={f.label} className="rounded-2xl border border-line bg-white p-4">
              <dt className="text-xs font-bold tracking-[0.12em] text-ink-soft uppercase">
                {f.label}
              </dt>
              <dd className="mt-1.5 text-sm leading-snug font-semibold text-ink">{f.value}</dd>
            </div>
          ))}
        </dl>
      </div>
    </section>
  );
}
