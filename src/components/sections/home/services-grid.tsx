import { ArrowRight, Check } from "lucide-react";
import Link from "next/link";

import { RevealGroup, RevealItem } from "@/components/motion/reveal";
import { SectionHeading } from "@/components/shared/section-heading";
import { services } from "@/data/services";

export function ServicesGrid() {
  return (
    <section id="services" aria-labelledby="services-title" className="section">
      <div className="container-page">
        <SectionHeading
          id="services-title"
          eyebrow="Our services"
          title="Guidance for every step of your education journey"
          intro="Our main focus is helping students secure admission to top colleges in Pune and Mumbai. For students heading overseas, we also offer study abroad guidance and SAT, GRE and GMAT coaching."
        />
        <RevealGroup as="ul" className="mt-14 grid gap-6 md:grid-cols-3">
          {services.map((s, i) => (
            <RevealItem as="li" key={s.slug}>
              <article className="gradient-border group relative flex h-full flex-col rounded-3xl border border-line bg-white p-7 shadow-soft transition-[transform,box-shadow] duration-300 hover:-translate-y-1.5 hover:shadow-lift sm:p-8">
                <div className="flex items-start justify-between">
                  <span className="grid size-14 place-items-center rounded-2xl bg-brand-50 text-brand-600 transition-colors duration-300 group-hover:bg-brand-500 group-hover:text-white">
                    <s.icon className="size-7" aria-hidden />
                  </span>
                  <span className="font-display text-4xl font-semibold text-line">0{i + 1}</span>
                </div>
                <h3 className="mt-7 text-h3">
                  <Link href={s.href} className="after:absolute after:inset-0 after:rounded-3xl">
                    {s.title}
                  </Link>
                </h3>
                <p className="mt-3 leading-relaxed text-ink-soft">{s.summary}</p>
                <ul className="mt-6 space-y-2.5 border-t border-line pt-6 text-sm">
                  {s.highlights.map((h) => (
                    <li key={h} className="flex items-center gap-2.5 text-ink">
                      <Check className="size-4 text-saffron-600" aria-hidden />
                      {h}
                    </li>
                  ))}
                </ul>
                <span className="mt-auto inline-flex items-center gap-1.5 pt-8 text-sm font-semibold text-brand-600">
                  Learn more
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
  );
}
