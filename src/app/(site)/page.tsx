import type { Metadata } from "next";

import { CtaBand } from "@/components/sections/cta-band";
import { FaqSection } from "@/components/sections/faq-section";
import { AboutPreview } from "@/components/sections/home/about-preview";
import { CollegesSection } from "@/components/sections/home/colleges-section";
import { ContactSection } from "@/components/sections/home/contact-section";
import { Hero } from "@/components/sections/home/hero";
import { InternationalSection } from "@/components/sections/home/international-section";
import { ExamsSection } from "@/components/sections/home/exams-section";
import { Journey } from "@/components/sections/home/journey";
import { NriSection } from "@/components/sections/home/nri-section";
import { ProgrammeStrip } from "@/components/sections/home/programme-strip";
import { ServiceCards } from "@/components/sections/home/service-cards";
import { ServicesGrid } from "@/components/sections/home/services-grid";
import { StatsBand } from "@/components/sections/home/stats-band";
import { Testimonials } from "@/components/sections/home/testimonials";
import { WhyUsSection } from "@/components/sections/home/why-us-section";
import { homeFaqs } from "@/data/faqs";
import { site } from "@/data/site";
import { testimonials } from "@/data/testimonials";
import { pageMetadata } from "@/lib/seo";

export const metadata: Metadata = {
  ...pageMetadata({
    title: `${site.shortName} | College Admission Consultants in Pune`,
    description:
      "20+ years, 5340+ admissions. Engineering, MBBS, MBA, law and BBA admission in Pune, Mumbai and across India — merit or management quota. Free first meet.",
    path: "/",
  }),
  title: { absolute: `${site.shortName} | College Admission Consultants in Pune` },
};

export default function HomePage() {
  return (
    <>
      <Hero />
      <ServiceCards />
      <ProgrammeStrip />
      {/* Below the first screen: the browser skips laying these out until they
          scroll near, which keeps a phone's first paint fast. */}
      <div className="defer-render">
        <CollegesSection />
        <WhyUsSection />
        <StatsBand />
        <ServicesGrid />
        <NriSection />
        <InternationalSection />
        <Journey />
        <AboutPreview />
        <ExamsSection />
        <Testimonials items={testimonials} />
        <FaqSection faqs={homeFaqs} />
        <CtaBand />
        <ContactSection />
      </div>
    </>
  );
}
