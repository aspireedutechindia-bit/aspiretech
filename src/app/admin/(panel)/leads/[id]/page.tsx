import { ArrowLeft } from "lucide-react";
import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";

import { DeleteLeadButton } from "@/components/admin/delete-lead-button";
import { ContactLinks, DbError, StatusBadge } from "@/components/admin/lead-bits";
import { LeadEditForm } from "@/components/admin/lead-edit-form";
import { formatDateTime, type Lead } from "@/lib/lead-meta";
import { requireAdmin } from "@/lib/server/auth";
import { getLead } from "@/lib/server/leads";

export const metadata: Metadata = { title: "Lead" };

export default async function LeadPage({ params }: { params: Promise<{ id: string }> }) {
  await requireAdmin();
  const id = Number((await params).id);
  if (!Number.isInteger(id) || id < 1) notFound();

  let lead: Lead | null;
  try {
    lead = await getLead(id);
  } catch (error) {
    console.error("Lead query failed:", error);
    return <DbError />;
  }
  if (!lead) notFound();

  const details: [string, string | null][] = [
    ["Phone", lead.phone],
    ["Email", lead.email],
    ["Home city", lead.city],
    [lead.form === "apply" ? "Course" : "Interested in", lead.course],
    ["Preferred college", lead.college],
    ["Seat type", lead.quota],
    ["Entrance exam & score", lead.exam],
    ["Preferred location", lead.location],
    ["Sent from page", lead.page],
    ["Form", lead.form === "apply" ? "Apply form" : "Contact form"],
    ["Received", formatDateTime(lead.created_at)],
    ["Last updated", formatDateTime(lead.updated_at)],
  ];

  return (
    <>
      <Link
        href="/admin/leads/"
        className="mb-4 inline-flex items-center gap-1.5 text-sm font-medium text-ink-soft hover:text-ink"
      >
        <ArrowLeft className="size-4" aria-hidden /> All leads
      </Link>

      <div className="mb-6 flex flex-wrap items-start justify-between gap-4">
        <div>
          <p className="text-sm text-ink-soft">Lead #{lead.id}</p>
          <h1 className="mt-1 font-display text-2xl font-semibold sm:text-3xl">{lead.name}</h1>
          <div className="mt-2">
            <StatusBadge status={lead.status} />
          </div>
        </div>
        <ContactLinks name={lead.name} phone={lead.phone} email={lead.email} size="lg" />
      </div>

      <div className="grid gap-4 lg:grid-cols-[1fr_380px]">
        <div className="space-y-4">
          <section className="rounded-2xl border border-line bg-white p-5 sm:p-6">
            <h2 className="font-sans text-base font-semibold">Details</h2>
            <dl className="mt-4 grid gap-x-6 gap-y-3 sm:grid-cols-2">
              {details
                .filter(([, v]) => v)
                .map(([k, v]) => (
                  <div key={k}>
                    <dt className="text-xs font-semibold tracking-wide text-ink-soft uppercase">
                      {k}
                    </dt>
                    <dd className="mt-0.5 break-words">{v}</dd>
                  </div>
                ))}
            </dl>
          </section>
          <section className="rounded-2xl border border-line bg-white p-5 sm:p-6">
            <h2 className="font-sans text-base font-semibold">Message</h2>
            <p className="mt-3 whitespace-pre-wrap text-ink-soft">
              {lead.message || "No message."}
            </p>
          </section>
        </div>

        <aside className="space-y-4">
          <section className="rounded-2xl border border-line bg-white p-5 sm:p-6">
            <h2 className="font-sans text-base font-semibold">Follow-up</h2>
            <LeadEditForm
              id={lead.id}
              status={lead.status}
              notes={lead.notes}
              followUp={lead.follow_up ?? ""}
            />
          </section>
          <DeleteLeadButton id={lead.id} name={lead.name} />
        </aside>
      </div>
    </>
  );
}
