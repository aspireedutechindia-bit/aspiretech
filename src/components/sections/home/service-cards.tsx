import { ArrowRight, Compass, Globe2, Route, UserCheck } from "lucide-react";
import Link from "next/link";

const cards = [
  {
    icon: UserCheck,
    title: "Direct admission",
    text: "A seat in a top private college through the management quota — legally, with transparent fees.",
    href: "/management-quota-admission/",
  },
  {
    icon: Globe2,
    title: "Management & NRI quota",
    text: "Quota seats for students from other states and for NRI, OCI and PIO families, with document help.",
    href: "/nri-admission/",
  },
  {
    icon: Compass,
    title: "Career counselling",
    text: "The right course, college and city for your marks, interests and budget — first meeting free.",
    href: "/admission-counselling/",
  },
  {
    icon: Route,
    title: "Merit & CAP round guidance",
    text: "Entrance exams, CAP option forms, documents and deadlines handled with you, round by round.",
    href: "/colleges/",
  },
];

/** What we do, in four cards overlapping the bottom of the hero. */
export function ServiceCards() {
  return (
    <section aria-labelledby="service-cards-title" className="relative z-10 -mt-16 lg:-mt-20">
      <h2 id="service-cards-title" className="sr-only">
        How we help you get admission
      </h2>
      <ul className="container-page grid gap-3 sm:grid-cols-2 sm:gap-4 lg:grid-cols-4">
        {cards.map((c) => (
          <li key={c.title}>
            <Link
              href={c.href}
              className="group grid h-full grid-cols-[auto_1fr] gap-x-4 rounded-3xl border border-line bg-white p-4 shadow-lift transition-transform duration-300 hover:-translate-y-1 sm:flex sm:flex-col sm:p-6"
            >
              <span className="row-span-2 grid size-11 place-items-center rounded-2xl bg-saffron-50 text-saffron-600 transition-colors group-hover:bg-saffron-500 group-hover:text-ink sm:size-12">
                <c.icon className="size-6" aria-hidden />
              </span>
              <span className="flex items-center justify-between gap-2 font-display text-lg font-semibold text-ink sm:mt-5 sm:text-xl">
                {c.title}
                <ArrowRight
                  className="size-4 shrink-0 text-brand-600 transition-transform group-hover:translate-x-1 sm:hidden"
                  aria-hidden
                />
              </span>
              <span className="mt-1 text-sm leading-relaxed text-ink-soft sm:mt-2">{c.text}</span>
              <span className="mt-auto hidden items-center gap-1.5 pt-5 text-sm font-semibold text-brand-600 sm:inline-flex">
                Learn more
                <ArrowRight
                  className="size-4 transition-transform group-hover:translate-x-1"
                  aria-hidden
                />
              </span>
            </Link>
          </li>
        ))}
      </ul>
    </section>
  );
}
