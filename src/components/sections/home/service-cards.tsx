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
    text: "Quota seats for students from other states and for NRI / Gulf families, with document help.",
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
      <ul className="container-page grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
        {cards.map((c) => (
          <li key={c.title}>
            <Link
              href={c.href}
              className="group flex h-full flex-col rounded-3xl border border-line bg-white p-6 shadow-lift transition-transform duration-300 hover:-translate-y-1"
            >
              <span className="grid size-12 place-items-center rounded-2xl bg-saffron-50 text-saffron-600 transition-colors group-hover:bg-saffron-500 group-hover:text-ink">
                <c.icon className="size-6" aria-hidden />
              </span>
              <span className="mt-5 font-display text-xl font-semibold text-ink">{c.title}</span>
              <span className="mt-2 text-sm leading-relaxed text-ink-soft">{c.text}</span>
              <span className="mt-auto inline-flex items-center gap-1.5 pt-5 text-sm font-semibold text-brand-600">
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
