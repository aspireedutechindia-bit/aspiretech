import { ContactCards } from "@/components/contact/contact-cards";
import { LazyContactForm } from "@/components/contact/lazy-contact-form";
import { LazyMap } from "@/components/contact/lazy-map";
import { Reveal } from "@/components/motion/reveal";
import { SectionHeading } from "@/components/shared/section-heading";

export function ContactSection() {
  return (
    <section id="contact" aria-labelledby="contact-title" className="section bg-white">
      <div className="container-page grid gap-12 lg:grid-cols-[1fr_1.1fr] lg:gap-16">
        <div>
          <SectionHeading
            id="contact-title"
            eyebrow="Get in touch"
            title="Connect with us for more details"
            intro="Questions about courses, colleges, entrance exams or admission rounds? Our expert counsellors are just a message away — with clear, personalised advice."
          />
          <ContactCards className="mt-10" />
          <LazyMap className="mt-4 aspect-[16/10]" />
        </div>
        <Reveal>
          <LazyContactForm className="lg:sticky lg:top-28" />
        </Reveal>
      </div>
    </section>
  );
}
