import { ArrowRight, TrendingUp } from "lucide-react";
import Link from "next/link";

import { Picture } from "@/components/shared/picture";
import type { CaseStudy } from "@/data/case-studies";

export function CaseStudyCard({ study: c }: { study: CaseStudy }) {
  return (
    <article className="gradient-border group relative flex h-full flex-col overflow-hidden rounded-3xl border border-line bg-white shadow-soft transition-[transform,box-shadow] duration-300 hover:-translate-y-1.5 hover:shadow-lift">
      <div className="relative aspect-[16/10] overflow-hidden">
        <Picture
          name={c.image.name}
          alt={c.image.alt}
          sizes="(min-width: 1024px) 400px, (min-width: 768px) 50vw, 100vw"
          className="block size-full"
          imgClassName="size-full object-cover transition-transform duration-700 group-hover:scale-105"
        />
        <span className="absolute top-4 left-4 rounded-full bg-ink px-3 py-1 text-xs font-bold tracking-wider text-white">
          {c.exam}
        </span>
      </div>
      <div className="flex flex-1 flex-col p-7">
        <p className="text-xs font-bold tracking-[0.16em] text-brand-600 uppercase">
          {c.cardTitle}
        </p>
        <h3 className="mt-3 text-h3">
          <Link href={c.href} className="after:absolute after:inset-0 after:rounded-3xl">
            {c.student}
          </Link>
        </h3>
        <p className="mt-1 text-sm text-ink-soft">{c.profile}</p>

        {/* Boarding-pass style score stub */}
        <div className="mt-6 flex items-center justify-between rounded-2xl bg-paper px-5 py-4">
          <div>
            <p className="text-xs text-ink-soft">Before</p>
            <p className="font-display text-2xl font-semibold text-ink-soft">{c.scoreFrom}</p>
          </div>
          <div className="perforation mx-4 h-1 flex-1" aria-hidden />
          <div className="text-right">
            <p className="text-xs text-ink-soft">After</p>
            <p className="font-display text-2xl font-semibold text-brand-600">{c.scoreTo}</p>
          </div>
        </div>
        <p className="mt-3 inline-flex items-center gap-1.5 text-sm font-semibold text-[#157a45]">
          <TrendingUp className="size-4" aria-hidden /> {c.improvement} · {c.outcome}
        </p>

        <p className="mt-5 leading-relaxed text-ink-soft">{c.summary}</p>
        <span className="mt-auto inline-flex items-center gap-1.5 pt-7 text-sm font-semibold text-brand-600">
          Read the full story
          <ArrowRight
            className="size-4 transition-transform group-hover:translate-x-1"
            aria-hidden
          />
        </span>
      </div>
    </article>
  );
}
