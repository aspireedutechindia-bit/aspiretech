import { CalendarClock, Lightbulb } from "lucide-react";

import { CtaBand } from "@/components/sections/cta-band";
import { FaqSection } from "@/components/sections/faq-section";
import { CheckList, ProcessSteps } from "@/components/sections/inner/blocks";
import { PageHero } from "@/components/sections/inner/page-hero";
import { JsonLd } from "@/components/shared/json-ld";
import type { Guide } from "@/data/guides";
import { articleSchema } from "@/lib/schema";

const slugify = (s: string) =>
  s
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/^-|-$/g, "");

export const formatDate = (iso: string) =>
  new Date(iso).toLocaleDateString("en-IN", { day: "numeric", month: "long", year: "numeric" });

/**
 * Layout for answer-first guide pages: quick answer and key facts, a comparison table,
 * question-style sections with an "On this page" menu, steps, documents and FAQs.
 * `children` renders between the sections and the steps (e.g. colleges or contact cards).
 */
export function GuidePage({
  guide,
  children,
  cta,
}: {
  guide: Guide;
  children?: React.ReactNode;
  cta?: { title: string; text: string };
}) {
  const toc = [
    { id: "quick-answer", label: "Quick answer" },
    { id: "compare", label: guide.table.caption },
    ...guide.sections.map((s) => ({ id: slugify(s.q), label: s.q })),
    { id: "steps-title", label: "How we help" },
    { id: "documents", label: "Documents checklist" },
    { id: "faq-title", label: "FAQs" },
  ];

  return (
    <>
      <JsonLd
        data={articleSchema({
          headline: guide.title,
          description: guide.seo.description,
          path: guide.href,
          dateModified: guide.reviewed,
          about: guide.keyFacts.map((f) => f.label),
        })}
      />
      <PageHero
        crumbs={[{ name: guide.name, path: guide.href }]}
        eyebrow={guide.eyebrow}
        title={guide.title}
        intro={guide.intro}
        image={guide.image}
        primaryCta={{ label: "Apply now", href: "/apply/" }}
      />

      {/* Quick answer + key facts */}
      <section aria-labelledby="quick-answer" className="pt-4 pb-16 md:pb-20">
        <div className="container-page grid gap-6 lg:grid-cols-[1.2fr_1fr]">
          <div className="relative overflow-hidden rounded-3xl border border-brand-100 bg-white p-7 shadow-soft md:p-9">
            <div aria-hidden className="absolute inset-y-0 left-0 w-1.5 bg-saffron-500" />
            <h2
              id="quick-answer"
              className="flex items-center gap-2 font-sans text-sm font-bold tracking-[0.14em] text-brand-600 uppercase"
            >
              <Lightbulb className="size-4" aria-hidden />
              Quick answer
            </h2>
            <p className="mt-4 text-lg leading-relaxed text-ink md:text-xl">{guide.quickAnswer}</p>
            <p className="mt-6 flex items-center gap-2 text-sm text-ink-soft">
              <CalendarClock className="size-4" aria-hidden />
              Last reviewed <time dateTime={guide.reviewed}>{formatDate(guide.reviewed)}</time> by
              the Aspire EduTech admissions team
            </p>
          </div>
          <dl className="grid grid-cols-2 gap-3">
            {guide.keyFacts.map((f) => (
              <div key={f.label} className="rounded-2xl border border-line bg-white p-4">
                <dt className="text-xs font-bold tracking-[0.12em] text-ink-soft uppercase">
                  {f.label}
                </dt>
                <dd className="mt-1.5 text-sm leading-snug font-semibold text-ink">{f.value}</dd>
              </div>
            ))}
          </dl>
        </div>
      </section>

      <section className="section bg-white" aria-label="Guide">
        <div className="container-page grid grid-cols-1 gap-12 lg:grid-cols-[16rem_minmax(0,1fr)] lg:gap-16">
          <nav aria-label="On this page" className="min-w-0 lg:sticky lg:top-28 lg:self-start">
            <p className="text-xs font-bold tracking-[0.14em] text-ink-soft uppercase">
              On this page
            </p>
            <ol className="mt-4 flex [scrollbar-width:none] gap-2 overflow-x-auto pb-2 lg:flex-col lg:gap-1 lg:overflow-visible lg:border-l lg:border-line lg:pb-0">
              {toc.map((t) => (
                <li key={t.id} className="shrink-0">
                  <a
                    href={`#${t.id}`}
                    className="block rounded-full border border-line px-3.5 py-1.5 text-sm text-ink-soft transition-colors hover:border-brand-500 hover:text-brand-600 lg:-ml-px lg:rounded-none lg:border-0 lg:border-l-2 lg:border-transparent lg:py-1.5 lg:pl-4 lg:hover:border-brand-500"
                  >
                    {t.label}
                  </a>
                </li>
              ))}
            </ol>
          </nav>

          <div className="min-w-0 space-y-14">
            <div>
              <h2 id="compare" className="scroll-mt-28 text-h3 md:text-[1.75rem]">
                {guide.table.caption}
              </h2>
              <div className="mt-6 overflow-x-auto rounded-2xl border border-line">
                <table className="w-full min-w-[40rem] border-collapse text-left text-sm">
                  <thead className="bg-paper">
                    <tr>
                      {guide.table.columns.map((c) => (
                        <th key={c} scope="col" className="px-4 py-3 font-bold text-ink">
                          {c}
                        </th>
                      ))}
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-line">
                    {guide.table.rows.map((r) => (
                      <tr key={r[0]} className="align-top">
                        {r.map((cell, i) =>
                          i === 0 ? (
                            <th key={i} scope="row" className="px-4 py-3.5 font-semibold text-ink">
                              {cell}
                            </th>
                          ) : (
                            <td key={i} className="px-4 py-3.5 leading-relaxed text-ink-soft">
                              {cell}
                            </td>
                          ),
                        )}
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </div>

            {guide.sections.map((s) => (
              <div key={s.q}>
                <h2 id={slugify(s.q)} className="scroll-mt-28 text-h3 md:text-[1.75rem]">
                  {s.q}
                </h2>
                <div className="prose-body mt-5 max-w-3xl text-lg leading-relaxed text-ink-soft">
                  {s.paragraphs.map((p) => (
                    <p key={p}>{p}</p>
                  ))}
                </div>
                {s.bullets && <CheckList items={s.bullets} className="mt-6 max-w-3xl" />}
              </div>
            ))}
          </div>
        </div>
      </section>

      {children}

      <ProcessSteps
        id="steps-title"
        eyebrow="How Aspire helps"
        title="Step by step, until you're admitted"
        steps={guide.steps}
        className="bg-white"
      />

      <section aria-labelledby="documents" className="section">
        <div className="container-page">
          <div className="rounded-3xl border border-line bg-white p-8 md:p-10">
            <h2 id="documents" className="scroll-mt-28 text-h3 md:text-[1.75rem]">
              Documents checklist
            </h2>
            <p className="mt-3 max-w-2xl text-ink-soft">
              Keep these ready — the exact list depends on the course, the admission authority and
              your category. We confirm yours during counselling.
            </p>
            <CheckList items={guide.documents} className="mt-8" />
          </div>
        </div>
      </section>

      <FaqSection faqs={guide.faqs} title={`${guide.name}: FAQs`} className="bg-white" />

      <CtaBand {...cta} />
    </>
  );
}
