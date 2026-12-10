import { ChevronLeft, ChevronRight, Download, Search, X } from "lucide-react";
import type { Metadata } from "next";
import Link from "next/link";

import { BulkAssign, BULK_FORM, TickAll } from "@/components/admin/bulk-assign";
import {
  AssigneeTag,
  ContactLinks,
  DbError,
  PageTitle,
  RepeatBadge,
  SourceTag,
  StatusBadge,
} from "@/components/admin/lead-bits";
import { selectClass } from "@/components/forms/form-kit";
import { Input } from "@/components/ui/input";
import {
  filtersToQuery as toQuery,
  formatDate,
  formatDateTime,
  leadForms,
  leadStatuses,
  one,
  pageName,
  type Params,
  readFilters,
} from "@/lib/lead-meta";
import { requireAdmin } from "@/lib/server/auth";
import { filterOptions, listLeads, PAGE_SIZE } from "@/lib/server/leads";
import { assignableUsers } from "@/lib/server/users";
import { cn } from "@/lib/utils";

export const metadata: Metadata = { title: "Leads" };

export default async function LeadsPage({ searchParams }: { searchParams: Promise<Params> }) {
  const viewer = await requireAdmin();
  const isAdmin = viewer.role === "admin";
  const sp = await searchParams;
  const filters = readFilters(sp);
  const page = Math.max(1, Number(one(sp.page)) || 1);
  const filtered = Object.values(filters).some(Boolean);

  let data;
  try {
    const [list, options, users] = await Promise.all([
      listLeads(filters, page, viewer),
      filterOptions(viewer),
      isAdmin ? assignableUsers() : Promise.resolve([]),
    ]);
    data = { ...list, options, users };
  } catch (error) {
    console.error("Leads query failed:", error);
    return (
      <>
        <PageTitle title="Leads" />
        <DbError />
      </>
    );
  }
  const { leads, total, options, users } = data;
  const pages = Math.max(1, Math.ceil(total / PAGE_SIZE));
  const first = total === 0 ? 0 : (page - 1) * PAGE_SIZE + 1;

  return (
    <>
      <PageTitle title={isAdmin ? "Leads" : "My leads"}>
        {isAdmin && (
          <a
            href={`/admin/leads/export/${toQuery(filters)}`}
            className="inline-flex h-10 items-center gap-2 rounded-full border border-ink/15 bg-white px-4 text-sm font-semibold hover:border-brand-500 hover:text-brand-600"
          >
            <Download className="size-4" aria-hidden />
            Export CSV{filtered ? " (filtered)" : ""}
          </a>
        )}
      </PageTitle>

      <form
        action="/admin/leads/"
        method="get"
        className="rounded-2xl border border-line bg-white p-4"
        aria-label="Filter leads"
      >
        <div className="grid gap-3 sm:grid-cols-2 lg:grid-cols-4 2xl:grid-cols-6">
          <div className="relative sm:col-span-2">
            <label htmlFor="q" className="sr-only">
              Search
            </label>
            <Search
              className="pointer-events-none absolute top-1/2 left-3.5 size-4 -translate-y-1/2 text-ink-soft"
              aria-hidden
            />
            <Input
              id="q"
              name="q"
              type="search"
              defaultValue={filters.q}
              placeholder="Search name, phone, email, city, college, notes…"
              className="h-11 pl-10"
            />
          </div>
          <FilterSelect
            name="status"
            label="Status"
            value={filters.status}
            options={leadStatuses.map((s) => ({ value: s.value, label: s.label }))}
          />
          <FilterSelect
            name="course"
            label="Course"
            value={filters.course}
            options={options.courses.map((c) => ({ value: c, label: c }))}
          />
          <FilterSelect
            name="quota"
            label="Seat type"
            value={filters.quota}
            options={options.quotas.map((q) => ({ value: q, label: q }))}
          />
          <FilterSelect
            name="form"
            label="Form"
            value={filters.form}
            options={leadForms.map((f) => ({ value: f.value, label: f.label }))}
          />
          <FilterSelect
            name="source"
            label="Source"
            value={filters.source}
            options={options.sources.map((v) => ({ value: v, label: v }))}
          />
          {isAdmin && (
            <FilterSelect
              name="assigned"
              label="Assigned to"
              value={filters.assigned}
              options={[
                { value: "none", label: "Unassigned" },
                ...users.map((u) => ({ value: String(u.id), label: u.name })),
              ]}
            />
          )}
          <FilterSelect
            name="repeat"
            label="Repeat enquiries"
            value={filters.repeat}
            options={[{ value: "yes", label: "Asked more than once" }]}
          />
          <FilterSelect
            name="followUp"
            label="Follow-up"
            value={filters.followUp}
            options={[{ value: "due", label: "Due today or overdue" }]}
          />
          <div className="grid grid-cols-2 gap-2">
            <DateField name="from" label="From" value={filters.from} />
            <DateField name="to" label="To" value={filters.to} />
          </div>
        </div>
        <div className="mt-3 flex flex-wrap items-center gap-2">
          <button
            type="submit"
            className="inline-flex h-10 items-center gap-2 rounded-full bg-brand-500 px-5 text-sm font-semibold text-white hover:bg-brand-600"
          >
            <Search className="size-4" aria-hidden /> Apply
          </button>
          {filtered && (
            <Link
              href="/admin/leads/"
              className="inline-flex h-10 items-center gap-1.5 rounded-full px-4 text-sm font-medium text-ink-soft hover:bg-ink/5 hover:text-ink"
            >
              <X className="size-4" aria-hidden /> Clear filters
            </Link>
          )}
          <p className="ml-auto text-sm text-ink-soft" aria-live="polite">
            {total === 0
              ? "No leads found"
              : `Showing ${first.toLocaleString("en-IN")}–${(first + leads.length - 1).toLocaleString("en-IN")} of ${total.toLocaleString("en-IN")}`}
          </p>
        </div>
      </form>

      {isAdmin && leads.length > 0 && (
        <div className="mt-4">
          <BulkAssign users={users.map((u) => ({ id: u.id, name: u.name }))} />
        </div>
      )}

      {leads.length === 0 ? (
        <div className="mt-4 rounded-2xl border border-dashed border-line bg-white p-10 text-center text-ink-soft">
          {filtered
            ? "No leads match these filters."
            : isAdmin
              ? "No leads yet. Every apply and contact form sent from the website will appear here."
              : "No leads are assigned to you yet. An admin assigns them from the Leads page."}
        </div>
      ) : (
        <div className="mt-4 overflow-x-auto rounded-2xl border border-line bg-white">
          <table className="w-full min-w-[1080px] text-left text-sm">
            <thead className="border-b border-line bg-paper text-xs tracking-wide text-ink-soft uppercase">
              <tr>
                {isAdmin && (
                  <th scope="col" className="w-10 py-3 pr-1 pl-4">
                    <TickAll />
                  </th>
                )}
                <th scope="col" className="px-4 py-3 font-semibold">
                  Lead
                </th>
                <th scope="col" className="px-4 py-3 font-semibold">
                  Form &amp; source
                </th>
                <th scope="col" className="px-4 py-3 font-semibold">
                  Interest
                </th>
                <th scope="col" className="px-4 py-3 font-semibold">
                  Status
                </th>
                <th scope="col" className="px-4 py-3 font-semibold">
                  Received
                </th>
              </tr>
            </thead>
            <tbody className="divide-y divide-line">
              {leads.map((lead) => (
                <tr key={lead.id} className="align-top hover:bg-brand-50/40">
                  {isAdmin && (
                    <td className="py-3.5 pr-1 pl-4">
                      <input
                        type="checkbox"
                        name="ids"
                        value={lead.id}
                        form={BULK_FORM}
                        aria-label={`Tick ${lead.name}`}
                        className="size-4 accent-brand-500"
                      />
                    </td>
                  )}
                  <td className="max-w-64 px-4 py-3">
                    <Link
                      href={`/admin/leads/${lead.id}/`}
                      className="font-semibold text-ink hover:text-brand-600 hover:underline"
                    >
                      {lead.name}
                    </Link>
                    <span className="mt-0.5 block whitespace-nowrap tabular-nums">
                      {lead.phone}
                    </span>
                    <span className="mb-1.5 block truncate text-xs text-ink-soft">
                      {lead.email}
                      {lead.city ? ` · ${lead.city}` : ""}
                    </span>
                    <ContactLinks name={lead.name} phone={lead.phone} email={lead.email} />
                  </td>
                  <td className="max-w-60 px-4 py-3">
                    <span className="block font-medium">
                      {lead.form_label ?? (lead.form === "apply" ? "Apply form" : "Contact form")}
                    </span>
                    {(lead.landing_page ?? lead.page) && (
                      <span className="block truncate text-xs text-ink-soft">
                        Landed on {pageName(lead.landing_page ?? lead.page)}
                      </span>
                    )}
                    <span className="mt-1 flex flex-wrap items-center gap-1 text-xs text-ink-soft">
                      Source: <SourceTag source={lead.source} />
                    </span>
                  </td>
                  <td className="max-w-72 px-4 py-3">
                    {lead.course ?? "—"}
                    {lead.college && (
                      <span className="block text-xs text-ink-soft">{lead.college}</span>
                    )}
                    {lead.quota && (
                      <span className="block text-xs text-ink-soft">{lead.quota}</span>
                    )}
                    {lead.also_asked.length > 0 && (
                      <span className="mt-1 block text-xs">
                        <span className="font-semibold text-saffron-700 dark:text-saffron-300">
                          Also asked about:
                        </span>{" "}
                        <span className="text-ink-soft">{lead.also_asked.join(", ")}</span>
                      </span>
                    )}
                  </td>
                  <td className="max-w-52 space-y-1.5 px-4 py-3">
                    <StatusBadge status={lead.status} />
                    <span className="block">
                      <AssigneeTag name={lead.assignee_name} />
                    </span>
                    {lead.follow_up && (
                      <span className="block text-xs whitespace-nowrap text-ink-soft">
                        Follow up {formatDate(lead.follow_up)}
                      </span>
                    )}
                  </td>
                  <td className="px-4 py-3 whitespace-nowrap text-ink-soft">
                    {formatDateTime(lead.created_at)}
                    {lead.repeat_count > 0 && (
                      <span className="mt-1.5 block space-y-1">
                        <RepeatBadge count={lead.repeat_count} />
                        <span className="block text-xs">
                          Last {formatDateTime(lead.last_enquiry_at)}
                        </span>
                      </span>
                    )}
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      )}

      {pages > 1 && (
        <nav aria-label="Pages" className="mt-4 flex items-center justify-center gap-2 text-sm">
          <PageLink
            href={`/admin/leads/${toQuery(filters, { page: String(page - 1) })}`}
            disabled={page <= 1}
          >
            <ChevronLeft className="size-4" aria-hidden /> Previous
          </PageLink>
          <span className="px-3 text-ink-soft">
            Page {page} of {pages}
          </span>
          <PageLink
            href={`/admin/leads/${toQuery(filters, { page: String(page + 1) })}`}
            disabled={page >= pages}
          >
            Next <ChevronRight className="size-4" aria-hidden />
          </PageLink>
        </nav>
      )}
    </>
  );
}

function FilterSelect({
  name,
  label,
  value,
  options,
}: {
  name: string;
  label: string;
  value?: string;
  options: { value: string; label: string }[];
}) {
  return (
    <div>
      <label htmlFor={`f-${name}`} className="sr-only">
        {label}
      </label>
      <select
        id={`f-${name}`}
        name={name}
        defaultValue={value ?? ""}
        className={cn(selectClass, "h-11")}
      >
        <option value="">{label}: all</option>
        {options.map((o) => (
          <option key={o.value} value={o.value}>
            {o.label}
          </option>
        ))}
      </select>
    </div>
  );
}

function DateField({ name, label, value }: { name: string; label: string; value?: string }) {
  return (
    <label className="relative block">
      <span className="absolute top-1 left-3 text-[0.65rem] font-semibold tracking-wide text-ink-soft uppercase">
        {label}
      </span>
      <input
        type="date"
        name={name}
        defaultValue={value}
        className="h-11 w-full rounded-xl border border-input bg-white px-3 pt-3.5 text-sm text-ink shadow-xs outline-none focus-visible:border-brand-500 focus-visible:ring-4 focus-visible:ring-brand-500/15"
      />
    </label>
  );
}

function PageLink({
  href,
  disabled,
  children,
}: {
  href: string;
  disabled: boolean;
  children: React.ReactNode;
}) {
  const cls =
    "inline-flex h-9 items-center gap-1 rounded-full border border-ink/15 bg-white px-3.5 font-medium";
  return disabled ? (
    <span className={cn(cls, "opacity-40")} aria-disabled="true">
      {children}
    </span>
  ) : (
    <Link href={href} className={cn(cls, "hover:border-brand-500 hover:text-brand-600")}>
      {children}
    </Link>
  );
}
