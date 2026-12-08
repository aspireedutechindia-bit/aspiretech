import { ArrowRight } from "lucide-react";
import Link from "next/link";

import { Reveal, RevealGroup, RevealItem } from "@/components/motion/reveal";
import { Picture } from "@/components/shared/picture";
import { SectionHeading } from "@/components/shared/section-heading";
import { Button } from "@/components/ui/button";
import { whyChooseUs } from "@/data/services";
import { site } from "@/data/site";

export function AboutPreview() {
  return (
    <section aria-labelledby="about-title" className="section bg-white">
      <div className="container-page grid items-center gap-14 lg:grid-cols-2 lg:gap-20">
        <Reveal className="relative">
          <div className="overflow-hidden rounded-[2rem] shadow-lift">
            <Picture
              name="about-classroom"
              alt="An Aspire mentor teaching a classroom of students"
              sizes="(min-width: 1024px) 560px, 100vw"
              imgClassName="aspect-[4/3] w-full object-cover"
            />
          </div>
          <div className="absolute -right-3 -bottom-8 w-44 overflow-hidden rounded-2xl border-4 border-white shadow-lift sm:-right-6 sm:w-56">
            <Picture
              name="team-discussion"
              alt="Students and a mentor discussing options around a table"
              sizes="224px"
              imgClassName="aspect-[4/3] w-full object-cover"
            />
          </div>
          <div className="absolute -top-6 -left-3 rounded-2xl bg-ink px-5 py-4 text-white shadow-lift sm:-left-6">
            <p className="font-display text-4xl leading-none font-semibold text-saffron-400">
              {site.experienceYears}+
            </p>
            <p className="mt-1 text-sm text-white/75">years of expertise</p>
          </div>
        </Reveal>

        <div>
          <SectionHeading
            id="about-title"
            eyebrow="About Aspire"
            title="Guiding students from across Maharashtra to the right college"
            intro={
              <>
                With over {site.experienceYears} years of experience, we help students from cities
                across Maharashtra secure admission to top colleges in Pune and Mumbai — for MBA,
                engineering, medical and other programmes. From personalised counselling to every
                form, document and admission round, we make the process clear and stress-free.
              </>
            }
          />
          <RevealGroup as="ul" className="mt-10 grid gap-6 sm:grid-cols-2">
            {whyChooseUs.map((w) => (
              <RevealItem as="li" key={w.title} className="flex gap-4">
                <span className="grid size-11 shrink-0 place-items-center rounded-xl bg-saffron-50 text-saffron-700">
                  <w.icon className="size-5" aria-hidden />
                </span>
                <span>
                  <span className="block font-semibold text-ink">{w.title}</span>
                  <span className="mt-1 block text-sm leading-relaxed text-ink-soft">{w.text}</span>
                </span>
              </RevealItem>
            ))}
          </RevealGroup>
          <Button asChild variant="secondary" className="mt-10">
            <Link href="/about-us/">
              More about us <ArrowRight />
            </Link>
          </Button>
        </div>
      </div>
    </section>
  );
}
