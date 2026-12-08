import { CalendarRange, Check, GraduationCap, Quote, TrendingUp, User } from "lucide-react";

import { Reveal } from "@/components/motion/reveal";
import { CtaBand } from "@/components/sections/cta-band";
import { CaseStudyCard } from "@/components/sections/inner/case-study-card";
import { PageHero } from "@/components/sections/inner/page-hero";
import { Picture } from "@/components/shared/picture";
import { caseStudies, getCaseStudy } from "@/data/case-studies";

/** Full success story. Rendered at the old WordPress URLs (/case-study/, /case-studies-2/, …). */
export function CaseStudyDetail({ slug }: { slug: string }) {
  const c = getCaseStudy(slug);
  const more = caseStudies.filter((s) => s.slug !== slug);

  const facts = [
    { icon: User, label: "Student", value: `${c.student}, ${c.profile}` },
    { icon: GraduationCap, label: "Service", value: c.service },
    { icon: CalendarRange, label: "Timeline", value: c.timeline },
    {
      icon: TrendingUp,
      label: "Result",
      value: `${c.scoreFrom} → ${c.scoreTo} (${c.improvement})`,
    },
  ];

  return (
    <>
      <PageHero
        crumbs={[
          { name: "Case Studies", path: "/case-studies/" },
          { name: c.student, path: c.href },
        ]}
        eyebrow={`Success story · ${c.exam}`}
        title={c.title}
        intro={c.summary}
      >
        <dl className="mt-10 grid gap-3 sm:grid-cols-2">
          {facts.map((f) => (
            <div
              key={f.label}
              className="flex gap-3 rounded-2xl border border-line bg-white/80 p-4 backdrop-blur"
            >
              <f.icon className="mt-0.5 size-5 shrink-0 text-saffron-600" aria-hidden />
              <div>
                <dt className="text-xs font-semibold text-ink-soft">{f.label}</dt>
                <dd className="mt-0.5 text-sm font-semibold text-ink">{f.value}</dd>
              </div>
            </div>
          ))}
        </dl>
      </PageHero>

      <section aria-labelledby="story-title" className="section">
        <div className="container-page grid gap-12 lg:grid-cols-[1.2fr_0.8fr] lg:gap-16">
          <div>
            <Reveal className="overflow-hidden rounded-[2rem] shadow-lift">
              <Picture
                name={c.image.name}
                alt={c.image.alt}
                sizes="(min-width: 1024px) 700px, 100vw"
                imgClassName="aspect-[16/9] w-full object-cover"
              />
            </Reveal>
            <h2 id="story-title" className="mt-12 text-h2">
              The story
            </h2>
            <div className="prose-body mt-6">
              {c.story.map((p) => (
                <p key={p.slice(0, 40)}>{p}</p>
              ))}
            </div>

            <figure className="mt-12 rounded-[2rem] bg-ink p-8 text-white md:p-10">
              <Quote className="size-8 text-saffron-400" aria-hidden />
              <blockquote className="mt-4 font-display text-xl leading-relaxed md:text-2xl">
                “{c.feedback}”
              </blockquote>
              <figcaption className="mt-6 text-sm font-semibold text-white/70">
                — {c.student}, {c.profile}
              </figcaption>
            </figure>
          </div>

          <aside aria-label="Our approach" className="lg:sticky lg:top-28 lg:self-start">
            <div className="rounded-3xl border border-line bg-white p-7 shadow-soft">
              <p className="text-xs font-bold tracking-[0.16em] text-brand-600 uppercase">
                Our approach
              </p>
              <ul className="mt-5 space-y-3.5">
                {c.approach.map((a) => (
                  <li key={a} className="flex gap-3">
                    <span className="mt-0.5 grid size-6 shrink-0 place-items-center rounded-full bg-saffron-100 text-saffron-700">
                      <Check className="size-3.5" strokeWidth={3} aria-hidden />
                    </span>
                    <span className="text-ink">{a}</span>
                  </li>
                ))}
              </ul>
              <div className="mt-7 rounded-2xl bg-gradient-to-br from-brand-600 to-plum-600 p-5 text-white">
                <p className="text-sm text-white/75">Score improvement</p>
                <p className="mt-1 font-display text-4xl font-semibold">{c.improvement}</p>
                <p className="mt-1 text-sm text-white/85">{c.outcome}</p>
              </div>
            </div>
          </aside>
        </div>
      </section>

      <section aria-labelledby="more-title" className="section bg-white">
        <div className="container-page">
          <h2 id="more-title" className="text-h2">
            More success stories
          </h2>
          <ul className="mt-10 grid gap-6 md:grid-cols-2">
            {more.map((s) => (
              <li key={s.slug}>
                <CaseStudyCard study={s} />
              </li>
            ))}
          </ul>
        </div>
      </section>

      <CtaBand
        title="We provide expert education consulting for all study abroad needs"
        text="Ready to take the first step towards your international education journey? Book a free counselling session today."
      />
    </>
  );
}
