"use client";

import { CheckCircle2, Loader2, Send } from "lucide-react";
import { useId, useState } from "react";
import { useForm } from "react-hook-form";

import {
  FieldError,
  fieldA11y,
  Honeypot,
  lazyResolver,
  selectClass,
  SubmitError,
} from "@/components/forms/form-kit";
import { WhatsAppIcon } from "@/components/shared/brand-icons";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import { site, whatsappUrl } from "@/data/site";
import type { FormValues } from "@/components/contact/contact-schema";
import { cn } from "@/lib/utils";
import { markEnquirySent } from "@/lib/apply-link";
import { submitLead } from "@/lib/submit-lead";

export const interestOptions = [
  "MBA / MMS admission",
  "Engineering admission",
  "Medical (NEET) admission",
  "Other programme admission",
  "Study abroad",
  "Test prep (SAT / GRE / GMAT)",
] as const;
export const locationOptions = [
  "Pune",
  "Mumbai",
  "Pune or Mumbai",
  "Abroad",
  "Not sure yet",
] as const;

/** Validation runs on zod, loaded on demand (first focus/submit) to keep it out of the initial page JS. */
const loadSchema = () => import("@/components/contact/contact-schema").then((m) => m.contactSchema);

const resolver = lazyResolver<FormValues>(loadSchema);

type Status = "idle" | "success" | "error";

export function ContactForm({
  className,
  titleAs: Title = "h3",
}: {
  className?: string;
  /** Heading level for the form title, to keep the page outline in order. */
  titleAs?: "h2" | "h3";
}) {
  const uid = useId();
  const [status, setStatus] = useState<Status>("idle");

  const {
    register,
    handleSubmit,
    reset,
    formState: { errors, isSubmitting },
  } = useForm<FormValues>({
    resolver,
    defaultValues: {
      name: "",
      phone: "",
      email: "",
      interest: "",
      location: "",
      message: "",
      botcheck: "",
    },
  });

  const onSubmit = async (values: FormValues) => {
    setStatus("idle");
    try {
      await submitLead(
        {
          form: "contact",
          name: values.name,
          phone: values.phone,
          email: values.email,
          course: values.interest,
          location: values.location,
          message: values.message,
          formLabel: window.location.pathname.startsWith("/contact")
            ? "Contact page"
            : "Contact section",
          botcheck: values.botcheck,
        },
        {
          subject: `New enquiry: ${values.interest} — ${values.name}`,
          fromName: `${site.shortName} website`,
          fields: {
            Name: values.name,
            Phone: values.phone,
            Email: values.email,
            "Interested in": values.interest,
            "Preferred location": values.location,
            Message: values.message || "—",
          },
        },
      );
      setStatus("success");
      markEnquirySent();
      reset();
    } catch {
      setStatus("error");
    }
  };

  const field = (name: keyof FormValues) => fieldA11y(uid, name, Boolean(errors[name]));
  const errorText = (name: keyof FormValues) => (
    <FieldError uid={uid} name={name} message={errors[name]?.message} />
  );

  if (status === "success") {
    return (
      <div
        role="status"
        className={cn(
          "flex flex-col items-center rounded-3xl border border-line bg-white p-10 text-center shadow-lift",
          className,
        )}
      >
        <span className="grid size-16 place-items-center rounded-full bg-[#157a45]/10 text-[#157a45]">
          <CheckCircle2 className="size-8" aria-hidden />
        </span>
        <h3 className="mt-6 text-h3">Thank you — we&apos;ve received your enquiry!</h3>
        <p className="mt-3 max-w-sm text-ink-soft">
          A counsellor will get in touch shortly. For a faster response, message us on WhatsApp.
        </p>
        <div className="mt-8 flex flex-col gap-3 sm:flex-row">
          <Button asChild variant="whatsapp">
            <a href={whatsappUrl()} target="_blank" rel="noopener noreferrer">
              <WhatsAppIcon /> WhatsApp us
            </a>
          </Button>
          <Button variant="outline" onClick={() => setStatus("idle")}>
            Send another enquiry
          </Button>
        </div>
      </div>
    );
  }

  return (
    <form
      onSubmit={handleSubmit(onSubmit)}
      onFocus={() => void loadSchema()}
      noValidate
      aria-labelledby={`${uid}-title`}
      className={cn(
        "relative rounded-3xl border border-line bg-white p-6 shadow-lift sm:p-8",
        className,
      )}
    >
      <Title id={`${uid}-title`} className="text-h3">
        Book your free counselling session
      </Title>
      <p className="mt-2 text-sm text-ink-soft">
        Fill in your details and our counsellor will get back to you. Fields marked * are required.
      </p>

      <div className="mt-7 grid gap-5 sm:grid-cols-2">
        <div className="sm:col-span-2">
          <Label htmlFor={`${uid}-name`}>Full name *</Label>
          <Input {...field("name")} autoComplete="name" className="mt-2" {...register("name")} />
          {errorText("name")}
        </div>
        <div>
          <Label htmlFor={`${uid}-phone`}>Phone *</Label>
          <Input
            {...field("phone")}
            type="tel"
            inputMode="tel"
            autoComplete="tel"
            placeholder="+91"
            className="mt-2"
            {...register("phone")}
          />
          {errorText("phone")}
        </div>
        <div>
          <Label htmlFor={`${uid}-email`}>Email *</Label>
          <Input
            {...field("email")}
            type="email"
            autoComplete="email"
            className="mt-2"
            {...register("email")}
          />
          {errorText("email")}
        </div>
        <div>
          <Label htmlFor={`${uid}-interest`}>Interested in *</Label>
          <select
            {...field("interest")}
            className={cn(selectClass, "mt-2")}
            {...register("interest")}
          >
            <option value="" disabled>
              Choose an option
            </option>
            {interestOptions.map((o) => (
              <option key={o}>{o}</option>
            ))}
          </select>
          {errorText("interest")}
        </div>
        <div>
          <Label htmlFor={`${uid}-location`}>Preferred location *</Label>
          <select
            {...field("location")}
            className={cn(selectClass, "mt-2")}
            {...register("location")}
          >
            <option value="" disabled>
              Choose a location
            </option>
            {locationOptions.map((o) => (
              <option key={o}>{o}</option>
            ))}
          </select>
          {errorText("location")}
        </div>
        <div className="sm:col-span-2">
          <Label htmlFor={`${uid}-message`}>Message</Label>
          <Textarea
            {...field("message")}
            rows={4}
            placeholder="Your course, entrance exam score or questions (optional)"
            className="mt-2"
            {...register("message")}
          />
          {errorText("message")}
        </div>

        <Honeypot uid={uid} inputProps={register("botcheck")} />
      </div>

      <div aria-live="assertive">{status === "error" && <SubmitError />}</div>

      <Button type="submit" size="lg" className="mt-7 w-full" disabled={isSubmitting}>
        {isSubmitting ? (
          <>
            <Loader2 className="animate-spin" aria-hidden /> Sending…
          </>
        ) : (
          <>
            Request a callback <Send />
          </>
        )}
      </Button>
    </form>
  );
}
