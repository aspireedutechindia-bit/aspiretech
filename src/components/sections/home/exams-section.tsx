import { ExternalLink, MessageCircle } from "lucide-react";

import { WhatsAppIcon } from "@/components/shared/brand-icons";
import { SectionHeading } from "@/components/shared/section-heading";
import { whatsappUrl } from "@/data/site";

// From the January 2026 brochure.
const exams = [
  { name: "MHT-CET", url: "https://cetcell.mahacet.org/" },
  { name: "JEE Main", url: "https://jeemain.nta.nic.in/" },
  { name: "COMEDK", url: "https://www.comedk.org/" },
  { name: "BITSAT", url: "https://www.bitsadmission.com/" },
  { name: "VITEEE", url: "https://viteee.vit.ac.in/" },
  { name: "KCET", url: "https://cetonline.karnataka.gov.in/kea/" },
  { name: "PERA-CET", url: "https://www.peraindia.in/" },
  { name: "MET (Manipal)", url: "https://www.manipal.edu/" },
];

const keywords = [
  { word: "ENGINEERING", text: "Expert advice on engineering courses and careers" },
  { word: "MBA", text: "Insights on MBA entrance exams and preparation" },
  { word: "LAW", text: "Step-by-step assistance for a career in law" },
  { word: "MEDICAL", text: "Paving the way for future doctors and medical professionals" },
  { word: "CAREER", text: "Explore the best career options for your goals" },
  { word: "CUTOFF", text: "Updated cut-offs for engineering, MBA, law and medical colleges" },
  { word: "MQ", text: "Transparent information on management quota admissions" },
];

/** Homepage: official exam websites and WhatsApp keywords. */
export function ExamsSection() {
  return (
    <section aria-labelledby="exams-title" className="section">
      <div className="container-page grid gap-12 lg:grid-cols-2 lg:gap-16">
        <div>
          <SectionHeading
            id="exams-title"
            eyebrow="Important exams"
            title="Entrance exams & official websites"
            intro="Registrations and results are published on these official websites. We'll tell you which ones matter for your target colleges — and track the dates for you."
          />
          <ul className="mt-8 grid grid-cols-2 gap-3">
            {exams.map((e) => (
              <li key={e.name}>
                <a
                  href={e.url}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="group flex items-center justify-between gap-2 rounded-2xl border border-line bg-white px-3.5 py-3 transition-colors hover:border-brand-500 sm:gap-3 sm:px-4 sm:py-3.5"
                >
                  <span className="min-w-0">
                    <span className="block font-semibold text-ink">{e.name}</span>
                    <span className="block truncate text-xs text-ink-soft">
                      {e.url.replace(/^https:\/\/(www\.)?/, "").replace(/\/$/, "")}
                    </span>
                  </span>
                  <ExternalLink
                    className="size-4 shrink-0 text-ink-soft group-hover:text-brand-600"
                    aria-hidden
                  />
                  <span className="sr-only">(opens in a new tab)</span>
                </a>
              </li>
            ))}
          </ul>
        </div>

        <div className="rounded-[2rem] border border-line bg-white p-6 shadow-soft sm:p-8">
          <p className="flex items-center gap-3 font-display text-2xl font-semibold text-ink">
            <span className="grid size-11 shrink-0 place-items-center rounded-xl bg-[#157a45] text-white">
              <MessageCircle className="size-5" aria-hidden />
            </span>
            WhatsApp us a keyword
          </p>
          <p className="mt-3 text-ink-soft">
            Tap a keyword to send it to us on WhatsApp — we&apos;ll reply with the details.
          </p>
          <ul className="mt-6 divide-y divide-line">
            {keywords.map((k) => (
              <li key={k.word}>
                <a
                  href={whatsappUrl(k.word)}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="group flex items-center gap-3 py-3 sm:gap-4"
                >
                  <span className="w-28 shrink-0 rounded-full bg-[#e7f6ee] px-2 py-1 text-center text-xs font-bold tracking-wide text-[#116638] transition-colors group-hover:bg-[#157a45] group-hover:text-white sm:w-32 sm:px-3 sm:text-sm">
                    {k.word}
                  </span>
                  <span className="text-sm text-ink-soft group-hover:text-ink">{k.text}</span>
                  <WhatsAppIcon className="ml-auto size-4 shrink-0 text-ink-soft/60 group-hover:text-[#157a45]" />
                </a>
              </li>
            ))}
          </ul>
        </div>
      </div>
    </section>
  );
}
