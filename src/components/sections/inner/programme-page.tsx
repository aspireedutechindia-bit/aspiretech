import { ArrowRight, CalendarDays, Info } from "lucide-react";
import Link from "next/link";

import { AlertsSignup, type alertCourses } from "@/components/forms/alerts-signup";
import { RevealGroup, RevealItem } from "@/components/motion/reveal";
import { CtaBand } from "@/components/sections/cta-band";
import { FaqSection } from "@/components/sections/faq-section";
import { IncludedAndAudience, ProcessSteps } from "@/components/sections/inner/blocks";
import { PageHero } from "@/components/sections/inner/page-hero";
import { QuickAnswer } from "@/components/sections/inner/quick-answer";
import { SectionHeading } from "@/components/shared/section-heading";
import { getProgramme, programmes } from "@/data/admissions";
import { streams } from "@/data/colleges";

/** Course pre-selected in the WhatsApp alerts sign-up on each programme page. */
const alertCourse: Record<string, (typeof alertCourses)[number]> = {
  "mba-admission": "MBA / MMS (CAT / MAH-CET)",
  "engineering-admission": "Engineering (MHT-CET / JEE)",
  "medical-admission": "Medical (NEET)",
  "law-admission": "Law (CLAT / MAH-LLB CET)",
  "bba-admission": "BBA / BMS / BCA",
  "other-admissions": "Other course",
};

/** Guides linked under each programme's "typical admission year". */
const dateGuides: Record<string, { href: string; label: string }[]> = {
  "mba-admission": [
    { href: "/mba-admission-after-results/", label: "What to do after your CAT / CET result" },
    { href: "/cap-round-guide/", label: "How CAP rounds work" },
  ],
  "engineering-admission": [{ href: "/cap-round-guide/", label: "How CAP rounds work" }],
  "law-admission": [{ href: "/cap-round-guide/", label: "How CAP rounds work" }],
  "bba-admission": [{ href: "/cap-round-guide/", label: "How CAP rounds work" }],
};

