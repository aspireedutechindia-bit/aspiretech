import type { Metadata } from "next";

import { CtaBand } from "@/components/sections/cta-band";
import { FaqSection } from "@/components/sections/faq-section";
import { AboutPreview } from "@/components/sections/home/about-preview";
import { CollegesSection } from "@/components/sections/home/colleges-section";
import { ContactSection } from "@/components/sections/home/contact-section";
import { Hero } from "@/components/sections/home/hero";
import { Journey } from "@/components/sections/home/journey";
import { ProgrammeStrip } from "@/components/sections/home/programme-strip";
import { ServicesGrid } from "@/components/sections/home/services-grid";
import { StatsBand } from "@/components/sections/home/stats-band";
import { Testimonials } from "@/components/sections/home/testimonials";
import { JsonLd } from "@/components/shared/json-ld";
import { homeFaqs } from "@/data/faqs";
import { site } from "@/data/site";
import { testimonials } from "@/data/testimonials";
import { organizationSchema } from "@/lib/schema";
import { pageMetadata } from "@/lib/seo";

export const metadata: Metadata = {
  ...pageMetadata({
    title: `${site.name} | Admission Counselling for Pune & Mumbai Colleges`,
    description:
      "Empowering dreams, guiding futures. Admission guidance for MBA, engineering (JEE / MHT-CET), medical (NEET) and more at top colleges in Pune and Mumbai — for students across Maharashtra. Plus study abroad and SAT, GRE & GMAT coaching. Free first counselling in Wakad, Pune.",
    path: "/",
  }),
  title: { absolute: `${site.name} | Admission Counselling for Pune & Mumbai Colleges` },
};

export default function HomePage() {
  return (
    <>
      <JsonLd data={organizationSchema()} />
      <Hero />
      <ProgrammeStrip />
      <ServicesGrid />
      <CollegesSection />
      <Journey />
      <AboutPreview />
      <StatsBand />
      <Testimonials items={testimonials} />
      <FaqSection faqs={homeFaqs} />
      <CtaBand />
      <ContactSection />
    </>
  );
}
