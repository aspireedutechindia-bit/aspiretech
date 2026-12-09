import { ArrowRight, Info } from "lucide-react";
import type { Metadata } from "next";
import Link from "next/link";

import { RevealGroup, RevealItem } from "@/components/motion/reveal";
import { CtaBand } from "@/components/sections/cta-band";
import { ProcessSteps } from "@/components/sections/inner/blocks";
import { PageHero } from "@/components/sections/inner/page-hero";
import { SectionHeading } from "@/components/shared/section-heading";
import { applyHref, collegesDisclaimer, streams } from "@/data/colleges";
import { pageMetadata } from "@/lib/seo";

export const metadata: Metadata = pageMetadata({
  title: "Top MBA, Law & Engineering Colleges in Pune & Mumbai",
  description:
    "Browse well-known MBA, law and engineering colleges in Pune and Mumbai, see the entrance exams each one uses, and apply for free admission guidance from Aspire EduTech, Wakad, Pune.",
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
    text: "Entrance exams, registrations, documents, CAP rounds and the college's own process — until you're admitted.",
  },
];

export default function CollegesPage() {
  return (
    <>
      <PageHero
        crumbs={[{ name: "Colleges", path: "/colleges/" }]}
        eyebrow="Colleges"
        title="Top MBA, law & engineering colleges in Pune & Mumbai"
        intro="Browse well-known colleges, see which entrance exams and admission process each one uses, and apply — we'll guide you all the way to admission."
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
          <RevealGroup as="ul" className="mt-12 grid gap-5 md:grid-cols-3">
            {streams.map((s) => {
              const pune = s.colleges.filter((c) => c.city === "Pune").length;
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
                    <span className="mt-6 flex gap-2 text-xs font-bold">
                      <span className="rounded-full bg-saffron-100 px-2.5 py-1 text-saffron-700">
                        Pune · {pune}
                      </span>
                      <span className="rounded-full bg-brand-50 px-2.5 py-1 text-brand-700">
                        Mumbai · {s.colleges.length - pune}
                      </span>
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
        text="We guide admissions to many more colleges in Pune and Mumbai — and for medical, pharmacy and other programmes too. Talk to us, free."
      />
    </>
  );
}