/** Shared layout for the admission programme pages (MBA, engineering, medical, law, BBA, other). */
export function ProgrammePage({ slug }: { slug: string }) {
  const p = getProgramme(slug);
  const others = programmes.filter((o) => o.slug !== slug);
  const collegeList = streams.find((s) => s.programmeHref === p.href);

  return (
    <>
      <PageHero
        crumbs={[
          { name: "Admission Counselling", path: "/admission-counselling/" },
          { name: p.label, path: p.href },
        ]}
        eyebrow="Admission guidance · Pune & Mumbai"
        title={p.title}
        intro={p.heroIntro}
        image={p.image}
      >
        <ul aria-label="Exams and processes covered" className="mt-8 flex flex-wrap gap-2">
          {p.exams.map((e) => (
            <li
              key={e}
              className="rounded-full border border-line bg-white px-3.5 py-1.5 text-sm font-semibold text-ink"
            >
              {e}
            </li>
          ))}
        </ul>
      </PageHero>

      {p.quick && (
        <QuickAnswer answer={p.quick.answer} reviewed={p.quick.reviewed} facts={p.quick.facts} />
      )}

      {/* Overview + eligibility */}
      <section
        aria-labelledby="overview-title"
        className={p.quick ? "section pt-0 md:pt-4" : "section"}
      >
        <div className="container-page grid gap-12 lg:grid-cols-[1.1fr_1fr] lg:gap-20">
          <div>
            <SectionHeading
              id="overview-title"
              eyebrow="Overview"
              title={p.overviewTitle ?? "How admission works"}
            />
            <div className="prose-body mt-6">
              {p.overview.map((para) => (
                <p key={para.slice(0, 32)}>{para}</p>
              ))}
            </div>
            {collegeList && (
              <Link
                href={collegeList.href}
                className="group mt-8 flex items-center gap-4 rounded-2xl border border-line bg-white p-4 pr-5 shadow-soft transition-shadow hover:shadow-lift"
              >
                <span className="grid size-11 shrink-0 place-items-center rounded-xl bg-saffron-100 text-saffron-700">
                  <collegeList.icon className="size-5" aria-hidden />
                </span>
                <span className="flex-1">
                  <span className="block font-semibold text-ink">
                    Browse top {collegeList.noun} colleges
                  </span>
                  <span className="block text-sm text-ink-soft">
                    {collegeList.colleges.length} colleges with fees and cut-offs — apply for merit
                    or management quota admission
                  </span>
                </span>
                <ArrowRight
                  className="size-5 text-brand-600 transition-transform group-hover:translate-x-1"
                  aria-hidden
                />
              </Link>
            )}
          </div>
          <div className="self-start rounded-3xl border border-line bg-white p-8 shadow-soft md:p-10">
            <h3 className="font-sans text-lg font-bold">Eligibility at a glance</h3>
            <ul className="mt-6 space-y-4">
              {p.eligibility.map((e) => (
                <li key={e} className="flex gap-3 leading-relaxed text-ink">
                  <span
                    aria-hidden
                    className="mt-2.5 size-1.5 shrink-0 rounded-full bg-saffron-500"
                  />
                  {e}
                </li>
              ))}
            </ul>
            <p className="mt-7 flex gap-2.5 rounded-2xl bg-brand-50 p-4 text-sm text-brand-800">
              <Info className="mt-0.5 size-4 shrink-0" aria-hidden />
              Rules change every year. We check the latest official notices with you before every
              step.
            </p>
          </div>
        </div>
      </section>

      {p.courses && (
        <section aria-labelledby="courses-title" className="section bg-white">
          <div className="container-page">
            <SectionHeading id="courses-title" eyebrow="Courses" title="Courses we guide you for" />
            <RevealGroup as="ul" className="mt-12 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
              {p.courses.map((c) => (
                <RevealItem
                  as="li"
                  key={c.title}
                  className="rounded-3xl border border-line bg-paper p-6"
                >
                  <h3 className="font-sans text-base font-bold">{c.title}</h3>
                  <p className="mt-1.5 text-sm leading-relaxed text-ink-soft">{c.text}</p>
                </RevealItem>
              ))}
            </RevealGroup>
          </div>
        </section>
      )}

      <ProcessSteps
        id="steps-title"
        eyebrow="How we guide you"
        title="Step by step, from scores to seat"
        steps={p.steps}
        className={p.courses ? undefined : "bg-white"}
      />

      {/* Typical timeline */}
      <section
        aria-labelledby="timeline-title"
        className={p.courses ? "section bg-white" : "section"}
      >
        <div className="container-page">
          <SectionHeading
            id="timeline-title"
            eyebrow="Key dates"
            title="A typical admission year"
            intro="Exact dates change every year and are announced in official notices — we track them for you so nothing is missed."
          />
          <ol className="mt-12 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
            {p.timeline.map((t) => (
              <li key={t.when} className="rounded-3xl border border-line bg-white p-6 shadow-soft">
                <p className="flex items-center gap-2 text-sm font-bold text-brand-600">
                  <CalendarDays className="size-4" aria-hidden />
                  {t.when}
                </p>
                <p className="mt-2 font-semibold text-ink">{t.what}</p>
              </li>
            ))}
          </ol>
          <ul className="mt-8 flex flex-wrap gap-x-6 gap-y-3">
            {[
              { href: "/admission-calendar/", label: "All 2027 exam and CAP dates" },
              ...(dateGuides[p.slug] ?? []),
            ].map((l) => (
              <li key={l.href}>
                <Link
                  href={l.href}
                  className="inline-flex items-center gap-1.5 font-semibold text-brand-600 hover:text-brand-700"
                >
                  {l.label} <ArrowRight className="size-4" aria-hidden />
                </Link>
              </li>
            ))}
          </ul>
        </div>
      </section>

      <IncludedAndAudience included={p.included} audience={p.audience} />

      {/* Other programmes */}
      <section aria-labelledby="more-title" className="section">
        <div className="container-page">
          <SectionHeading
            id="more-title"
            eyebrow="Explore more"
            title="Other admissions we guide"
          />
          <ul className="mt-12 grid gap-5 md:grid-cols-3">
            {others.map((o) => (
              <li key={o.slug}>
                <Link
                  href={o.href}
                  className="group flex h-full flex-col rounded-3xl border border-line bg-white p-6 shadow-soft transition-[transform,box-shadow] hover:-translate-y-1 hover:shadow-lift"
                >
                  <span className="grid size-11 place-items-center rounded-xl bg-brand-50 text-brand-600">
                    <o.icon className="size-5" aria-hidden />
                  </span>
                  <span className="mt-5 font-sans text-lg font-bold text-ink">{o.label}</span>
                  <span className="mt-1.5 text-sm leading-relaxed text-ink-soft">{o.summary}</span>
                  <span className="mt-auto inline-flex items-center gap-1.5 pt-5 text-sm font-semibold text-brand-600">
                    Learn more
                    <ArrowRight
                      className="size-4 transition-transform group-hover:translate-x-1"
                      aria-hidden
                    />
                  </span>
                </Link>
              </li>
            ))}
          </ul>
        </div>
      </section>

      <section aria-label="WhatsApp alerts" className="section bg-white pb-0 md:pb-0">
        <div className="container-page max-w-4xl">
          <AlertsSignup course={alertCourse[p.slug]} />
        </div>
      </section>

      <FaqSection faqs={p.faqs} title={`${p.label} admission FAQs`} className="bg-white" />
      <CtaBand
        title="Talk to an admission counsellor — free"
        text="Share your scores and goals, and we'll help you plan the right colleges and every step of the admission process."
      />
    </>
  );
}
