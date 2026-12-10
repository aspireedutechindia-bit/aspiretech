/**
 * FAQs for each /colleges/<stream>/ page, built from the college data so the answers stay in
 * step with the lists. Phrased the way students ask, for search engines and AI assistants.
 */
import type { Faq } from "@/data/faqs";
import { type Region, type Stream, examsFor, regionLabels } from "@/data/colleges";

const describe = (c: Stream["colleges"][number]) => {
  const name = c.short && !c.name.includes(c.short) ? `${c.name} (${c.short})` : c.name;
  return c.cutoff ? `${name} — cut-off ${c.cutoff}` : name;
};

const listIn = (stream: Stream, region: Region, max = 6) => {
  const inRegion = stream.colleges.filter((c) => c.region === region);
  // Featured colleges first, then the rest in list order.
  const ordered = [
    ...inRegion.filter((c) => stream.featured.includes(c.slug)),
    ...inRegion.filter((c) => !stream.featured.includes(c.slug)),
  ];
  return { total: inRegion.length, picks: ordered.slice(0, max) };
};

const quotaAnswer: Record<Stream["key"], string> = {
  engineering:
    "Yes. Private, unaided engineering colleges in Maharashtra fill a share of seats through an institute-level (management) quota under State CET Cell rules — you still need an MHT-CET or JEE Main score. Deemed and private universities such as BITS, VIT and SRM run their own admission. We guide you through merit and management quota options together, legally and transparently.",
  medical:
    "Private medical colleges have institutional (management) and NRI quota seats, but there is no direct admission: NEET-UG is required for every MBBS seat, and seats are allotted through official counselling — the State CET Cell for private colleges in Maharashtra and MCC for deemed universities. We help you plan and fill every round.",
  mba: "Yes. Many private MBA / PGDM institutes fill some seats in an institute-level round after the CAP rounds, using CET, CAT, CMAT or similar scores, sometimes with their own GD and interview. We help you shortlist and apply in each window.",
  law: "Many private law colleges and universities run their own admission alongside the MH-CET Law CAP rounds, and some have institute-level seats. We help you combine both routes legally and transparently.",
  bba: "Many private BBA / BMS colleges and universities run their own admission or institute-level rounds alongside the CET process. We help you plan both routes legally and transparently.",
};

export function streamFaqs(stream: Stream): Faq[] {
  const faqs: Faq[] = [];

  for (const region of ["Pune", "Mumbai"] as const) {
    const { total, picks } = listIn(stream, region);
    if (!picks.length) continue;
    faqs.push({
      q: `Which are the top ${stream.noun} colleges in ${region}?`,
      a: `Popular ${stream.noun} colleges in ${region} include ${picks.map(describe).join("; ")}. Our list covers ${total} ${stream.noun} colleges in ${region}, with indicative fees, placements and cut-offs.`,
    });
  }

  const elsewhere = (["Maharashtra", "India"] as const)
    .map((r) => ({ r, ...listIn(stream, r, 5) }))
    .filter((x) => x.picks.length);
  if (elsewhere.length) {
    faqs.push({
      q: `Which ${stream.noun} colleges outside Pune and Mumbai do you help with?`,
      a: elsewhere
        .map(
          ({ r, picks }) => `${regionLabels[r]}: ${picks.map((c) => c.short ?? c.name).join(", ")}`,
        )
        .join(". ")
        .concat(". We guide admissions to many more colleges as well."),
    });
  }

  const exams = [...new Set(stream.colleges.flatMap((c) => examsFor(stream, c)))];
  faqs.push({
    q: `Which entrance exams do I need for ${stream.noun} admission?`,
    a: `Colleges on this list accept ${exams.slice(0, 8).join(", ")}${exams.length > 8 ? " and others" : ""}. Each college card shows the exams it uses. We help you plan which exams to take and track every registration deadline.`,
  });

  faqs.push({
    q: `Can I get admission in ${stream.noun} colleges through management quota?`,
    a: quotaAnswer[stream.key],
  });

  faqs.push({
    q: "Are these fees, placements and cut-offs official?",
    a: "They are indicative figures for the 2026 admission year, collected from college and public sources, and they change every year. Always confirm the current fee structure and cut-offs with the college — we share the latest details during counselling.",
  });

  return faqs;
}
