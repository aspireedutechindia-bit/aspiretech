import { ArrowRight, FileText, MapPin } from "lucide-react";
import type { Metadata } from "next";
import Link from "next/link";

import { RevealGroup, RevealItem } from "@/components/motion/reveal";
import { CtaBand } from "@/components/sections/cta-band";
import { FaqSection } from "@/components/sections/faq-section";
import { IncludedAndAudience, ProcessSteps } from "@/components/sections/inner/blocks";
import { PageHero } from "@/components/sections/inner/page-hero";
import { SectionHeading } from "@/components/shared/section-heading";
import { admissionsOverview, programmes } from "@/data/admissions";
import { admissionFaqs } from "@/data/faqs";
import { pageMetadata } from "@/lib/seo";

export const metadata: Metadata = pageMetadata({
  title: "Admission Counselling for Top Colleges in Pune & Mumbai",
  description:
    "Admission guidance for students across Maharashtra: MBA/MMS, engineering (JEE Main, MHT-CET), medical (NEET) and other programmes at top colleges in Pune and Mumbai. Free first counselling in Wakad, Pune.",
  path: "/admission-counselling/",
});

export default function AdmissionCounsellingPage() {
  return (
    <>
      <PageHero
        crumbs={[{ name: "Admission Counselling", path: "/admission-counselling/" }]}
        eyebrow="Admission counselling"
        title="Admission guidance for top colleges in Pune & Mumbai"
        intro="We help students from cities across Maharashtra secure admission to their preferred colleges in Pune and Mumbai — for MBA, engineering, medical and other programmes."
        image={{
          name: "admission-counselling",
          alt: "An Aspire counsellor in a meeting with students at a table",
        }}
      />

      {/* Who we help */}
      <section aria-labelledby="intro-title" className="section">
        <div className="container-page grid gap-12 lg:grid-cols-2 lg:gap-20">
          <div>
            <SectionHeading
              id="intro-title"
              eyebrow="Students across Maharashtra"
              title="Dreaming of a top college in Pune or Mumbai?"
            />
            <div className="prose-body mt-6">
              <p>
                Pune and Mumbai are home to many of Maharashtra&apos;s most sought-after colleges —
                and every year students from across the state compete for their seats.
              </p>
              <p>
                Entrance exams, registrations, documents, CAP and counselling rounds: each step has
                its own rules and deadlines. We guide you through all of it, so you can focus on
                making the right choice for your future.
              </p>
            </div>
          </div>
          <div className="self-end rounded-3xl border border-line bg-white p-8 shadow-soft">
            <h3 className="flex items-center gap-2 font-sans text-lg font-bold">
              <MapPin className="size-5 text-saffron-600" aria-hidden />
              We guide students from cities like
            </h3>
            <ul className="mt-5 flex flex-wrap gap-2.5">
              {admissionsOverview.cities.map((c) => (
                <li
                  key={c}
                  className="rounded-full border border-line bg-paper px-3.5 py-1.5 text-sm font-semibold text-ink"
                >
                  {c}
                </li>
              ))}
              <li className="rounded-full px-1 py-1.5 text-sm font-semibold text-ink-soft">
                and across Maharashtra
              </li>
            </ul>
          </div>
        </div>
      </section>

      {/* Programmes */}
      <section aria-labelledby="programmes-title" className="section bg-white">
        <div className="container-page">
          <SectionHeading
            id="programmes-title"
            eyebrow="Programmes"
            title="Choose your programme"
            intro="Each programme has its own entrance exams and admission process. Pick yours to see how it works and how we help."
          />
          <RevealGroup as="ul" className="mt-12 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
            {programmes.map((p) => (
              <RevealItem as="li" key={p.slug}>
                <Link
                  href={p.href}
                  className="gradient-border group flex h-full flex-col rounded-3xl border border-line bg-paper p-6 transition-[transform,box-shadow] hover:-translate-y-1 hover:shadow-lift"
                >
                  <span className="grid size-12 place-items-center rounded-2xl bg-white text-brand-600 shadow-soft transition-colors group-hover:bg-brand-500 group-hover:text-white">
                    <p.icon className="size-6" aria-hidden />
                  </span>
                  <span className="mt-6 font-display text-xl font-semibold text-ink">
                    {p.label}
                  </span>
                  <span className="mt-2 text-sm leading-relaxed text-ink-soft">{p.summary}</span>
                  <span className="mt-auto inline-flex items-center gap-1.5 pt-6 text-sm font-semibold text-brand-600">
                    How it works
                    <ArrowRight
                      className="size-4 transition-transform group-hover:translate-x-1"
                      aria-hidden
                    />
                  </span>
                </Link>
              </RevealItem>
            ))}
          </RevealGroup>
        </div>
      </section>

      <ProcessSteps
        id="steps-title"
        eyebrow="How we guide you"
        title="From first conversation to your first day at college"
        steps={admissionsOverview.steps}
      />

      <IncludedAndAudience
        included={admissionsOverview.included}
        audience={admissionsOverview.audience}
      />

      <section aria-labelledby="docs-title" className="section">
        <div className="container-page">
          <SectionHeading
            id="docs-title"
            eyebrow="Documents"
            title="Keep these documents ready"
            intro="Missing or incorrect documents are one of the most common reasons students lose time — or a seat. We give you a checklist for your course and category."
          />
          <RevealGroup as="ul" className="mt-12 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
            {admissionsOverview.documents.map((d) => (
              <RevealItem
                as="li"
                key={d.title}
                className="flex gap-4 rounded-3xl border border-line bg-white p-6"
              >
                <span className="grid size-11 shrink-0 place-items-center rounded-xl bg-brand-50 text-brand-600">
                  <FileText className="size-5" aria-hidden />
                </span>
                <div>
                  <h3 className="font-sans text-base font-bold">{d.title}</h3>
                  <p className="mt-1.5 text-sm leading-relaxed text-ink-soft">{d.text}</p>
                </div>
              </RevealItem>
            ))}
          </RevealGroup>
        </div>
      </section>

      <FaqSection faqs={admissionFaqs} title="Admission counselling FAQs" className="bg-white" />
      <CtaBand />
    </>
  );
}
