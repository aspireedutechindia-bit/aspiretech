"use client";

import { BellRing, CheckCircle2, Loader2 } from "lucide-react";
import { useId, useState } from "react";

import { Honeypot, selectClass, SubmitError } from "@/components/forms/form-kit";
import { WhatsAppIcon } from "@/components/shared/brand-icons";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { site } from "@/data/site";
import { markEnquirySent } from "@/lib/apply-link";
import { submitLead } from "@/lib/submit-lead";
import { cn } from "@/lib/utils";

export const alertCourses = [
  "Engineering (MHT-CET / JEE)",
  "MBA / MMS (CAT / MAH-CET)",
  "Medical (NEET)",
  "Law (CLAT / MAH-LLB CET)",
  "BBA / BMS / BCA",
  "Other course",
] as const;

const PHONE = /^\+?[\d\s()-]{8,18}$/;

type Status = "idle" | "sending" | "done" | "error";

/**
 * "Get admission alerts on WhatsApp": a short sign-up (name, WhatsApp number, course). Each
 * sign-up is saved as a lead with the form label "WhatsApp alerts", so the team can add the
 * number to the right broadcast list.
 */
export function AlertsSignup({
  course,
  className,
  titleAs: Title = "h2",
}: {
  /** Pre-selected course, e.g. on the MBA page. */
  course?: (typeof alertCourses)[number];
  className?: string;
  titleAs?: "h2" | "h3";
}) {
  const uid = useId();
  const [status, setStatus] = useState<Status>("idle");
  const [errors, setErrors] = useState<{ name?: string; phone?: string }>({});

  async function onSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const data = new FormData(e.currentTarget);
    const name = String(data.get("name") ?? "").trim();
    const phone = String(data.get("phone") ?? "").trim();
    const chosen = String(data.get("course") ?? "");
    const botcheck = String(data.get("botcheck") ?? "");
    const next = {
      name: name.length < 2 ? "Please enter your name." : undefined,
      phone: PHONE.test(phone) ? undefined : "Please enter a valid WhatsApp number.",
    };
    setErrors(next);
    if (next.name || next.phone) return;

    setStatus("sending");
    try {
      await submitLead(
        {
          form: "alerts",
          name,
          phone,
          email: "",
          course: chosen,
          message: "Wants exam, result and CAP round alerts on WhatsApp.",
          formLabel: "WhatsApp alerts",
          botcheck,
        },
        {
          subject: `WhatsApp alerts sign-up: ${chosen} — ${name}`,
          fromName: `${site.shortName} website`,
          fields: { Name: name, "WhatsApp number": phone, Course: chosen },
        },
      );
      markEnquirySent();
      setStatus("done");
    } catch {
      setStatus("error");
    }
  }

  const box = cn(
    "relative rounded-3xl border border-[#157a45]/20 bg-gradient-to-br from-[#e7f6ee] to-white p-6 shadow-soft sm:p-8",
    className,
  );

  if (status === "done") {
    return (
      <div role="status" className={box}>
        <p className="flex items-center gap-2 font-sans text-lg font-bold text-ink">
          <CheckCircle2 className="size-6 text-[#157a45]" aria-hidden />
          You&apos;re on the list!
        </p>
        <p className="mt-2 text-ink-soft">
          Save <strong className="text-ink">{site.whatsapp.display}</strong> in your contacts as
          &ldquo;Aspire EduTech&rdquo; — WhatsApp only delivers our alerts if the number is saved.
        </p>
      </div>
    );
  }

  return (
    <form onSubmit={onSubmit} noValidate aria-labelledby={`${uid}-title`} className={box}>
      <Title
        id={`${uid}-title`}
        className="flex items-center gap-2.5 font-sans text-xl font-bold text-ink"
      >
        <span className="grid size-10 shrink-0 place-items-center rounded-xl bg-[#157a45] text-white">
          <WhatsAppIcon className="size-5" />
        </span>
        Get admission alerts on WhatsApp
      </Title>
      <p className="mt-3 text-ink-soft">
        Exam dates, results, CAP round schedules and deadlines for your course — sent when they are
        announced. Free, and you can stop anytime.
      </p>

      <div className="mt-6 grid gap-4 sm:grid-cols-3">
        <div>
          <Label htmlFor={`${uid}-name`}>Name</Label>
          <Input
            id={`${uid}-name`}
            name="name"
            autoComplete="name"
            className="mt-2 bg-white"
            aria-invalid={errors.name ? true : undefined}
            aria-describedby={errors.name ? `${uid}-name-error` : undefined}
          />
          {errors.name && (
            <p id={`${uid}-name-error`} className="mt-1.5 text-sm text-destructive">
              {errors.name}
            </p>
          )}
        </div>
        <div>
          <Label htmlFor={`${uid}-phone`}>WhatsApp number</Label>
          <Input
            id={`${uid}-phone`}
            name="phone"
            type="tel"
            inputMode="tel"
            autoComplete="tel"
            placeholder="+91"
            className="mt-2 bg-white"
            aria-invalid={errors.phone ? true : undefined}
            aria-describedby={errors.phone ? `${uid}-phone-error` : undefined}
          />
          {errors.phone && (
            <p id={`${uid}-phone-error`} className="mt-1.5 text-sm text-destructive">
              {errors.phone}
            </p>
          )}
        </div>
        <div>
          <Label htmlFor={`${uid}-course`}>Course</Label>
          <select
            id={`${uid}-course`}
            name="course"
            defaultValue={course ?? alertCourses[0]}
            className={cn(selectClass, "mt-2")}
          >
            {alertCourses.map((c) => (
              <option key={c}>{c}</option>
            ))}
          </select>
        </div>
      </div>
      <Honeypot uid={uid} inputProps={{ name: "botcheck" }} />

      <div className="mt-6 flex flex-col gap-3 sm:flex-row sm:items-center">
        <Button type="submit" variant="whatsapp" disabled={status === "sending"}>
          {status === "sending" ? (
            <Loader2 className="animate-spin" aria-hidden />
          ) : (
            <BellRing aria-hidden />
          )}
          Send me alerts
        </Button>
        <p className="text-xs leading-relaxed text-ink-soft">
          By signing up you agree to receive WhatsApp messages from {site.shortName}. Reply STOP to
          unsubscribe.
        </p>
      </div>
      {status === "error" && <SubmitError what="sign-up" />}
    </form>
  );
}
