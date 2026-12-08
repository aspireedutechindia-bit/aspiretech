import { ArrowRight } from "lucide-react";
import type { Metadata } from "next";
import Link from "next/link";

import { RevealGroup, RevealItem } from "@/components/motion/reveal";
import { CtaBand } from "@/components/sections/cta-band";
import { FaqSection } from "@/components/sections/faq-section";
import { CheckList, IncludedAndAudience, ProcessSteps } from "@/components/sections/inner/blocks";
import { CountryCard } from "@/components/sections/inner/country-card";
import { PageHero } from "@/components/sections/inner/page-hero";
import { SectionHeading } from "@/components/shared/section-heading";
import { Button } from "@/components/ui/button";
import { countries } from "@/data/countries";
import { studyAbroadFaqs } from "@/data/faqs";
import { courses, studyAbroadIncluded, studyAbroadSteps } from "@/data/services";
import { bookingHref } from "@/data/site";
import { pageMetadata } from "@/lib/seo";

export const metadata: Metadata = pageMetadata({
  title: "Study Abroad Consultants in Pune — USA, UK, Canada, Australia & Europe",
  description:
    "End-to-end study abroad guidance from Aspire EduTech, Wakad, Pune: country and university selection, applications, SOPs, scholarships and student visas for the USA, UK, Canada, Australia and Europe.",
  path: "/study-abroad/",
});

export default function StudyAbroadPage() {
  return (
    <>
      <PageHero
        crumbs={[{ name: "Study Abroad", path: "/study-abroad/" }]}
        eyebrow="Study abroad"
        title="Study abroad with Aspire EduTech"
        intro="Explore global opportunities with expert admission guidance — from choosing the right country and university to landing with your visa in hand."
        image={{
          name: "study-abroad-map",
          alt: "Suitcase with a Canadian flag placed on a map of North America",
        }}
      />

      <section aria-labelledby="gateway-title" className="section">
        <div className="container-page grid gap-12 lg:grid-cols-2 lg:gap-20">
          <SectionHeading
            id="gateway-title"
            eyebrow="End-to-end consulting"
            title="Your gateway to global education success"
            intro="Turn your international education dreams into reality. We help students gain admission to top universities across the USA, UK, Canada, Australia and Europe — whether you're planning Engineering, Law, an MBA or Medicine, we support you throughout your application journey."
          />
          <div className="self-end rounded-3xl border border-line bg-white p-8 shadow-soft">
            <h3 className="font-sans text-lg font-bold">How we help</h3>
            <CheckList items={studyAbroadIncluded} className="mt-6" />
          </div>
        </div>
      </section>

      <section aria-labelledby="destinations-title" className="section bg-white">
        <div className="container-page">
          <SectionHeading
            id="destinations-title"
            eyebrow="Destinations"
            title="Explore top study destinations"
            intro="Each country has its own strengths, intakes and entrance-exam requirements. Here's a quick guide — we'll go deeper in your free counselling session."
          />
          <ul className="mt-12 grid gap-6 md:grid-cols-2 lg:grid-cols-3">
            {countries.map((c) => (
              <li key={c.code}>
                <CountryCard country={c} />
              </li>
            ))}
            <li className="md:col-span-2 lg:col-span-1">
              <div className="relative flex h-full flex-col justify-between overflow-hidden rounded-3xl bg-ink p-8 text-white">
                <div
                  aria-hidden
                  className="absolute -right-16 -bottom-16 size-64 rounded-full bg-saffron-500/30 blur-3xl"
                />
                <div className="relative">
                  <p className="text-xs font-bold tracking-[0.18em] text-saffron-300 uppercase">
                    Not sure yet?
                  </p>
                  <h3 className="mt-4 text-h3 text-white md:text-[1.75rem]">
                    Let&apos;s compare countries for your profile
                  </h3>
                  <p className="mt-3 text-white/75">
                    Course, budget, intake and post-study plans all matter. We&apos;ll weigh them up
                    with you in a free session.
                  </p>
                </div>
                <Button asChild className="relative mt-8 self-start">
                  <Link href={bookingHref}>
                    Book free counselling <ArrowRight />
                  </Link>
                </Button>
              </div>
            </li>
          </ul>
        </div>
      </section>

      <section aria-labelledby="courses-title" className="section">
        <div className="container-page">
          <SectionHeading
            id="courses-title"
            eyebrow="Popular courses"
            title="Choose your dream course"
            intro="Explore globally recognised programmes that match your career goals."
          />
          <RevealGroup as="ul" className="mt-12 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
            {courses.map((c, i) => (
              <RevealItem
                as="li"
                key={c.title}
                className="rounded-3xl border border-line bg-white p-7 transition-[box-shadow] hover:shadow-soft"
              >
                <span className="font-display text-sm font-semibold text-saffron-600">
                  {String(i + 1).padStart(2, "0")}
                </span>
                <h3 className="mt-3 font-sans text-lg font-bold">{c.title}</h3>
                <p className="mt-2 leading-relaxed text-ink-soft">{c.text}</p>
              </RevealItem>
            ))}
          </RevealGroup>
        </div>
      </section>

      <ProcessSteps
        id="journey-title"
        eyebrow="How it works"
        title="From first conversation to first day on campus"
        steps={studyAbroadSteps}
        className="bg-white"
      />

      <IncludedAndAudience
        includedTitle="Our study abroad support covers"
        included={[
          "Profile evaluation",
          "Country comparison",
          "University shortlisting",
          "Test planning (SAT, GRE, GMAT, IELTS)",
          "SOP, LOR & essay guidance",
          "Scholarship guidance",
          "Visa filing & mock interviews",
          "Pre-departure briefing",
        ]}
        audience={[
          "Students finishing Class 12 who want a bachelor's degree abroad",
          "Graduates planning a Master's, MBA or PhD",
          "Professionals looking for a career-changing international degree",
          "Families who want honest, transparent guidance",
        ]}
      />

      <FaqSection faqs={studyAbroadFaqs} title="Study abroad FAQs" />
      <CtaBand />
    </>
  );
}
