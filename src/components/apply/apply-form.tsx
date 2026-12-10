"use client";

import { CheckCircle2, Loader2, Send } from "lucide-react";
import { useEffect, useId, useState } from "react";
import { useForm, useWatch } from "react-hook-form";

import type { ApplyValues } from "@/components/apply/apply-schema";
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
import { findCollege, type Region, regionLabels, streams } from "@/data/colleges";
import { site, whatsappUrl } from "@/data/site";
import { cn } from "@/lib/utils";
import { markEnquirySent } from "@/lib/apply-link";
import { submitLead } from "@/lib/submit-lead";

const loadSchema = () => import("@/components/apply/apply-schema").then((m) => m.applySchema);
const resolver = lazyResolver<ApplyValues>(loadSchema);

/** Course choices: the college-list streams plus programmes without a list. */
const streamOptions = [
  ...streams.map((s) => ({ value: s.key as string, label: s.label })),
  { value: "abroad", label: "International (study abroad)" },
  { value: "other", label: "Other programme" },
];
const HELP_ME_CHOOSE = "Not sure yet — help me choose";
const quotaOptions = [
  "Merit seat (CAP / entrance merit)",
  "Management quota (paid seat)",
  "Either — please advise me",
];
const regionOrder: Region[] = ["Pune", "Mumbai", "Maharashtra", "India"];

type Status = "idle" | "success" | "error";

type Props = {
  className?: string;
  /** "dialog": inside the apply pop-up — no card frame or title (the pop-up has its own). */
  variant?: "page" | "dialog";
  /** Pre-selected course and college (slug). Without it, ?college= / ?stream= in the URL is used. */
  preset?: { stream?: string; college?: string };
  /** How the admin names this form, e.g. "Auto pop-up". */
  formLabel?: string;
};

