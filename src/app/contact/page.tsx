import type { Metadata } from "next";
import Link from "next/link";

import { ContactCards } from "@/components/contact/contact-cards";
import { ContactForm } from "@/components/contact/contact-form";
import { LazyMap } from "@/components/contact/lazy-map";
import { InstagramIcon } from "@/components/shared/brand-icons";
import { JsonLd } from "@/components/shared/json-ld";
import { site } from "@/data/site";
import { breadcrumbSchema } from "@/lib/schema";
import { pageMetadata } from "@/lib/seo";

export const metadata: Metadata = pageMetadata({
  title: "Contact Us — Book a Free Counselling Session in Wakad, Pune",
  description:
    "Contact Aspire EduTech Services, 327 The Address Commercia, Wakad, Pune. Call +91 9270143334 / +91 8767331852, WhatsApp or email us to book your free admission counselling session.",
  path: "/contact/",
});

export default function ContactPage() {
  return (
    <>
      <JsonLd data={breadcrumbSchema([{ name: "Contact", path: "/contact/" }])} />
      <section aria-labelledby="page-title" className="mesh-bg relative overflow-hidden">
        <div
          aria-hidden
          className="dot-grid absolute inset-0 [mask-image:linear-gradient(to_bottom,black,transparent_80%)]"
        />
        <div className="container-page relative pt-8 pb-12 md:pt-12 md:pb-16">
          <nav aria-label="Breadcrumb" className="text-sm text-ink-soft">
            <ol className="flex items-center gap-1.5">
              <li>
                <Link href="/" className="hover:text-brand-600">
                  Home
                </Link>
              </li>
              <li aria-hidden>›</li>
              <li aria-current="page" className="font-semibold text-ink">
                Contact
              </li>
            </ol>
          </nav>
          <p className="eyebrow mt-8">Contact us</p>
          <h1 id="page-title" className="mt-4 max-w-3xl text-h1">
            Connect with us for more information
          </h1>
          <p className="mt-6 max-w-2xl text-lead text-ink-soft">
            For personalised guidance and expert advice on your educational journey, connect with
            Aspire EduTech today. Our team is here with tailored solutions for your academic and
            career goals.
          </p>
        </div>
      </section>

      <section
        id="enquiry"
        aria-label="Enquiry form and contact details"
        className="scroll-mt-24 pb-20 md:pb-28"
      >
        <div className="container-page grid gap-10 lg:grid-cols-[1.15fr_1fr] lg:gap-14">
          <ContactForm titleAs="h2" />
          <div>
            <ContactCards full />
            <a
              href={site.instagram.url}
              target="_blank"
              rel="noopener noreferrer"
              className="mt-4 flex items-center gap-4 rounded-2xl bg-gradient-to-r from-plum-600 via-plum-500 to-saffron-600 p-5 text-white transition-shadow hover:shadow-lift"
            >
              <InstagramIcon className="size-7" />
              <span>
                <span className="block text-sm text-white/85">Connect with us on Instagram</span>
                <span className="block font-semibold">{site.instagram.handle}</span>
              </span>
              <span className="sr-only">(opens in a new tab)</span>
            </a>
          </div>
        </div>
        <div className="container-page mt-10">
          <LazyMap className="aspect-[4/3] sm:aspect-[21/9]" />
        </div>
      </section>
    </>
  );
}
