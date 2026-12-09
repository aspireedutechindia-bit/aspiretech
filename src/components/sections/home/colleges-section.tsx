import { ArrowRight, Info } from "lucide-react";
import Link from "next/link";

import { RevealGroup, RevealItem } from "@/components/motion/reveal";
import { SectionHeading } from "@/components/shared/section-heading";
import { Button } from "@/components/ui/button";
import { applyHref, featuredColleges, streams } from "@/data/colleges";
import { cn } from "@/lib/utils";

/** Homepage: a few popular colleges per course, linking to the full lists and the apply form. */
export function CollegesSection() {
  return (
    <section aria-labelledby="colleges-title" className="section bg-white">
      <div className="container-page">
        <div className="flex flex-col gap-6 lg:flex-row lg:items-end lg:justify-between">
          <SectionHeading
            id="colleges-title"
            eyebrow="Colleges"
            title="Popular colleges in Pune & Mumbai"
            intro="A few of the MBA, law and engineering colleges our students aim for. Pick one and apply — we'll guide you through its admission process."
          />
          <Button asChild variant="outline" size="lg" className="self-start lg:self-auto">
            <Link href="/colleges/">
              Browse all colleges <ArrowRight />
            </Link>
          </Button>
        </div>

        <RevealGroup as="ul" className="mt-12 grid grid-cols-1 gap-6 lg:grid-cols-3">
          {streams.map((s) => (
            <RevealItem
              as="li"
              key={s.key}
              className="flex min-w-0 flex-col rounded-3xl border border-line bg-paper p-6 sm:p-7"
            >
              <div className="flex items-center gap-4">
                <span className="grid size-12 shrink-0 place-items-center rounded-2xl bg-white text-brand-600 shadow-soft">
                  <s.icon className="size-6" aria-hidden />
                </span>
                <div>
                  <h3 className="font-display text-xl font-semibold text-ink">{s.title}</h3>
                  <p className="text-sm text-ink-soft">{s.label}</p>
                </div>
              </div>

              <ul className="mt-6 divide-y divide-line rounded-2xl border border-line bg-white">
                {featuredColleges(s).map((c) => (
                  <li key={c.slug} className="flex items-center gap-3 px-4 py-3">
                    <span className="min-w-0 flex-1">
                      <span className="block truncate font-semibold text-ink" title={c.name}>
                        {c.short ?? c.name}
                      </span>
                      <span className="mt-0.5 flex items-center gap-1.5 text-xs text-ink-soft">
                        <span
                          className={cn(
                            "rounded-full px-2 py-px font-bold",
                            c.city === "Pune"
                              ? "bg-saffron-100 text-saffron-700"
                              : "bg-brand-50 text-brand-700",
                          )}
                        >
                          {c.city}
                        </span>
                        {c.area}
                      </span>
                    </span>
                    <Link
                      href={applyHref(c.slug)}
                      className="shrink-0 rounded-full px-3 py-1.5 text-sm font-bold text-brand-600 transition-colors hover:bg-brand-50"
                    >
                      Apply<span className="sr-only"> for admission guidance: {c.name}</span>
                    </Link>
                  </li>
                ))}
              </ul>

              <Link
                href={s.href}
                className="group mt-auto inline-flex items-center gap-1.5 self-start pt-6 text-sm font-semibold text-brand-600 hover:text-brand-700"
              >
                See all {s.colleges.length} {s.noun} colleges
                <ArrowRight
                  className="size-4 transition-transform group-hover:translate-x-1"
                  aria-hidden
                />
              </Link>
            </RevealItem>
          ))}
        </RevealGroup>

        <div className="mt-10 flex flex-col gap-5 rounded-3xl bg-ink p-6 text-white sm:flex-row sm:items-center sm:justify-between sm:p-8">
          <div>
            <p className="font-display text-xl">Aiming for a college that isn&apos;t listed?</p>
            <p className="mt-1 text-sm text-white/70">
              We guide admissions to many more colleges in Pune and Mumbai — tell us your choice.
            </p>
          </div>
          <Button asChild size="lg" className="shrink-0">
            <Link href={applyHref()}>
              Apply now <ArrowRight />
            </Link>
          </Button>
        </div>
        <p className="mt-5 flex gap-2 text-xs leading-relaxed text-ink-soft">
          <Info className="mt-px size-3.5 shrink-0" aria-hidden />
          Aspire is an independent counselling service, not affiliated with these colleges.
          Admission is through each college&apos;s official process.
        </p>
      </div>
    </section>
  );
}
