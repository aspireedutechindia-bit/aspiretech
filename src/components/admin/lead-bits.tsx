import { AlertTriangle, Mail, Phone } from "lucide-react";

import { WhatsAppIcon } from "@/components/shared/brand-icons";
import { leadStatuses, whatsappNumber } from "@/lib/lead-meta";
import { cn } from "@/lib/utils";

export function StatusBadge({ status }: { status: string }) {
  const s = leadStatuses.find((x) => x.value === status);
  return (
    <span
      className={cn(
        "inline-flex items-center rounded-full px-2.5 py-0.5 text-xs font-semibold whitespace-nowrap ring-1 ring-inset",
        s?.tone ?? "bg-zinc-100 text-zinc-600 ring-zinc-200",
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
        className={cn(base, "bg-brand-50 text-brand-700 hover:bg-brand-100")}
        aria-label={`Call ${name}`}
      >
        <Phone className="size-4" aria-hidden />
        {size === "lg" && "Call"}
      </a>
      <a
        href={`https://wa.me/${whatsappNumber(phone)}?text=${message}`}
        target="_blank"
        rel="noopener noreferrer"
        className={cn(base, "bg-[#e7f6ee] text-[#157a45] hover:bg-[#d3efe0]")}
        aria-label={`WhatsApp ${name}`}
      >
        <WhatsAppIcon className="size-4" aria-hidden />
        {size === "lg" && "WhatsApp"}
      </a>
      <a
        href={`mailto:${email}`}
        className={cn(base, "bg-ink/5 text-ink hover:bg-ink/10")}
        aria-label={`Email ${name}`}
      >
        <Mail className="size-4" aria-hidden />
        {size === "lg" && "Email"}
      </a>
    </div>
  );
}

export function DbError() {
  return (
    <div
      role="alert"
      className="flex gap-3 rounded-2xl border border-amber-200 bg-amber-50 p-5 text-sm text-amber-900"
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
