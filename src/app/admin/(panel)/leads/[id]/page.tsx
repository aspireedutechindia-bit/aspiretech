import { ArrowLeft, History } from "lucide-react";
import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";

import { DeleteLeadButton } from "@/components/admin/delete-lead-button";
import {
  AssigneeTag,
  ContactLinks,
  DbError,
  RepeatBadge,
  SourceTag,
  StatusBadge,
} from "@/components/admin/lead-bits";
import { LeadEditForm } from "@/components/admin/lead-edit-form";
import { type Enquiry, formatDateTime, type Lead, pageName } from "@/lib/lead-meta";
import { requireAdmin } from "@/lib/server/auth";
import { getEnquiries, getLead } from "@/lib/server/leads";
import { assignableUsers } from "@/lib/server/users";

export const metadata: Metadata = { title: "Lead" };

export default async function LeadPage({ params }: { params: Promise<{ id: string }> }) {
  const viewer = await requireAdmin();
  const isAdmin = viewer.role === "admin";
  const id = Number((await params).id);
  if (!Number.isInteger(id) || id < 1 || id >= 2 ** 31) notFound();

  let lead: Lead | null;
  let enquiries: Enquiry[] = [];
  let users: { id: number; name: string }[] = [];
  try {
    lead = await getLead(id, viewer);
    if (lead) {
      [enquiries, users] = await Promise.all([
        lead.repeat_count > 0 ? getEnquiries(id) : Promise.resolve([]),
        isAdmin ? assignableUsers() : Promise.resolve([]),
      ]);
    }
  } catch (error) {
    console.error("Lead query failed:", error);
    return <DbError />;
  }
  // Counsellors get "not found" for leads that aren't theirs.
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
    ["Received", formatDateTime(lead.created_at)],
    ["Last updated", formatDateTime(lead.updated_at)],
  ];
  const campaign = [lead.utm_source, lead.utm_medium, lead.utm_campaign]
    .filter(Boolean)
    .join(" / ");
  const origin: [string, React.ReactNode][] = [
    ["Form", lead.form_label ?? (lead.form === "apply" ? "Apply form" : "Contact form")],
    ["Source", <SourceTag key="s" source={lead.source} />],
    ["Landed on", pageName(lead.landing_page)],
    ["Form sent from", pageName(lead.page)],
    ["Came from site", lead.referrer],
    ["Campaign tags", campaign || null],
  ];

  return (
    <>
      <Link
        href="/admin/leads/"
        className="mb-4 inline-flex items-center gap-1.5 text-sm font-medium text-ink-soft hover:text-ink"
      >
        <ArrowLeft className="size-4" aria-hidden /> {isAdmin ? "All leads" : "My leads"}
      </Link>

      <div className="mb-6 flex flex-wrap items-start justify-between gap-4">
        <div>
          <p className="text-sm text-ink-soft">Lead #{lead.id}</p>
          <h1 className="mt-1 font-display text-2xl font-semibold sm:text-3xl">{lead.name}</h1>
          <div className="mt-2 flex flex-wrap items-center gap-2">
            <StatusBadge status={lead.status} />
            <RepeatBadge count={lead.repeat_count} />
            <AssigneeTag name={lead.assignee_name} />
          </div>
        </div>
        <ContactLinks name={lead.name} phone={lead.phone} email={lead.email} size="lg" />
      </div>

      <div className="grid gap-4 lg:grid-cols-[minmax(0,1fr)_380px]">
        <div className="min-w-0 space-y-4">
          <Card title="Details">
            <dl className="mt-4 grid gap-x-6 gap-y-3 sm:grid-cols-2">
              {details
                .filter(([, v]) => v)
                .map(([k, v]) => (
                  <Item key={k} label={k}>
                    {v}
                  </Item>
                ))}
            </dl>
          </Card>

          <Card title="Where this lead came from">
            <dl className="mt-4 grid gap-x-6 gap-y-3 sm:grid-cols-2">
              {origin
                .filter(([, v]) => v)
                .map(([k, v]) => (
                  <Item key={k} label={k}>
                    {v}
                  </Item>
                ))}
            </dl>
            {!lead.landing_page && !lead.source && (
              <p className="mt-3 text-xs text-ink-soft">
                Sent before source tracking was added, so only the form&apos;s page is known.
              </p>
            )}
          </Card>

          <Card title="Message">
            <p className="mt-3 whitespace-pre-wrap text-ink-soft">
              {lead.message || "No message."}
            </p>
          </Card>

          {enquiries.length > 0 && (
            <Card
              title={
                <span className="flex items-center gap-2">
                  <History className="size-4" aria-hidden /> Enquiry history
                </span>
              }
            >
              <p className="mt-1 text-sm text-ink-soft">
                The same phone number sent{" "}
                {enquiries.length === 1 ? "another form" : `${enquiries.length} more forms`}. They
                are kept here instead of as separate leads.
              </p>
              <ol className="mt-4 space-y-3">
                {enquiries.map((e) => (
                  <EnquiryItem key={e.id} enquiry={e} />
                ))}
                <EnquiryItem
                  first
                  enquiry={{
                    ...lead,
                    id: 0,
                    form_label: lead.form_label,
                  }}
                />
              </ol>
            </Card>
          )}
        </div>

        <aside className="space-y-4">
          <Card title="Follow-up">
            <LeadEditForm
              id={lead.id}
              status={lead.status}
              notes={lead.notes}
              followUp={lead.follow_up ?? ""}
              assignee={isAdmin ? { current: lead.assigned_to, users } : undefined}
            />
          </Card>
          {isAdmin && <DeleteLeadButton id={lead.id} name={lead.name} />}
        </aside>
      </div>
    </>
  );
}

function Card({ title, children }: { title: React.ReactNode; children: React.ReactNode }) {
  return (
    <section className="rounded-2xl border border-line bg-white p-5 sm:p-6">
      <h2 className="font-sans text-base font-semibold">{title}</h2>
      {children}
    </section>
  );
}

function Item({ label, children }: { label: string; children: React.ReactNode }) {
  return (
    <div className="min-w-0">
      <dt className="text-xs font-semibold tracking-wide text-ink-soft uppercase">{label}</dt>
      <dd className="mt-0.5 break-words">{children}</dd>
    </div>
  );
}

function EnquiryItem({ enquiry: e, first }: { enquiry: Enquiry; first?: boolean }) {
  const what = [e.course, e.college, e.quota].filter(Boolean).join(" · ");
  return (
    <li className="rounded-xl border border-line bg-paper px-4 py-3 text-sm">
      <div className="flex flex-wrap items-center justify-between gap-2">
        <span className="font-semibold">
          {e.form_label ?? (e.form === "apply" ? "Apply form" : "Contact form")}
          {first && <span className="font-normal text-ink-soft"> · first enquiry</span>}
        </span>
        <span className="text-xs text-ink-soft">{formatDateTime(e.created_at)}</span>
      </div>
      {what && <p className="mt-1">{what}</p>}
      {e.message && <p className="mt-1 whitespace-pre-wrap text-ink-soft">{e.message}</p>}
      <p className="mt-1.5 flex flex-wrap items-center gap-1.5 text-xs text-ink-soft">
        <SourceTag source={e.source} />
        {e.landing_page && <span>Landed on {pageName(e.landing_page)}</span>}
        {e.page && <span>· sent from {pageName(e.page)}</span>}
      </p>
    </li>
  );
}
