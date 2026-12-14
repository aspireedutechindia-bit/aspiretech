import { AlertTriangle, Mail, Phone, Repeat2, UserRound } from "lucide-react";

import { WhatsAppIcon } from "@/components/shared/brand-icons";
import { leadStatuses, whatsappNumber } from "@/lib/lead-meta";
import { cn } from "@/lib/utils";

export function StatusBadge({ status }: { status: string }) {
  const s = leadStatuses.find((x) => x.value === status);
  return (
    <span
      className={cn(
        "inline-flex items-center rounded-full px-2.5 py-0.5 text-xs font-semibold whitespace-nowrap ring-1 ring-inset",
        s?.tone ??
          "bg-zinc-100 text-zinc-600 ring-zinc-200 dark:bg-zinc-400/10 dark:text-zinc-300 dark:ring-zinc-400/25",
      )}
    >
      {s?.label ?? status}
    </span>
  );
}

/** Call / WhatsApp / email shortcuts for one lead. */
export function ContactLinks({
  name,
  phone,
  email,
  size = "sm",
}: {
  name: string;
  phone: string;
  email: string;
  size?: "sm" | "lg";
}) {
  const first = name.split(" ")[0];
  const message = encodeURIComponent(
    `Hello ${first}, this is Aspire EduTech. Thank you for your enquiry on our website.`,
  );
  const base =
    size === "lg"
      ? "inline-flex h-10 items-center gap-2 rounded-full px-4 text-sm font-semibold"
      : "inline-flex size-8 items-center justify-center rounded-full";
  return (
    <div className="flex flex-wrap items-center gap-1.5">
      <a
        href={`tel:${phone.replace(/[^\d+]/g, "")}`}
        className={cn(base, "bg-brand-50 text-brand-700 hover:bg-brand-100 dark:text-brand-200")}
        aria-label={`Call ${name}`}
      >
        <Phone className="size-4" aria-hidden />
        {size === "lg" && "Call"}
      </a>
      <a
        href={`https://wa.me/${whatsappNumber(phone)}?text=${message}`}
        target="_blank"
        rel="noopener noreferrer"
        className={cn(
          base,
          "bg-[#e7f6ee] text-[#157a45] hover:bg-[#d3efe0] dark:bg-emerald-400/10 dark:text-emerald-300 dark:hover:bg-emerald-400/20",
        )}
        aria-label={`WhatsApp ${name}`}
      >
        <WhatsAppIcon className="size-4" aria-hidden />
        {size === "lg" && "WhatsApp"}
      </a>
      {email && (
        <a
          href={`mailto:${email}`}
          className={cn(base, "bg-ink/5 text-ink hover:bg-ink/10")}
          aria-label={`Email ${name}`}
        >
          <Mail className="size-4" aria-hidden />
          {size === "lg" && "Email"}
        </a>
      )}
    </div>
  );
}

export function DbError() {
  return (
    <div
      role="alert"
      className="flex gap-3 rounded-2xl border border-amber-200 bg-amber-50 p-5 text-sm text-amber-900 dark:border-amber-400/30 dark:bg-amber-400/10 dark:text-amber-100"
    >
      <AlertTriangle className="mt-0.5 size-5 shrink-0" aria-hidden />
      <div>
        <p className="font-semibold">The lead database isn&apos;t reachable.</p>
        <p className="mt-1">
          On Vercel, check that the Neon database is connected to this project (Storage tab) and
          that DATABASE_URL is set, then redeploy. The server log has the exact error.
        </p>
      </div>
    </div>
  );
}

export function PageTitle({ title, children }: { title: string; children?: React.ReactNode }) {
  return (
    <div className="mb-6 flex flex-wrap items-end justify-between gap-4">
      <h1 className="font-display text-2xl font-semibold sm:text-3xl">{title}</h1>
      {children}
    </div>
  );
}

/** Who handles the lead. */
export function AssigneeTag({ name }: { name: string | null }) {
  return (
    <span
      className={cn(
        "inline-flex max-w-full items-center gap-1 text-xs",
        name ? "text-ink-soft" : "font-medium text-saffron-700 dark:text-saffron-300",
      )}
    >
      <UserRound className="size-3.5 shrink-0" aria-hidden />
      <span className="truncate">{name ?? "Unassigned"}</span>
    </span>
  );
}

/** "Asked 3 times" for leads that sent a form more than once. */
export function RepeatBadge({ count }: { count: number }) {
  if (count < 1) return null;
  return (
    <span
      className="inline-flex items-center gap-1 rounded-full bg-saffron-50 px-2 py-0.5 text-xs font-semibold whitespace-nowrap text-saffron-700 ring-1 ring-saffron-100 ring-inset dark:bg-saffron-400/10 dark:text-saffron-300 dark:ring-saffron-400/30"
      title="The same phone number sent a form again"
    >
      <Repeat2 className="size-3.5" aria-hidden />
      Asked {count + 1}×
    </span>
  );
}

/** Small uppercase label for where the lead came from, e.g. "GOOGLE". */
export function SourceTag({ source }: { source: string | null }) {
  return (
    <span className="inline-flex items-center rounded-md bg-ink/6 px-1.5 py-0.5 text-[0.7rem] font-semibold tracking-wide text-ink-soft uppercase">
      {source ?? "Not recorded"}
    </span>
  );
}
