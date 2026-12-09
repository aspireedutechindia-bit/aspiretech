"use client";

import { CheckCircle2, Loader2, Send } from "lucide-react";
import { useEffect, useId, useState } from "react";
import { useForm } from "react-hook-form";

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
import { findCollege, streams } from "@/data/colleges";
import { site, whatsappUrl } from "@/data/site";
import { cn } from "@/lib/utils";
import { submitToWeb3Forms } from "@/lib/web3forms";

const loadSchema = () => import("@/components/apply/apply-schema").then((m) => m.applySchema);
const resolver = lazyResolver<ApplyValues>(loadSchema);

/** Course choices: the college-list streams plus programmes without a list. */
const streamOptions = [
  ...streams.map((s) => ({ value: s.key as string, label: s.label })),
  { value: "medical", label: "Medical (NEET)" },
  { value: "other", label: "Other programme" },
];
const HELP_ME_CHOOSE = "Not sure yet — help me choose";

type Status = "idle" | "success" | "error";

/** Admission-guidance application. Opening /apply/?college=<slug> pre-selects that college. */
export function ApplyForm({ className }: { className?: string }) {
  const uid = useId();
  const [status, setStatus] = useState<Status>("idle");

  const {
    register,
    handleSubmit,
    reset,
    watch,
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
      exam: "",
      message: "",
      botcheck: "",
    },
  });

  // Pre-fill from the link a college card points to (?college=slug or ?stream=mba).
  useEffect(() => {
    const params = new URLSearchParams(window.location.search);
    const found = findCollege(params.get("college") ?? "");
    const stream = found?.stream.key ?? params.get("stream") ?? "";
    if (streamOptions.some((o) => o.value === stream)) setValue("stream", stream);
    if (found) setValue("college", found.college.name);
  }, [setValue]);

  const streamKey = watch("stream");
  const stream = streams.find((s) => s.key === streamKey);

  const onSubmit = async (v: ApplyValues) => {
    setStatus("idle");
    const course = streamOptions.find((o) => o.value === v.stream)?.label ?? v.stream;
    const college = v.college || HELP_ME_CHOOSE;
    try {
      await submitToWeb3Forms(
        {
          subject: `Admission application: ${course} — ${v.name}`,
          fromName: `${site.shortName} website`,
          replyTo: v.email,
          botcheck: v.botcheck,
        },
        {
          "Student name": v.name,
          Phone: v.phone,
          Email: v.email,
          "Home city": v.city,
          Course: course,
          "Preferred college": college,
          "Entrance exam & score": v.exam || "—",
          Message: v.message || "—",
        },
      );
      setStatus("success");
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
          "flex flex-col items-center rounded-3xl border border-line bg-white p-10 text-center shadow-lift",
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
      aria-labelledby={`${uid}-title`}
      className={cn(
        "relative rounded-3xl border border-line bg-white p-6 shadow-lift sm:p-8",
        className,
      )}
    >
      <h2 id={`${uid}-title`} className="text-h3">
        Admission application
      </h2>
      <p className="mt-2 text-sm text-ink-soft">
        Tell us about the student and the college you&apos;re aiming for. Fields marked * are
        required.
      </p>

      <div className="mt-7 grid gap-5 sm:grid-cols-2">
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
              {(["Pune", "Mumbai"] as const).map((city) => (
                <optgroup key={city} label={city}>
                  {stream.colleges
                    .filter((c) => c.city === city)
                    .map((c) => (
                      <option key={c.slug} value={c.name}>
                        {c.name}
                      </option>
                    ))}
                </optgroup>
              ))}
            </select>
          ) : (
            <Input
              {...field("college")}
              placeholder={streamKey ? "College name, or leave blank" : "Choose a course first"}
              className="mt-2"
              {...register("college")}
            />
          )}
          {errorText("college")}
        </div>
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
        <div className="sm:col-span-2">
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
        This is an application for Aspire&apos;s admission guidance, not an application to the
        college itself. Final admission is through the college&apos;s official process; we help you
        through every step.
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
