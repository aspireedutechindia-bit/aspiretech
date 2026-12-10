import type { Metadata } from "next";

import { RevealGroup, RevealItem } from "@/components/motion/reveal";
import { CtaBand } from "@/components/sections/cta-band";
import { Testimonials } from "@/components/sections/home/testimonials";
import { CaseStudyCard } from "@/components/sections/inner/case-study-card";
import { PageHero } from "@/components/sections/inner/page-hero";
import { caseStudies } from "@/data/case-studies";
import { testimonials } from "@/data/testimonials";
import { pageMetadata } from "@/lib/seo";

export const metadata: Metadata = pageMetadata({
  title: "Case Studies — Student Success Stories",
  description:
    "Real results from Aspire EduTech students: SAT +250 points, GRE 310 → 340 and GMAT 640 → 740 through personalised coaching, weekly mocks and expert mentoring.",
  path: "/case-studies/",
});

export default function CaseStudiesPage() {
  return (
    <>
      <PageHero
        crumbs={[{ name: "Case Studies", path: "/case-studies/" }]}
        eyebrow="Success stories"
        title="Case studies"
        intro="Real-world transformations powered by expert guidance, strategic planning and student-first solutions."
      />

      <section aria-labelledby="stories-title" className="section pt-4 md:pt-8">
        <div className="container-page">
          <h2 id="stories-title" className="sr-only">
            Success stories
          </h2>
          <RevealGroup as="ul" className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
            {caseStudies.map((c) => (
              <RevealItem as="li" key={c.slug}>
                <CaseStudyCard study={c} />
              </RevealItem>
            ))}
          </RevealGroup>
        </div>
      </section>

      <Testimonials items={testimonials} />
      <CtaBand />
    </>
  );
}
