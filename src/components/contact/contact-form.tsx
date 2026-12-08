"use client";

import { AlertCircle, CheckCircle2, Loader2, Send } from "lucide-react";
import { useId, useState } from "react";
import { type FieldErrors, type Resolver, useForm } from "react-hook-form";

import { WhatsAppIcon } from "@/components/shared/brand-icons";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import { primaryPhone, site, whatsappUrl } from "@/data/site";
import type { FormValues } from "@/components/contact/contact-schema";
import { cn } from "@/lib/utils";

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

/** Minimal zod → react-hook-form bridge (keeps @hookform/resolvers and zod v3 out of the bundle). */
const resolver: Resolver<FormValues> = async (values) => {
  const schema = await loadSchema();
  const result = schema.safeParse(values);
  if (result.success) return { values: result.data, errors: {} };
  const errors: FieldErrors<FormValues> = {};
  for (const issue of result.error.issues) {
    const key = issue.path[0] as keyof FormValues;
    errors[key] ??= { type: issue.code, message: issue.message };
  }
  return { values: {}, errors };
};
type Status = "idle" | "success" | "error";

const ACCESS_KEY = process.env.NEXT_PUBLIC_WEB3FORMS_KEY ?? "";
const isConfigured = ACCESS_KEY.length > 0 && !ACCESS_KEY.startsWith("YOUR_");

const selectClass =
  "h-12 w-full appearance-none rounded-xl border border-input bg-white bg-[url('data:image/svg+xml;utf8,<svg xmlns=%22http://www.w3.org/2000/svg%22 viewBox=%220 0 24 24%22 fill=%22none%22 stroke=%22%2346536d%22 stroke-width=%222%22><path d=%22m6 9 6 6 6-6%22/></svg>')] bg-[length:1.1rem] bg-[right_0.9rem_center] bg-no-repeat px-4 pr-10 text-base text-ink md:text-[0.9375rem] shadow-xs transition-[border-color,box-shadow] outline-none focus-visible:border-brand-500 focus-visible:ring-4 focus-visible:ring-brand-500/15 aria-invalid:border-destructive";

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
    if (!isConfigured) {
      console.warn("Contact form: set NEXT_PUBLIC_WEB3FORMS_KEY in .env.local and rebuild.");
      setStatus("error");
      return;
    }
    try {
      const res = await fetch("https://api.web3forms.com/submit", {
        method: "POST",
        headers: { "Content-Type": "application/json", Accept: "application/json" },
        body: JSON.stringify({
          access_key: ACCESS_KEY,
          subject: `New enquiry: ${values.interest} — ${values.name}`,
          from_name: `${site.shortName} website`,
          replyto: values.email,
          Name: values.name,
          Phone: values.phone,
          Email: values.email,
          "Interested in": values.interest,
          "Preferred location": values.location,
          Message: values.message || "—",
          botcheck: values.botcheck,
        }),
      });
      const data = (await res.json()) as { success?: boolean };
      if (!res.ok || !data.success) throw new Error("Submission failed");
      setStatus("success");
      reset();
    } catch {
      setStatus("error");
    }
  };

  const field = (name: keyof FormValues) => ({
    id: `${uid}-${name}`,
    "aria-invalid": errors[name] ? true : undefined,
    "aria-describedby": errors[name] ? `${uid}-${name}-error` : undefined,
  });

  const errorText = (name: keyof FormValues) =>
    errors[name] ? (
      <p
        id={`${uid}-${name}-error`}
        className="mt-1.5 flex items-center gap-1.5 text-sm text-destructive"
      >
        <AlertCircle className="size-3.5 shrink-0" aria-hidden />
        {errors[name]?.message}
      </p>
    ) : null;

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

        {/* Honeypot — hidden from people and assistive tech */}
        <div aria-hidden className="absolute -left-[9999px] h-px w-px overflow-hidden">
          <label htmlFor={`${uid}-botcheck`}>Leave this field empty</label>
          <input
            id={`${uid}-botcheck`}
            tabIndex={-1}
            autoComplete="off"
            {...register("botcheck")}
          />
        </div>
      </div>

      <div aria-live="assertive">
        {status === "error" && (
          <div
            role="alert"
            className="mt-6 flex gap-3 rounded-2xl border border-destructive/30 bg-destructive/5 p-4 text-sm text-ink"
          >
            <AlertCircle className="mt-0.5 size-4 shrink-0 text-destructive" aria-hidden />
            <p>
              Sorry, we couldn&apos;t send your message. Please try again, or reach us directly on{" "}
              <a href={whatsappUrl()} className="font-semibold text-brand-600 underline">
                WhatsApp
              </a>{" "}
              or{" "}
              <a
                href={`tel:${primaryPhone.tel}`}
                className="font-semibold text-brand-600 underline"
              >
                {primaryPhone.display}
              </a>
              .
            </p>
          </div>
        )}
      </div>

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
