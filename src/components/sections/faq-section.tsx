import { ChevronDown, MessageCircleQuestion } from "lucide-react";
import Link from "next/link";

import { JsonLd } from "@/components/shared/json-ld";
import { SectionHeading } from "@/components/shared/section-heading";
import { Button } from "@/components/ui/button";
import type { Faq } from "@/data/faqs";
import { bookingHref } from "@/data/site";
import { faqSchema } from "@/lib/schema";
import { cn } from "@/lib/utils";

type Props = {
  faqs: Faq[];
  title?: string;
  intro?: string;
  className?: string;
};

/**
 * FAQ accordion + FAQPage structured data. Built on native <details> (no JavaScript):
 * answers stay in the HTML, browsers' find-in-page opens them, and the shared `name`
 * keeps one item open at a time.
 */
export function FaqSection({
  faqs,
  title = "Frequently asked questions",
  intro = "Straight answers to the questions students and parents ask us most.",
  className,
}: Props) {
  return (
    <section aria-labelledby="faq-title" className={cn("section", className)}>
      <JsonLd data={faqSchema(faqs)} />
      <div className="container-page grid gap-12 lg:grid-cols-[0.8fr_1.2fr] lg:gap-16">
        <div className="lg:sticky lg:top-28 lg:self-start">
          <SectionHeading id="faq-title" eyebrow="FAQ" title={title} intro={intro} />
          <div className="mt-8 flex items-start gap-4 rounded-2xl border border-line bg-white p-5">
            <span className="grid size-11 shrink-0 place-items-center rounded-xl bg-brand-50 text-brand-600">
              <MessageCircleQuestion className="size-5" aria-hidden />
            </span>
            <div>
              <p className="font-semibold text-ink">Still have questions?</p>
              <p className="mt-1 text-sm text-ink-soft">
                Ask a counsellor — your first session is free.
              </p>
              <Button asChild variant="link" className="mt-2">
                <Link href={bookingHref}>Talk to an expert</Link>
              </Button>
            </div>
          </div>
        </div>
        <div className="space-y-3">
          {faqs.map((f, i) => (
            <details
              key={f.q}
              name="faq"
              open={i === 0}
              className="faq-item group rounded-2xl border border-line bg-white px-5 transition-shadow open:shadow-soft md:px-6"
            >
              <summary className="flex cursor-pointer list-none items-center justify-between gap-4 rounded-lg py-5 text-base font-semibold text-ink md:text-[1.0625rem] [&::-webkit-details-marker]:hidden">
                {f.q}
                <ChevronDown
                  aria-hidden
                  className="size-4 shrink-0 text-ink-soft transition-transform duration-200 group-open:rotate-180"
                />
              </summary>
              <p className="pb-5 text-[0.9375rem] leading-relaxed text-ink-soft md:text-base">
                {f.a}
              </p>
            </details>
          ))}
        </div>
      </div>
    </section>
  );
}
