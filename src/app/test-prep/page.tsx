import { ArrowRight, Lightbulb } from "lucide-react";
import type { Metadata } from "next";
import Link from "next/link";

import { Reveal, RevealGroup, RevealItem } from "@/components/motion/reveal";
import { CtaBand } from "@/components/sections/cta-band";
import { FaqSection } from "@/components/sections/faq-section";
import { IncludedAndAudience, ProcessSteps } from "@/components/sections/inner/blocks";
import { PageHero } from "@/components/sections/inner/page-hero";
import { Picture } from "@/components/shared/picture";
import { SectionHeading } from "@/components/shared/section-heading";
import { exams } from "@/data/exams";
import { testPrepFaqs } from "@/data/faqs";
import { examTips, testPrepProcess, testPrepWhy } from "@/data/services";
import { pageMetadata } from "@/lib/seo";

export const metadata: Metadata = pageMetadata({
  title: "Test Preparation — SAT, GRE & GMAT Coaching in Pune",
  description:
    "Top-rated SAT, GRE and GMAT coaching in Wakad, Pune for study abroad aspirants. Free assessment, personalised study plans, weekly mock tests and expert trainers with proven results.",
  path: "/test-prep/",
});

export default function TestPrepPage() {
  return (
    <>
      <PageHero
        crumbs={[{ name: "Test Prep", path: "/test-prep/" }]}
        eyebrow="Test preparation"
        title="Test preparation at Aspire EduTech"
        intro="Achieve top scores with expert-led training for global exams. Personalised coaching for the SAT, GRE, GMAT and more — designed for students planning to study abroad."
        image={{
          name: "test-prep-study",
          alt: "Student studying with a pile of books at a library desk",
        }}
      />

      {/* Exams */}
      <section aria-labelledby="exams-title" className="section">
        <div className="container-page">
          <SectionHeading
            id="exams-title"
            eyebrow="Choose your exam"
            title="Top-rated test preparation for study abroad"
            intro="Coaching designed to help you excel in the SAT, GRE and GMAT — the exams that open doors to study abroad programmes."
          />
          <RevealGroup as="ul" className="mt-12 grid gap-6 md:grid-cols-3">
            {exams.map((e) => (
              <RevealItem as="li" key={e.slug}>
                <article className="gradient-border group relative flex h-full flex-col rounded-3xl border border-line bg-white p-8 shadow-soft transition-[transform,box-shadow] duration-300 hover:-translate-y-1.5 hover:shadow-lift">
                  <p className="text-xs font-bold tracking-[0.16em] text-brand-600 uppercase">
                    {e.audience}
                  </p>
                  <h3 className="mt-3 font-display text-4xl font-semibold">
                    <Link href={e.href} className="after:absolute after:inset-0 after:rounded-3xl">
                      {e.name}
                    </Link>
                  </h3>
                  <p className="mt-4 leading-relaxed text-ink-soft">{e.cardText}</p>
                  <dl className="mt-6 grid grid-cols-2 gap-3 border-t border-line pt-6 text-sm">
                    <div>
                      <dt className="text-ink-soft">Score range</dt>
                      <dd className="font-semibold text-ink">{e.scoring.range}</dd>
                    </div>
                    <div>
                      <dt className="text-ink-soft">Duration</dt>
                      <dd className="font-semibold text-ink">{e.facts[1].value}</dd>
                    </div>
                  </dl>
                  <span className="mt-auto inline-flex items-center gap-1.5 pt-8 text-sm font-semibold text-brand-600">
                    {e.name} preparation
                    <ArrowRight
                      className="size-4 transition-transform group-hover:translate-x-1"
                      aria-hidden
                    />
                  </span>
                </article>
              </RevealItem>
            ))}
          </RevealGroup>
        </div>
      </section>

      <ProcessSteps
        id="process-title"
        title="Our preparation process"
        intro="Structured and student-focused — guiding you from assessment to final mocks, with expert-led sessions and personalised support at every step."
        steps={testPrepProcess}
        className="bg-white"
      />

      {/* Why Aspire */}
      <section aria-labelledby="why-title" className="section">
        <div className="container-page grid items-center gap-12 lg:grid-cols-2 lg:gap-20">
          <Reveal className="relative order-last lg:order-first">
            <div className="overflow-hidden rounded-[2rem] shadow-lift">
              <Picture
                name="test-prep-student"
                alt="Student taking a practice test in a classroom"
                sizes="(min-width: 1024px) 560px, 100vw"
                imgClassName="aspect-[4/5] w-full object-cover"
              />
            </div>
          </Reveal>
          <div>
            <SectionHeading id="why-title" eyebrow="Why Aspire" title="Why Aspire for test prep?" />
            <ol className="mt-10 space-y-8">
              {testPrepWhy.map((w, i) => (
                <li key={w.title} className="flex gap-5">
                  <span className="font-display text-3xl font-semibold text-saffron-500">
                    {String(i + 1).padStart(2, "0")}
                  </span>
                  <div>
                    <h3 className="font-sans text-lg font-bold">{w.title}</h3>
                    <p className="mt-2 leading-relaxed text-ink-soft">{w.text}</p>
                  </div>
                </li>
              ))}
            </ol>
          </div>
        </div>
      </section>

      <IncludedAndAudience
        includedTitle="Exam preparation tips for study abroad aspirants"
        included={examTips}
        audience={[
          "School students preparing for the SAT",
          "Graduates and final-year students taking the GRE",
          "Working professionals preparing for the GMAT",
          "Students who also need IELTS or other entrance-exam guidance",
        ]}
      />

      <section aria-label="Exams we cover" className="pb-4">
        <div className="container-page">
          <div className="flex gap-4 rounded-3xl border border-line bg-white p-6 md:items-center md:p-8">
            <span className="grid size-12 shrink-0 place-items-center rounded-2xl bg-saffron-50 text-saffron-700">
              <Lightbulb className="size-6" aria-hidden />
            </span>
            <p className="text-ink-soft">
              <strong className="text-ink">Planning to study abroad?</strong> Depending on your
              course and country you may need IELTS, TOEFL, GRE, GMAT, SAT or PTE. We guide you not
              only with admissions and visas but also with an exam strategy to help you score your
              best.
            </p>
          </div>
        </div>
      </section>

      <FaqSection faqs={testPrepFaqs} title="Test prep FAQs" />
      <CtaBand />
    </>
  );
}
