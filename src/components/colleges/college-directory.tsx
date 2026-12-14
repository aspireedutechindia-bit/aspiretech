"use client";

import { ArrowRight, MapPin, Search } from "lucide-react";
import Link from "next/link";
import { useDeferredValue, useId, useState } from "react";

import { ApplyButton } from "@/components/apply/apply-button";
import {
  type College,
  collegeHref,
  examsFor,
  hasCollegePage,
  type Region,
  regionLabels,
  routeLabels,
} from "@/data/college-meta";
import { cn } from "@/lib/utils";

const regionOrder: Region[] = ["Pune", "Mumbai", "Maharashtra", "India"];

/** Lowercase, without accents and punctuation, for forgiving search. */
const normalise = (s: string) =>
  s
    .toLowerCase()
    .normalize("NFD")
    .replace(/[^a-z0-9 ]/g, " ");

const regionBadge: Record<Region, string> = {
  Pune: "bg-saffron-100 text-saffron-700",
  Mumbai: "bg-brand-50 text-brand-700",
  Maharashtra: "bg-plum-50 text-plum-600",
  India: "bg-paper text-ink",
};

type Props = {
  streamKey: string;
  noun: string;
  feesLabel: string;
  capExams: string[];
  colleges: College[];
};

/**
 * Searchable list of one course's colleges. Every card is in the server-rendered HTML, so the
 * list works (and is indexed) without JavaScript; search and the location filter only hide cards.
 */
