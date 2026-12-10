import { ArrowRight, Info } from "lucide-react";
import Link from "next/link";

import { ApplyButton } from "@/components/apply/apply-button";
import { RevealGroup, RevealItem } from "@/components/motion/reveal";
import { SectionHeading } from "@/components/shared/section-heading";
import { Button, buttonVariants } from "@/components/ui/button";
import { featuredColleges, streams } from "@/data/colleges";
import { cn } from "@/lib/utils";

/** Homepage: featured colleges per course, in a dark band. Each button opens the admission pop-up. */
export function CollegesSection() {
  return (
    <section aria-labelledby="colleges-title" className="section bg-ink text-white">
      <div className="container-page">
        <div className="flex flex-col gap-6 lg:flex-row lg:items-end lg:justify-between">
          <SectionHeading
            id="colleges-title"
            eyebrow="Featured colleges"
            title="Get admission in top colleges"
            intro="Engineering, MBA, law, BBA and MBBS colleges in Pune, Mumbai and across India. Tap a college — we'll help you get in through merit rounds, or direct admission under the management quota where the college offers it."
            invert
          />
          <Button asChild variant="outline-inverse" size="lg" className="self-start lg:self-auto">
            <Link href="/colleges/">
              Browse all colleges <ArrowRight />
            </Link>
          </Button>
        </div>

        <p className="mt-10 flex items-center gap-2 text-sm font-semibold text-white/70 md:hidden">
          Swipe to see all {streams.length} courses
          <ArrowRight className="size-4" aria-hidden />
        </p>
        <RevealGroup
          as="ul"
          className="relative -mx-5 mt-4 flex snap-x snap-mandatory scroll-px-5 [scrollbar-width:none] gap-4 overflow-x-auto px-5 pb-4 sm:-mx-6 sm:scroll-px-6 sm:px-6 md:mx-0 md:mt-12 md:grid md:grid-cols-2 md:gap-6 md:overflow-visible md:px-0 md:pb-0 xl:grid-cols-3"
        >
          {streams.map((s) => (
            <RevealItem
              as="li"
              key={s.key}
              className="flex w-[86%] min-w-0 shrink-0 snap-start flex-col rounded-3xl bg-paper p-5 text-ink sm:w-[70%] sm:p-7 md:w-auto"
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
                      <span
                        className="line-clamp-2 block leading-snug font-semibold text-ink"
                        title={c.name}
                      >
                        {c.short ?? c.name}
                      </span>
                      <span className="mt-0.5 flex min-w-0 items-center gap-1.5 text-xs text-ink-soft">
                        <span
                          className={cn(
                            "shrink-0 rounded-full px-2 py-px font-bold",
                            c.region === "Pune"
                              ? "bg-saffron-100 text-saffron-700"
                              : "bg-brand-50 text-brand-700",
                          )}
                        >
                          {c.city}
                        </span>
                        <span className="truncate">
                          {c.cutoff ? `Cut-off ${c.cutoff}` : c.fees ? c.fees : c.area}
                        </span>
                      </span>
                    </span>
                    <ApplyButton
                      college={c.slug}
                      className="shrink-0 rounded-full bg-saffron-500 px-3.5 py-1.5 text-sm font-bold whitespace-nowrap text-ink transition-colors hover:bg-saffron-400"
                    >
                      Enquire<span className="sr-only"> about admission: {c.name}</span>
                    </ApplyButton>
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

          <RevealItem
            as="li"
            className="flex w-[86%] min-w-0 shrink-0 snap-start flex-col justify-between gap-6 rounded-3xl bg-gradient-to-br from-brand-700 to-plum-600 p-6 text-white sm:w-[70%] sm:p-7 md:w-auto"
          >
            <div>
              <p className="font-display text-2xl">Aiming for a college that isn&apos;t listed?</p>
              <p className="mt-3 leading-relaxed text-white/75">
                We guide admissions to many more colleges across Maharashtra and India — on merit or
                through the management quota (paid seats). 100% legal, transparent process.
              </p>
            </div>
            <ApplyButton className={buttonVariants({ size: "lg", className: "self-start" })}>
              Apply for admission <ArrowRight aria-hidden />
            </ApplyButton>
          </RevealItem>
        </RevealGroup>

        <p className="mt-6 flex gap-2 text-xs leading-relaxed text-white/65">
          <Info className="mt-px size-3.5 shrink-0" aria-hidden />
          Fees and cut-offs are indicative. Aspire is an independent counselling service, not
          affiliated with these colleges; admission is through each college&apos;s official process.
        </p>
      </div>
    </section>
  );
}
