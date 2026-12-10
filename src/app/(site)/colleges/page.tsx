import { ArrowRight, Info } from "lucide-react";
import type { Metadata } from "next";
import Link from "next/link";

import { ApplyButton } from "@/components/apply/apply-button";
import { RevealGroup, RevealItem } from "@/components/motion/reveal";
import { CtaBand } from "@/components/sections/cta-band";
import { ProcessSteps } from "@/components/sections/inner/blocks";
import { PageHero } from "@/components/sections/inner/page-hero";
import { SectionHeading } from "@/components/shared/section-heading";
import { buttonVariants } from "@/components/ui/button";
import { applyHref, collegesDisclaimer, regionLabels, streams, type Region } from "@/data/colleges";
import { pageMetadata } from "@/lib/seo";

export const metadata: Metadata = pageMetadata({
  title: "Top Colleges in Pune, Mumbai & India",
  description:
    "Top engineering, MBBS, MBA, law and BBA colleges in Pune, Mumbai and across India with fees, placements and cut-offs. Apply for merit or management quota help.",
  path: "/colleges/",
});

const applySteps = [
  {
    title: "Pick your colleges",
    text: "Browse the lists and choose the colleges you're aiming for — or ask us to suggest them.",
  },
  {
    title: "Apply with Aspire",
    text: "Fill in the short application form. It's free and takes about two minutes.",
  },
  {
    title: "Talk to a counsellor",
    text: "We call you to understand your scores, preferences and budget, and build a realistic college list.",
  },
  {
    title: "We guide every step",
    text: "Entrance exams, registrations, documents, CAP rounds, the college's own process and management quota seats — until you're admitted.",
  },
];

export default function CollegesPage() {
  return (
    <>
      <PageHero
        crumbs={[{ name: "Colleges", path: "/colleges/" }]}
        eyebrow="Colleges"
        title="Top colleges in Pune, Mumbai & across India"
        intro="Engineering, MBBS, MBA, law and BBA — see fees, placements and cut-offs, then apply. We'll help you get admission through merit rounds or the management quota."
        image={{
          name: "about-classroom",
          alt: "Students in a classroom listening to a mentor",
        }}
        primaryCta={{ label: "Apply now", href: applyHref() }}
      />

      <section aria-labelledby="streams-title" className="section">
        <div className="container-page">
          <SectionHeading
            id="streams-title"
            eyebrow="Choose a course"
            title="Browse colleges by course"
          />
          <RevealGroup as="ul" className="mt-12 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
            {streams.map((s) => {
              const counts = (["Pune", "Mumbai", "Maharashtra", "India"] as Region[])
                .map((r) => ({ r, n: s.colleges.filter((c) => c.region === r).length }))
                .filter((x) => x.n > 0);
              return (
                <RevealItem as="li" key={s.key}>
                  <Link
                    href={s.href}
                    className="gradient-border group flex h-full flex-col rounded-3xl border border-line bg-white p-7 shadow-soft transition-[transform,box-shadow] hover:-translate-y-1 hover:shadow-lift"
                  >
                    <span className="grid size-12 place-items-center rounded-2xl bg-brand-50 text-brand-600 transition-colors group-hover:bg-brand-500 group-hover:text-white">
                      <s.icon className="size-6" aria-hidden />
                    </span>
                    <span className="mt-6 font-display text-2xl font-semibold text-ink">
                      {s.title}
                    </span>
                    <span className="mt-1 text-sm font-semibold text-ink-soft">{s.label}</span>
                    <span className="mt-4 text-sm leading-relaxed text-ink-soft">{s.intro}</span>
                    <span className="mt-6 flex flex-wrap gap-2 text-xs font-bold">
                      {counts.map(({ r, n }) => (
                        <span
                          key={r}
                          className={
                            r === "Pune"
                              ? "rounded-full bg-saffron-100 px-2.5 py-1 text-saffron-700"
                              : "rounded-full bg-brand-50 px-2.5 py-1 text-brand-700"
                          }
                        >
                          {regionLabels[r]} · {n}
                        </span>
                      ))}
                    </span>
                    <span className="mt-auto inline-flex items-center gap-1.5 pt-6 text-sm font-semibold text-brand-600">
                      See all {s.colleges.length} colleges
                      <ArrowRight
                        className="size-4 transition-transform group-hover:translate-x-1"
                        aria-hidden
                      />
                    </span>
                  </Link>
                </RevealItem>
              );
            })}
            <RevealItem
              as="li"
              className="flex flex-col justify-between gap-6 rounded-3xl bg-ink p-7 text-white"
            >
              <div>
                <p className="font-display text-2xl">Get admission with Aspire</p>
                <p className="mt-3 leading-relaxed text-white/75">
                  Through merit rounds or the management quota (paid seats) — a 100% legal,
                  transparent process, with 20+ years of experience behind it.
                </p>
              </div>
              <ApplyButton className={buttonVariants({ size: "lg", className: "self-start" })}>
                Apply for admission <ArrowRight />
              </ApplyButton>
            </RevealItem>
          </RevealGroup>
          <p className="mt-10 flex gap-2.5 rounded-2xl bg-brand-50 p-4 text-sm leading-relaxed text-brand-800">
            <Info className="mt-0.5 size-4 shrink-0" aria-hidden />
            {collegesDisclaimer}
          </p>
        </div>
      </section>

      <ProcessSteps
        id="apply-steps-title"
        eyebrow="How applying works"
        title="From college list to admission"
        steps={applySteps}
        className="bg-white"
      />

      <CtaBand
        title="Looking for a college that isn't listed?"
        text="We guide admissions to many more colleges across Maharashtra and India — and for pharmacy, architecture and other programmes too. Talk to us, free."
      />
    </>
  );
}
