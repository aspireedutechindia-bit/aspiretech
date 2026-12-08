import { Phone } from "lucide-react";

import { WhatsAppIcon } from "@/components/shared/brand-icons";
import { Button } from "@/components/ui/button";
import { primaryPhone, whatsappUrl } from "@/data/site";

type Props = {
  title?: string;
  text?: string;
};

/** Big conversion band — WhatsApp + Call. */
export function CtaBand({
  title = "Book your free counselling session today",
  text = "Take the first step towards the right college. Our experienced counsellors will help you choose the right course and college, and guide you through every step of admission.",
}: Props) {
  return (
    <section aria-labelledby="cta-title" className="py-16 md:py-24">
      <div className="container-page">
        <div className="relative isolate overflow-hidden rounded-[2rem] bg-gradient-to-br from-brand-700 via-brand-600 to-plum-600 px-6 py-14 text-white shadow-lift sm:px-12 md:py-20 lg:px-16">
          <div aria-hidden className="dot-grid absolute inset-0 -z-10 opacity-25 invert" />
          <div
            aria-hidden
            className="absolute -top-24 -right-24 -z-10 size-80 rounded-full bg-saffron-500/40 blur-3xl"
          />
          <svg
            aria-hidden
            viewBox="0 0 400 200"
            className="absolute right-0 bottom-0 -z-10 hidden w-[28rem] text-white/25 md:block"
            fill="none"
          >
            <path
              d="M10 190 Q 200 -40 390 120"
              stroke="currentColor"
              strokeWidth="2"
              strokeDasharray="4 8"
            />
            <circle cx="390" cy="120" r="6" fill="currentColor" />
          </svg>

          <div className="max-w-2xl">
            <p className="text-xs font-bold tracking-[0.18em] text-saffron-300 uppercase">
              No fees · No pressure · Honest advice
            </p>
            <h2 id="cta-title" className="mt-4 text-h2 text-white">
              {title}
            </h2>
            <p className="mt-5 text-lead text-white/80">{text}</p>
            <div className="mt-9 flex flex-col gap-3 sm:flex-row">
              <Button asChild size="lg">
                <a href={whatsappUrl()} target="_blank" rel="noopener noreferrer">
                  <WhatsAppIcon /> Chat on WhatsApp
                </a>
              </Button>
              <Button asChild size="lg" variant="outline-inverse">
                <a href={`tel:${primaryPhone.tel}`}>
                  <Phone /> Call {primaryPhone.display}
                </a>
              </Button>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
