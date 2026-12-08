import { ArrowRight, Clock, Globe2, Target, Trophy } from "lucide-react";
import Link from "next/link";

import { Reveal, RevealGroup, RevealItem } from "@/components/motion/reveal";
import { CtaBand } from "@/components/sections/cta-band";
import { FaqSection } from "@/components/sections/faq-section";
import { IncludedAndAudience, ProcessSteps } from "@/components/sections/inner/blocks";
import { PageHero } from "@/components/sections/inner/page-hero";
import { Picture } from "@/components/shared/picture";
import { SectionHeading } from "@/components/shared/section-heading";
import { type Exam, coachingFeatures, exams } from "@/data/exams";
import type { Faq } from "@/data/faqs";
import { testPrepProcess } from "@/data/services";

const factIcons = [Target, Clock, Trophy, Globe2];

export function ExamPage({ exam, faqs }: { exam: Exam; faqs: Faq[] }) {
  const others = exams.filter((e) => e.slug !== exam.slug);

  return (
    <>
      <PageHero
        crumbs={[
          { name: "Test Prep", path: "/test-prep/" },
          { name: `${exam.name} Preparation`, path: exam.href },
        ]}
        eyebrow={`${exam.name} coaching · ${exam.audience}`}
        title={exam.heroTitle}
        intro={exam.heroText}
        image={exam.image}
      >
        <dl className="mt-10 grid max-w-xl grid-cols-2 gap-3 sm:grid-cols-4">
          {exam.facts.map((f, i) => {
            const Icon = factIcons[i % factIcons.length];
            return (
              <div
                key={f.label}
                className="rounded-2xl border border-line bg-white/80 p-3.5 backdrop-blur"
              >
                <dt className="flex items-center gap-1.5 text-xs font-semibold text-ink-soft">
                  <Icon className="size-3.5 text-saffron-600" aria-hidden />
                  {f.label}
                </dt>
                <dd className="mt-1 text-sm font-bold text-ink">{f.value}</dd>
              </div>
            );
          })}
        </dl>
      </PageHero>

      {/* Overview */}
      <section aria-labelledby="overview-title" className="section">
        <div className="container-page grid items-center gap-12 lg:grid-cols-2 lg:gap-20">
          <div>
            <SectionHeading
              id="overview-title"
              eyebrow={`${exam.name} overview`}
              title={`What is the ${exam.name}?`}
            />
            <div className="prose-body mt-6">
              {exam.overview.map((p) => (
                <p key={p}>{p}</p>
              ))}
            </div>
          </div>
          <Reveal className="overflow-hidden rounded-[2rem] shadow-lift">
            <Picture
              name={exam.secondaryImage.name}
              alt={exam.secondaryImage.alt}
              sizes="(min-width: 1024px) 560px, 100vw"
              imgClassName="aspect-[4/3] w-full object-cover"
            />
          </Reveal>
        </div>
      </section>

      {/* Format & scoring */}
      <section aria-labelledby="format-title" className="section bg-white">
        <div className="container-page">
          <SectionHeading
            id="format-title"
            eyebrow="Exam format"
            title={`${exam.name} structure — understand the exam before you prepare`}
          />
          <div className="mt-12 grid gap-8 lg:grid-cols-[1.6fr_1fr]">
            <div className="self-start overflow-x-auto rounded-3xl border border-line">
              <table className="w-full min-w-[36rem] text-left text-sm md:text-[0.9375rem]">
                <caption className="sr-only">
                  {exam.name} sections, timing and question count
                </caption>
                <thead className="bg-ink text-white">
                  <tr>
                    <th scope="col" className="px-5 py-4 font-semibold">
                      Section
                    </th>
                    <th scope="col" className="px-5 py-4 font-semibold">
                      Duration
                    </th>
                    <th scope="col" className="px-5 py-4 font-semibold">
                      Questions
                    </th>
                    <th scope="col" className="px-5 py-4 font-semibold">
                      What it tests
                    </th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-line bg-white">
                  {exam.sections.map((s) => (
                    <tr key={s.name} className="align-top">
                      <th scope="row" className="px-5 py-5 font-semibold text-ink">
                        {s.name}
                      </th>
                      <td className="px-5 py-5 whitespace-nowrap text-ink">{s.duration}</td>
                      <td className="px-5 py-5 whitespace-nowrap text-ink">{s.questions}</td>
                      <td className="px-5 py-5 leading-relaxed text-ink-soft">{s.focus}</td>
                    </tr>
                  ))}
                </tbody>
                <tfoot className="bg-paper">
                  <tr>
                    <th scope="row" className="px-5 py-4 font-semibold text-ink">
                      Total
                    </th>
                    <td colSpan={3} className="px-5 py-4 text-ink-soft">
                      {exam.totalTime}
                    </td>
                  </tr>
                </tfoot>
              </table>
            </div>

            <div className="relative overflow-hidden rounded-3xl bg-gradient-to-br from-brand-700 to-plum-600 p-8 text-white shadow-lift">
              <div aria-hidden className="dot-grid absolute inset-0 opacity-20 invert" />
              <p className="relative text-xs font-bold tracking-[0.18em] text-saffron-300 uppercase">
                Total score range
              </p>
              <p className="relative mt-3 font-display text-5xl font-semibold">
                {exam.scoring.range}
              </p>
              <p className="relative mt-4 leading-relaxed text-white/80">{exam.scoring.detail}</p>
              <div className="relative mt-8 border-t border-white/15 pt-6">
                <p className="text-sm font-semibold">Accepted for admissions in</p>
                <ul className="mt-3 flex flex-wrap gap-2">
                  {exam.acceptedIn.map((c) => (
                    <li
                      key={c}
                      className="rounded-full bg-white/10 px-3 py-1 text-sm ring-1 ring-white/20"
                    >
                      {c}
                    </li>
                  ))}
                </ul>
              </div>
            </div>
          </div>
          <p className="mt-8 max-w-3xl text-ink-soft">{exam.acceptanceText}</p>
        </div>
      </section>

      {/* How our coaching works */}
      <section aria-labelledby="coaching-title" className="section">
        <div className="container-page">
          <SectionHeading
            id="coaching-title"
            eyebrow={`Why choose Aspire for ${exam.name} coaching`}
            title="How our coaching works"
            intro={`We go beyond test prep — we build your foundation for global success. Expert mentors, proven strategies and a personalised plan help you reach a top ${exam.name} score and stand out in competitive applications.`}
          />
          <RevealGroup as="ul" className="mt-12 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
            {coachingFeatures.map((f, i) => (
              <RevealItem
                as="li"
                key={f.title}
                className="gradient-border rounded-3xl border border-line bg-white p-7 shadow-soft transition-[transform,box-shadow] duration-300 hover:-translate-y-1 hover:shadow-lift"
              >
                <span className="font-display text-sm font-semibold text-saffron-600">
                  {String(i + 1).padStart(2, "0")}
                </span>
                <h3 className="mt-3 font-sans text-lg font-bold">{f.title}</h3>
                <p className="mt-2 leading-relaxed text-ink-soft">{f.text}</p>
              </RevealItem>
            ))}
          </RevealGroup>
        </div>
      </section>

      <IncludedAndAudience
        includedTitle={`Your ${exam.name} programme includes`}
        included={[
          "Diagnostic test & target-score plan",
          "Personalised study plan",
          "Experienced mentors",
          "Weekly full-length mock tests",
          "Detailed performance analysis",
          "On-demand doubt clearing",
          "Time-management strategies",
          "Admission & visa guidance",
        ]}
        audience={exam.whoFor}
      />

      <ProcessSteps
        id="process-title"
        title="Our preparation process"
        intro="Structured and student-focused — from your first assessment to the final mock."
        steps={testPrepProcess}
      />

      <FaqSection faqs={faqs} title={`${exam.name} preparation FAQs`} className="bg-white" />

      {/* Cross-links */}
      <section aria-labelledby="other-exams" className="pt-16 md:pt-24">
        <div className="container-page">
          <h2 id="other-exams" className="text-h3">
            Preparing for a different exam?
          </h2>
          <ul className="mt-6 grid gap-4 sm:grid-cols-2">
            {others.map((e) => (
              <li key={e.slug}>
                <Link
                  href={e.href}
                  className="group flex items-center justify-between gap-4 rounded-2xl border border-line bg-white p-6 transition-[box-shadow,border-color] hover:border-brand-200 hover:shadow-soft"
                >
                  <span>
                    <span className="block font-display text-2xl font-semibold text-ink">
                      {e.name}
                    </span>
                    <span className="mt-1 block text-sm text-ink-soft">{e.audience}</span>
                  </span>
                  <ArrowRight
                    className="size-5 text-brand-500 transition-transform group-hover:translate-x-1"
                    aria-hidden
                  />
                </Link>
              </li>
            ))}
          </ul>
        </div>
      </section>

      <CtaBand
        title="We provide expert education consulting for all study abroad needs"
        text={`Ready to start your ${exam.name} preparation? Book a free assessment and counselling session — no fees, no pressure, just honest advice.`}
      />
    </>
  );
}
