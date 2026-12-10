import { fullAddress, site, stats } from "@/data/site";

/**
 * Plain fact sheet about the business. Short, unambiguous statements like these are what
 * search engines and AI assistants quote when someone asks "who is Aspire EduTech?".
 */
const facts = [
  { label: "Name", value: site.name },
  {
    label: "What we do",
    value:
      "College admission consultancy for engineering, MBBS, MBA, law and BBA — plus study abroad counselling and SAT, GRE and GMAT coaching",
  },
  { label: "Experience", value: `${site.experienceYears}+ years` },
  { label: "Track record", value: `${stats[0].value}${stats[0].suffix} successful admissions` },
  { label: "Headquarters", value: fullAddress },
  {
    label: "Offices",
    value: `${stats[3].value}${stats[3].suffix} across India — ${site.officeCities.join(", ")}`,
  },
  {
    label: "Admission routes",
    value:
      "Merit (CAP rounds, counselling), management quota (paid seats), NRI quota, DASA and CIWG",
  },
  {
    label: "Who we help",
    value: "Students across Maharashtra, and NRI students in the UAE and Gulf",
  },
  { label: "Our promise", value: "100% legal process, transparent fees, no fake promises" },
  { label: "First meeting", value: "Free advisory meet, by prior appointment" },
  {
    label: "Contact",
    value: `${site.phones.map((p) => p.display).join(" / ")} · ${site.email}`,
  },
];

export function AtAGlance({ className }: { className?: string }) {
  return (
    <section aria-labelledby="glance-title" className={className}>
      <div className="container-page">
        <div className="rounded-3xl border border-line bg-white p-7 shadow-soft md:p-10">
          <h2 id="glance-title" className="text-h3 md:text-[1.75rem]">
            {site.shortName} at a glance
          </h2>
          <dl className="mt-6 grid gap-x-10 md:grid-cols-2">
            {facts.map((f) => (
              <div
                key={f.label}
                className="grid grid-cols-[8.5rem_minmax(0,1fr)] gap-4 border-t border-line py-3.5 text-sm md:text-[0.9375rem]"
              >
                <dt className="font-semibold text-ink-soft">{f.label}</dt>
                <dd className="min-w-0 break-words text-ink">{f.value}</dd>
              </div>
            ))}
          </dl>
        </div>
      </div>
    </section>
  );
}
