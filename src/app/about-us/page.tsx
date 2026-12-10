import { ArrowRight, Quote } from "lucide-react";
import type { Metadata } from "next";
import Link from "next/link";

import { Reveal, RevealGroup, RevealItem } from "@/components/motion/reveal";
import { CtaBand } from "@/components/sections/cta-band";
import { StatsBand } from "@/components/sections/home/stats-band";
import { AtAGlance } from "@/components/sections/inner/at-a-glance";
import { CheckList, ProcessSteps } from "@/components/sections/inner/blocks";
import { PageHero } from "@/components/sections/inner/page-hero";
import { Flag } from "@/components/shared/flag";
import { Picture } from "@/components/shared/picture";
import { SectionHeading } from "@/components/shared/section-heading";
import { Button } from "@/components/ui/button";
import { countries } from "@/data/countries";
import { aboutFeatures, aboutSteps, values, whyChooseUs } from "@/data/services";
import { site } from "@/data/site";
import { pageMetadata } from "@/lib/seo";

export const metadata: Metadata = pageMetadata({
  title: "About Us — 20+ Years of Admission Guidance",
  description:
    "Aspire EduTech, Wakad, Pune: 20+ years and 5340+ admissions guiding students into top engineering, MBBS, MBA and law colleges — plus study abroad and test prep.",
  path: "/about-us/",
});

export default function AboutPage() {
  return (
    <>
      <PageHero
        crumbs={[{ name: "About Us", path: "/about-us/" }]}
        eyebrow="About Aspire"
        title="Guiding Maharashtra's students to the right college"
        intro={`For over ${site.experienceYears} years, ${site.name} has helped students and families make one of their biggest decisions — which course, which college, and how to get there — with honest, personal guidance from Wakad, Pune.`}
        image={{
          name: "about-classroom",
          alt: "An Aspire mentor teaching a classroom of students",
        }}
      />

      <AtAGlance className="pt-4" />

      {/* Story */}
      <section aria-labelledby="story-title" className="section">
        <div className="container-page grid gap-12 lg:grid-cols-[1fr_1.1fr] lg:gap-20">
          <div>
            <SectionHeading
              id="story-title"
              eyebrow="Our story"
              title="Making admissions clear, transparent and stress-free"
            />
            <div className="prose-body mt-6">
              <p>
                Our story began with a single goal: to make the admission process clear, transparent
                and stress-free for students and their families.
              </p>
              <p>
                Today we help students from cities across Maharashtra secure admission to top
                colleges in Pune and Mumbai — for MBA, engineering, medical and other programmes.
                For students aiming overseas, we also offer study abroad counselling and SAT, GRE
                and GMAT preparation, all under one roof in Wakad, Pune.
              </p>
            </div>
            <figure className="mt-10 rounded-3xl border border-line bg-white p-7 shadow-soft">
              <Quote className="size-6 text-saffron-500" aria-hidden />
              <blockquote className="mt-3 font-display text-xl leading-snug text-ink md:text-2xl">
                At Aspire, we believe every student is unique. That&apos;s why our approach is
                rooted in customisation — from choosing the right course and college to every form,
                document and counselling round.
              </blockquote>
              <figcaption className="mt-4 text-sm font-semibold text-ink-soft">
                — Our approach
              </figcaption>
            </figure>
          </div>
          <div className="rounded-3xl border border-line bg-white p-8 shadow-soft md:p-10">
            <h3 className="font-sans text-lg font-bold">What sets us apart</h3>
            <CheckList items={aboutFeatures} className="mt-7" />
            <div className="mt-10 border-t border-line pt-8">
              <p className="text-xs font-bold tracking-[0.14em] text-ink-soft uppercase">
                Study abroad destinations
              </p>
              <ul className="mt-4 flex flex-wrap gap-2.5">
                {countries.map((c) => (
                  <li
                    key={c.code}
                    className="inline-flex items-center gap-2 rounded-full border border-line px-3.5 py-1.5 text-sm font-semibold text-ink"
                  >
                    <Flag code={c.code} /> {c.name}
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </div>
      </section>

      {/* Mission + values */}
      <section aria-labelledby="mission-title" className="section bg-white">
        <div className="container-page">
          <div className="grid gap-12 lg:grid-cols-2 lg:gap-20">
            <SectionHeading
              id="mission-title"
              eyebrow="Mission & values"
              title="Our mission: the right advice, at the right time, for every student"
            />
            <p className="self-end text-lead text-ink-soft">
              We combine years of expertise with a student-first approach to help you reach your
              academic goals with confidence and clarity — through one-on-one counselling, a
              realistic college plan and support at every step of the admission process.
            </p>
          </div>
          <RevealGroup as="ul" className="mt-14 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
            {values.map((v, i) => (
              <RevealItem as="li" key={v.title} className="rounded-3xl bg-paper p-7">
                <span className="font-display text-4xl font-semibold text-brand-200">
                  {String(i + 1).padStart(2, "0")}
                </span>
                <h3 className="mt-4 font-sans text-lg font-bold">{v.title}</h3>
                <p className="mt-2 leading-relaxed text-ink-soft">{v.text}</p>
              </RevealItem>
            ))}
          </RevealGroup>
        </div>
      </section>

      {/* Why students trust us */}
      <section aria-labelledby="trust-title" className="section">
        <div className="container-page grid items-center gap-12 lg:grid-cols-2 lg:gap-20">
          <Reveal className="relative">
            <div className="overflow-hidden rounded-[2rem] shadow-lift">
              <Picture
                name="team-discussion"
                alt="Students and mentors discussing study options around a table"
                sizes="(min-width: 1024px) 560px, 100vw"
                imgClassName="aspect-[4/3] w-full object-cover"
              />
            </div>
          </Reveal>
          <div>
            <SectionHeading
              id="trust-title"
              eyebrow="Why students trust us"
              title={`${site.experienceYears}+ years of guiding students`}
              intro="Personal attention, honest advice and careful tracking of every deadline — that is how we help students reach the colleges they are aiming for."
            />
            <ul className="mt-10 grid gap-6 sm:grid-cols-2">
              {whyChooseUs.map((w) => (
                <li key={w.title} className="flex gap-4">
                  <span className="grid size-11 shrink-0 place-items-center rounded-xl bg-brand-50 text-brand-600">
                    <w.icon className="size-5" aria-hidden />
                  </span>
                  <span>
                    <span className="block font-semibold text-ink">{w.title}</span>
                    <span className="mt-1 block text-sm leading-relaxed text-ink-soft">
                      {w.text}
                    </span>
                  </span>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </section>

      <StatsBand />

      <ProcessSteps
        id="steps-title"
        eyebrow="Get started"
        title="Three simple steps to get started"
        steps={aboutSteps}
      />

      <section aria-label="Explore our work" className="pb-4">
        <div className="container-page flex flex-col items-start justify-between gap-6 rounded-3xl border border-line bg-white p-8 sm:flex-row sm:items-center">
          <p className="max-w-xl text-lg text-ink">
            See how personalised coaching has helped students raise their SAT, GRE and GMAT scores.
          </p>
          <Button asChild variant="secondary">
            <Link href="/case-studies/">
              Read success stories <ArrowRight />
            </Link>
          </Button>
        </div>
      </section>

      <CtaBand />
    </>
  );
}
