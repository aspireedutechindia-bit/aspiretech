"use client";

import { Phone } from "lucide-react";
import { lazy, Suspense, useEffect, useRef, useState } from "react";

import { WhatsAppIcon } from "@/components/shared/brand-icons";
import { primaryPhone, whatsappUrl } from "@/data/site";
import { cn } from "@/lib/utils";

const ContactForm = lazy(() =>
  import("@/components/contact/contact-form").then((m) => ({ default: m.ContactForm })),
);

/**
 * The enquiry form for long pages (e.g. the bottom of the homepage): its code — form
 * handling and validation — is fetched only as the visitor scrolls towards it, so it
 * doesn't slow down the first screen. Until then (and without JavaScript) a same-sized
 * card offers the phone and WhatsApp options instead.
 */
export function LazyContactForm({ className }: { className?: string }) {
  const ref = useRef<HTMLDivElement>(null);
  const [load, setLoad] = useState(false);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (!entry?.isIntersecting) return;
        observer.disconnect();
        setLoad(true);
      },
      { rootMargin: "800px 0px" },
    );
    observer.observe(el);
    return () => observer.disconnect();
  }, []);

  const placeholder = <FormPlaceholder className={className} />;
  if (!load) return <div ref={ref}>{placeholder}</div>;
  return (
    <Suspense fallback={placeholder}>
      <ContactForm className={className} />
    </Suspense>
  );
}

/** Same footprint as the form, so swapping it in doesn't move the page. */
function FormPlaceholder({ className }: { className?: string }) {
  return (
    <div
      className={cn(
        "relative flex min-h-[862px] flex-col rounded-3xl border border-line bg-white p-6 shadow-lift sm:min-h-[635px] sm:p-8 lg:min-h-[657px]",
        className,
      )}
    >
      <p className="font-display text-h3 text-ink">Book your free counselling session</p>
      <p className="mt-2 text-sm text-ink-soft">
        The enquiry form is loading. Prefer to talk now? Call or message a counsellor:
      </p>
      <div className="mt-6 flex flex-wrap gap-3 text-sm font-semibold">
        <a
          href={`tel:${primaryPhone.tel}`}
          className="inline-flex items-center gap-2 rounded-full border border-line px-4 py-2.5 text-ink hover:border-brand-500"
        >
          <Phone className="size-4 text-brand-500" aria-hidden /> {primaryPhone.display}
        </a>
        <a
          href={whatsappUrl()}
          target="_blank"
          rel="noopener noreferrer"
          className="inline-flex items-center gap-2 rounded-full border border-line px-4 py-2.5 text-ink hover:border-brand-500"
        >
          <WhatsAppIcon className="size-4 text-[#157a45]" /> WhatsApp
        </a>
      </div>
    </div>
  );
}