/** Admission application. Opening /apply/?college=<slug> pre-selects that college. */
export function ApplyForm({ className, variant = "page", preset, formLabel }: Props) {
  const inDialog = variant === "dialog";
  const uid = useId();
  const [status, setStatus] = useState<Status>("idle");

  const {
    register,
    handleSubmit,
    reset,
    control,
    setValue,
    formState: { errors, isSubmitting },
  } = useForm<ApplyValues>({
    resolver,
    defaultValues: {
      name: "",
      phone: "",
      email: "",
      city: "",
      stream: "",
      college: "",
      quota: "",
      exam: "",
      message: "",
      botcheck: "",
    },
  });

  // Pre-fill from the pop-up's preset, or from the link (?college=slug or ?stream=mba).
  useEffect(() => {
    const params = new URLSearchParams(window.location.search);
    const slug = preset ? preset.college : params.get("college");
    const found = findCollege(slug ?? "");
    const stream = found?.stream.key ?? (preset ? preset.stream : params.get("stream")) ?? "";
    if (streamOptions.some((o) => o.value === stream)) setValue("stream", stream);
    if (found) setValue("college", found.college.name);
  }, [setValue, preset]);

  const streamKey = useWatch({ control, name: "stream" });
  const stream = streams.find((s) => s.key === streamKey);

  const onSubmit = async (v: ApplyValues) => {
    setStatus("idle");
    const course = streamOptions.find((o) => o.value === v.stream)?.label ?? v.stream;
    const college = v.college || HELP_ME_CHOOSE;
    try {
      await submitLead(
        {
          form: "apply",
          name: v.name,
          phone: v.phone,
          email: v.email,
          city: v.city,
          course,
          college,
          quota: v.quota,
          exam: v.exam,
          message: v.message,
          formLabel: formLabel ?? (inDialog ? "Apply pop-up" : "Apply page"),
          botcheck: v.botcheck,
        },
        {
          subject: `Admission application: ${course} — ${v.name}`,
          fromName: `${site.shortName} website`,
          fields: {
            "Student name": v.name,
            Phone: v.phone,
            Email: v.email,
            "Home city": v.city,
            Course: course,
            "Preferred college": college,
            "Seat type": v.quota,
            "Entrance exam & score": v.exam || "—",
            Message: v.message || "—",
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

  const field = (name: keyof ApplyValues) => fieldA11y(uid, name, Boolean(errors[name]));
  const errorText = (name: keyof ApplyValues) => (
    <FieldError uid={uid} name={name} message={errors[name]?.message} />
  );

  if (status === "success") {
    return (
      <div
        role="status"
        className={cn(
          "flex flex-col items-center bg-white text-center",
          inDialog ? "p-8" : "rounded-3xl border border-line p-10 shadow-lift",
          className,
        )}
      >
        <span className="grid size-16 place-items-center rounded-full bg-[#157a45]/10 text-[#157a45]">
          <CheckCircle2 className="size-8" aria-hidden />
        </span>
        <h2 className="mt-6 text-h3">Thank you — we&apos;ve received your application!</h2>
        <p className="mt-3 max-w-sm text-ink-soft">
          A counsellor will call you to understand your profile and plan the next steps. For a
          faster response, message us on WhatsApp.
        </p>
        <div className="mt-8 flex flex-col gap-3 sm:flex-row">
          <Button asChild variant="whatsapp">
            <a href={whatsappUrl()} target="_blank" rel="noopener noreferrer">
              <WhatsAppIcon /> WhatsApp us
            </a>
          </Button>
          <Button variant="outline" onClick={() => setStatus("idle")}>
            Submit another application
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
      aria-labelledby={inDialog ? undefined : `${uid}-title`}
      aria-label={inDialog ? "Admission application" : undefined}
      className={cn(
        "relative bg-white",
        inDialog ? "p-6 sm:p-8" : "rounded-3xl border border-line p-6 shadow-lift sm:p-8",
        className,
      )}
    >
      {inDialog ? (
        <p className="text-sm text-ink-soft">
          Share a few details and a counsellor will call you. Fields marked * are required.
        </p>
      ) : (
        <>
          <h2 id={`${uid}-title`} className="text-h3">
            Admission application
          </h2>
          <p className="mt-2 text-sm text-ink-soft">
            Tell us about the student and the college you&apos;re aiming for. Fields marked * are
            required.
          </p>
        </>
      )}

      <div className={cn("grid gap-5 sm:grid-cols-2", inDialog ? "mt-5" : "mt-7")}>
        <div className="sm:col-span-2">
          <Label htmlFor={`${uid}-name`}>Student&apos;s full name *</Label>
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
          <Label htmlFor={`${uid}-city`}>Your city *</Label>
          <Input
            {...field("city")}
            autoComplete="address-level2"
            placeholder="e.g. Nashik"
            className="mt-2"
            {...register("city")}
          />
          {errorText("city")}
        </div>
        <div>
          <Label htmlFor={`${uid}-stream`}>Course *</Label>
          <select
            {...field("stream")}
            className={cn(selectClass, "mt-2")}
            {...register("stream", { onChange: () => setValue("college", "") })}
          >
            <option value="" disabled>
              Choose a course
            </option>
            {streamOptions.map((o) => (
              <option key={o.value} value={o.value}>
                {o.label}
              </option>
            ))}
          </select>
          {errorText("stream")}
        </div>
        <div className="sm:col-span-2">
          <Label htmlFor={`${uid}-college`}>Preferred college</Label>
          {stream ? (
            <select
              {...field("college")}
              className={cn(selectClass, "mt-2")}
              {...register("college")}
            >
              <option value="">{HELP_ME_CHOOSE}</option>
              {regionOrder.map((region) => {
                const list = stream.colleges.filter((c) => c.region === region);
                return list.length === 0 ? null : (
                  <optgroup key={region} label={regionLabels[region]}>
                    {list.map((c) => (
                      <option key={c.slug} value={c.name}>
                        {c.name}
                      </option>
                    ))}
                  </optgroup>
                );
              })}
            </select>
          ) : (
            <Input
              {...field("college")}
              placeholder={
                streamKey === "abroad"
                  ? "Country or university, or leave blank"
                  : streamKey
                    ? "College name, or leave blank"
                    : "Choose a course first"
              }
              className="mt-2"
              {...register("college")}
            />
          )}
          {errorText("college")}
        </div>
        <fieldset className="sm:col-span-2">
          <legend className="text-sm font-semibold text-ink">Seat type *</legend>
          <div
            className="mt-2 grid gap-2 sm:grid-cols-3"
            aria-describedby={errors.quota ? `${uid}-quota-error` : undefined}
          >
            {quotaOptions.map((q) => (
              <label
                key={q}
                className="flex cursor-pointer items-start gap-2.5 rounded-xl border border-input bg-white px-3.5 py-3 text-sm leading-snug text-ink transition-colors hover:border-brand-500 has-[:checked]:border-brand-500 has-[:checked]:bg-brand-50 has-[:focus-visible]:ring-4 has-[:focus-visible]:ring-brand-500/15"
              >
                <input
                  type="radio"
                  value={q}
                  className="mt-0.5 size-4 shrink-0 accent-brand-600"
                  {...register("quota")}
                />
                {q}
              </label>
            ))}
          </div>
          {errorText("quota")}
        </fieldset>
        <div className="sm:col-span-2">
          <Label htmlFor={`${uid}-exam`}>Entrance exam &amp; score</Label>
          <Input
            {...field("exam")}
            placeholder="e.g. MHT-CET 92 percentile, or exam not taken yet"
            className="mt-2"
            {...register("exam")}
          />
          {errorText("exam")}
        </div>
        <div className={cn("sm:col-span-2", inDialog && "hidden")}>
          <Label htmlFor={`${uid}-message`}>Anything else?</Label>
          <Textarea
            {...field("message")}
            rows={3}
            placeholder="Other colleges you're considering, category, budget or questions (optional)"
            className="mt-2"
            {...register("message")}
          />
          {errorText("message")}
        </div>

        <Honeypot uid={uid} inputProps={register("botcheck")} />
      </div>

      <p className="mt-6 text-xs leading-relaxed text-ink-soft">
        This is a request for Aspire&apos;s admission help, not an application to the college
        itself. Admission is completed through the college&apos;s official process — merit rounds or
        the institute&apos;s management quota, as per the rules — and we guide you through every
        step.
      </p>

      <div aria-live="assertive">{status === "error" && <SubmitError what="application" />}</div>

      <Button type="submit" size="lg" className="mt-6 w-full" disabled={isSubmitting}>
        {isSubmitting ? (
          <>
            <Loader2 className="animate-spin" aria-hidden /> Sending…
          </>
        ) : (
          <>
            Submit application <Send />
          </>
        )}
      </Button>
    </form>
  );
}