export function CollegeDirectory({ streamKey, noun, feesLabel, capExams, colleges }: Props) {
  const uid = useId();
  const [query, setQuery] = useState("");
  const [region, setRegion] = useState<Region | "All">("All");
  const q = normalise(useDeferredValue(query)).trim();
  const regions = regionOrder.filter((r) => colleges.some((c) => c.region === r));

  const matches = (c: College) =>
    (region === "All" || c.region === region) &&
    (q === "" ||
      q
        .split(/\s+/)
        .every((w) =>
          normalise(`${c.name} ${c.short ?? ""} ${c.area ?? ""} ${c.city}`).includes(w),
        ));

  const visible = colleges.filter(matches);

  return (
    <div>
      <div className="flex flex-col gap-4 rounded-3xl border border-line bg-white p-4 shadow-soft lg:flex-row lg:items-center lg:p-5">
        <div className="relative flex-1">
          <label htmlFor={`${uid}-q`} className="sr-only">
            Search {noun} colleges
          </label>
          <Search
            className="pointer-events-none absolute top-1/2 left-4 size-4.5 -translate-y-1/2 text-ink-soft"
            aria-hidden
          />
          <input
            id={`${uid}-q`}
            type="search"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder="Search by college name or city"
            className="h-12 w-full rounded-xl border border-input bg-paper pr-4 pl-11 text-base text-ink outline-none placeholder:text-ink-soft/80 focus-visible:border-brand-500 focus-visible:ring-4 focus-visible:ring-brand-500/15 md:text-[0.9375rem]"
          />
        </div>
        <div
          role="group"
          aria-label="Filter by location"
          className="flex flex-wrap gap-1 rounded-xl bg-paper p-1"
        >
          {(["All", ...regions] as const).map((r) => (
            <button
              key={r}
              type="button"
              aria-pressed={region === r}
              onClick={() => setRegion(r)}
              className="h-10 flex-1 rounded-lg px-3.5 text-sm font-semibold whitespace-nowrap text-ink-soft transition-colors hover:text-ink aria-pressed:bg-white aria-pressed:text-brand-600 aria-pressed:shadow-soft sm:flex-none"
            >
              {r === "All" ? "All" : regionLabels[r]}
            </button>
          ))}
        </div>
      </div>

      <p aria-live="polite" className="mt-5 text-sm font-semibold text-ink-soft">
        {visible.length === colleges.length
          ? `${visible.length} colleges`
          : `Showing ${visible.length} of ${colleges.length} colleges`}
      </p>

      <ul className="mt-4 grid gap-5 md:grid-cols-2 xl:grid-cols-3">
        {colleges.map((c) => {
          const exams = examsFor({ capExams }, c);
          const figures = [
            { label: feesLabel, value: c.fees },
            { label: "Placement", value: c.placement },
            { label: "Cut-off", value: c.cutoff },
          ].filter((f) => f.value);
          return (
            <li
              key={c.slug}
              className={cn(
                "flex min-w-0 flex-col rounded-3xl border border-line bg-white p-6 shadow-soft",
                !matches(c) && "hidden",
              )}
            >
              <div className="flex items-start justify-between gap-3">
                <h3 className="min-w-0 font-sans text-[1.0625rem] leading-snug font-bold break-words text-ink">
                  {hasCollegePage(c) ? (
                    <Link
                      href={collegeHref(streamKey, c.slug)}
                      className="hover:text-brand-600 hover:underline"
                    >
                      {c.name}
                    </Link>
                  ) : (
                    c.name
                  )}
                </h3>
                <span
                  className={cn(
                    "shrink-0 rounded-full px-2.5 py-1 text-xs font-bold",
                    regionBadge[c.region],
                  )}
                >
                  {c.region === "Pune" || c.region === "Mumbai" ? c.region : c.city}
                </span>
              </div>
              <p className="mt-2 flex items-center gap-1.5 text-sm text-ink-soft">
                <MapPin className="size-3.5 shrink-0" aria-hidden />
                {c.area ? `${c.area}, ${c.city}` : c.city}
              </p>

              {figures.length > 0 && (
                <dl className="mt-5 grid grid-cols-3 gap-2">
                  {figures.map((f) => (
                    <div key={f.label} className="rounded-xl bg-paper px-2.5 py-2">
                      <dt className="text-[0.6875rem] font-bold tracking-[0.08em] text-ink-soft uppercase">
                        {f.label}
                      </dt>
                      <dd className="mt-0.5 text-sm font-bold text-ink">{f.value}</dd>
                    </div>
                  ))}
                </dl>
              )}

              <dl className="mt-5 space-y-3 text-sm">
                <div>
                  <dt className="text-xs font-bold tracking-[0.12em] text-ink-soft uppercase">
                    Courses
                  </dt>
                  <dd className="mt-1 font-medium text-ink">{c.courses.join(" · ")}</dd>
                </div>
                {(c.route || exams.length > 0) && (
                  <div>
                    <dt className="text-xs font-bold tracking-[0.12em] text-ink-soft uppercase">
                      Admission
                    </dt>
                    <dd className="mt-1.5 flex flex-wrap gap-1.5">
                      {c.route && (
                        <span className="rounded-full bg-ink px-2.5 py-0.5 text-xs font-semibold text-white">
                          {routeLabels[c.route]}
                        </span>
                      )}
                      {exams.map((e) => (
                        <span
                          key={e}
                          className="rounded-full border border-line px-2.5 py-0.5 text-xs font-semibold text-ink"
                        >
                          {e}
                        </span>
                      ))}
                    </dd>
                  </div>
                )}
                {c.workEx && (
                  <div>
                    <dt className="text-xs font-bold tracking-[0.12em] text-ink-soft uppercase">
                      Work experience
                    </dt>
                    <dd className="mt-1 font-medium text-ink">{c.workEx}</dd>
                  </div>
                )}
              </dl>
              {c.note && (
                <p className="mt-4 rounded-xl bg-paper px-3 py-2 text-xs font-semibold text-ink">
                  {c.note}
                </p>
              )}

              <div className="mt-auto flex flex-col gap-2 pt-6">
                {hasCollegePage(c) && (
                  <Link
                    href={collegeHref(streamKey, c.slug)}
                    className="inline-flex h-11 w-full items-center justify-center rounded-full border border-line px-5 text-sm font-bold text-ink transition-colors hover:border-brand-500 hover:text-brand-600"
                  >
                    Fees, cut-off & admission
                    <span className="sr-only">: {c.name}</span>
                  </Link>
                )}
                <ApplyButton
                  college={c.slug}
                  className="group inline-flex h-11 w-full items-center justify-center gap-1.5 rounded-full bg-brand-600 px-5 text-sm font-bold text-white transition-colors hover:bg-brand-700"
                >
                  Apply now
                  <span className="sr-only"> for admission: {c.name}</span>
                  <ArrowRight
                    className="size-4 transition-transform group-hover:translate-x-1"
                    aria-hidden
                  />
                </ApplyButton>
              </div>
            </li>
          );
        })}
      </ul>

      {visible.length === 0 && (
        <div className="mt-2 rounded-3xl border border-dashed border-line bg-white p-8 text-center">
          <p className="font-semibold text-ink">No colleges match “{query}”.</p>
          <p className="mt-1 text-sm text-ink-soft">
            Not listed here? We help with admissions to many more colleges —{" "}
            <ApplyButton stream={streamKey} className="font-semibold text-brand-600 underline">
              apply and tell us your choice
            </ApplyButton>
            .
          </p>
        </div>
      )}
    </div>
  );
}
