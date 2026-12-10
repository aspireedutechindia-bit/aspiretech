import {
  ArrowRight,
  BellRing,
  CalendarDays,
  Inbox,
  Repeat2,
  Sparkles,
  TrendingUp,
  UserRoundX,
  Users,
} from "lucide-react";
import type { Metadata } from "next";
import Link from "next/link";

import {
  AssigneeTag,
  ContactLinks,
  DbError,
  PageTitle,
  RepeatBadge,
  StatusBadge,
} from "@/components/admin/lead-bits";
import { formatDate, formatDateTime, type Lead, pageName, statusLabel } from "@/lib/lead-meta";
import { requireAdmin } from "@/lib/server/auth";
import { dashboardStats } from "@/lib/server/leads";

export const metadata: Metadata = { title: "Dashboard" };

export default async function DashboardPage() {
  const viewer = await requireAdmin();
  const isAdmin = viewer.role === "admin";
  let stats;
  try {
    stats = await dashboardStats(viewer);
  } catch (error) {
    console.error("Dashboard query failed:", error);
    return (
      <>
        <PageTitle title="Dashboard" />
        <DbError />
      </>
    );
  }
  const { totals } = stats;

  const tiles = [
    { label: "Total leads", value: totals.total, icon: Users, href: "/admin/leads/" },
    { label: "Today", value: totals.today, icon: Sparkles, href: `/admin/leads/?from=${today()}` },
    {
      label: "Last 7 days",
      value: totals.week,
      icon: TrendingUp,
      href: `/admin/leads/?from=${daysAgo(6)}`,
    },
    {
      label: "Last 30 days",
      value: totals.month,
      icon: CalendarDays,
      href: `/admin/leads/?from=${daysAgo(29)}`,
    },
    {
      label: "New — not contacted",
      value: totals.fresh,
      icon: Inbox,
      href: "/admin/leads/?status=new",
      accent: true,
    },
    {
      label: "Follow-ups due",
      value: totals.due,
      icon: BellRing,
      href: "/admin/leads/?followUp=due",
      accent: true,
    },
    ...(isAdmin
      ? [
          {
            label: "Unassigned",
            value: totals.unassigned,
            icon: UserRoundX,
            href: "/admin/leads/?assigned=none",
            accent: true,
          },
        ]
      : []),
    {
      label: "Asked more than once",
      value: totals.repeats,
      icon: Repeat2,
      href: "/admin/leads/?repeat=yes",
    },
  ];

  return (
    <>
      <PageTitle title={isAdmin ? "Dashboard" : `Hello, ${viewer.name.split(" ")[0]}`}>
        <Link
          href="/admin/leads/"
          className="inline-flex items-center gap-1.5 text-sm font-semibold text-brand-600 hover:underline"
        >
          {isAdmin ? "All leads" : "My leads"} <ArrowRight className="size-4" aria-hidden />
        </Link>
      </PageTitle>

      <ul className="grid grid-cols-2 gap-3 sm:gap-4 md:grid-cols-4">
        {tiles.map(({ label, value, icon: Icon, href, accent }) => (
          <li key={label}>
            <Link
              href={href}
              className="group flex h-full flex-col rounded-2xl border border-line bg-white p-4 transition-shadow hover:shadow-lift sm:p-5"
            >
              <span className="flex items-center gap-2 text-sm text-ink-soft">
                <Icon
                  className={accent && value > 0 ? "size-4 text-saffron-600" : "size-4"}
                  aria-hidden
                />
                {label}
              </span>
              <span className="mt-2 font-display text-3xl font-semibold tabular-nums sm:text-4xl">
                {value.toLocaleString("en-IN")}
              </span>
            </Link>
          </li>
        ))}
      </ul>
      {totals.total > 0 && (
        <p className="mt-3 text-sm text-ink-soft">
          {totals.management.toLocaleString("en-IN")} of {totals.total.toLocaleString("en-IN")}{" "}
          applications asked about a management quota seat.
        </p>
      )}

      {totals.total === 0 ? (
        <div className="mt-8 rounded-2xl border border-dashed border-line bg-white p-10 text-center text-ink-soft">
          {isAdmin
            ? "No leads yet. Every apply and contact form sent from the website will appear here."
            : "No leads are assigned to you yet. An admin assigns them from the Leads page."}
        </div>
      ) : (
        <>
          <div className="mt-8 grid gap-4 lg:grid-cols-2">
            <LeadList
              title="Follow-ups due (next 7 days)"
              empty="No follow-ups scheduled. Set a follow-up date on a lead to see it here."
              leads={stats.dueSoon}
              followUp
            />
            <LeadList title="Latest leads" empty="No leads yet." leads={stats.recent} />
          </div>

          <div className="mt-4 grid gap-4 md:grid-cols-2 xl:grid-cols-3">
            <Breakdown
              title="By status"
              rows={stats.byStatus.map((r) => ({
                ...r,
                label: statusLabel(r.label),
                href: `/admin/leads/?status=${r.label}`,
              }))}
            />
            <Breakdown
              title="By source"
              rows={stats.bySource.map((r) => ({
                ...r,
                href: `/admin/leads/?source=${encodeURIComponent(r.label)}`,
              }))}
            />
            {isAdmin && (
              <Breakdown
                title="By counsellor"
                rows={stats.byAssignee.map((r) => ({
                  ...r,
                  href: `/admin/leads/?assigned=${r.key}`,
                }))}
              />
            )}
            <Breakdown
              title="By course"
              rows={stats.byCourse.map((r) => ({
                ...r,
                href:
                  r.label === "Not given"
                    ? undefined
                    : `/admin/leads/?course=${encodeURIComponent(r.label)}`,
              }))}
            />
            <Breakdown title="By form" rows={stats.byForm} />
            <Breakdown
              title="By landing page"
              rows={stats.byLanding.map((r) => ({ ...r, label: pageName(r.label) ?? r.label }))}
            />
          </div>
        </>
      )}
    </>
  );
}

const ymd = (d: Date) => new Intl.DateTimeFormat("en-CA", { timeZone: "Asia/Kolkata" }).format(d);
const today = () => ymd(new Date());
const daysAgo = (n: number) => ymd(new Date(Date.now() - n * 86_400_000));

function LeadList({
  title,
  empty,
  leads,
  followUp,
}: {
  title: string;
  empty: string;
  leads: Lead[];
  followUp?: boolean;
}) {
  return (
    <section className="min-w-0 rounded-2xl border border-line bg-white">
      <h2 className="border-b border-line px-5 py-3.5 font-sans text-base font-semibold">
        {title}
      </h2>
      {leads.length === 0 ? (
        <p className="px-5 py-6 text-sm text-ink-soft">{empty}</p>
      ) : (
        <ul className="divide-y divide-line">
          {leads.map((lead) => (
            <li key={lead.id} className="flex items-center gap-3 px-5 py-3">
              <Link
                href={`/admin/leads/${lead.id}/`}
                className="min-w-0 flex-1 hover:text-brand-600"
              >
                <span className="block truncate font-semibold">{lead.name}</span>
                <span className="block truncate text-sm text-ink-soft">
                  {followUp && lead.follow_up
                    ? `Follow up ${formatDate(lead.follow_up)} · `
                    : `${formatDateTime(lead.last_enquiry_at)} · `}
                  {lead.course ?? "—"}
                </span>
                <span className="mt-1 flex flex-wrap items-center gap-2">
                  <AssigneeTag name={lead.assignee_name} />
                  <RepeatBadge count={lead.repeat_count} />
                </span>
              </Link>
              <StatusBadge status={lead.status} />
              <div className="hidden sm:block">
                <ContactLinks name={lead.name} phone={lead.phone} email={lead.email} />
              </div>
            </li>
          ))}
        </ul>
      )}
    </section>
  );
}

/** Ranked counts as thin single-hue bars (one series, so no legend; the count is printed). */
function Breakdown({
  title,
  rows,
}: {
  title: string;
  rows: { label: string; n: number; href?: string }[];
}) {
  const max = Math.max(1, ...rows.map((r) => r.n));
  return (
    <section className="min-w-0 rounded-2xl border border-line bg-white p-5">
      <h2 className="font-sans text-base font-semibold">{title}</h2>
      <ul className="mt-4 space-y-3">
        {rows.map((r) => {
          const inner = (
            <>
              <span className="flex items-baseline justify-between gap-3 text-sm">
                <span className="truncate">{r.label}</span>
                <span className="font-semibold tabular-nums">{r.n.toLocaleString("en-IN")}</span>
              </span>
              <span className="mt-1.5 block h-1.5 rounded-r-sm bg-ink/5">
                <span
                  className="block h-full rounded-r-sm bg-brand-500"
                  style={{ width: `${Math.max(2, (r.n / max) * 100)}%` }}
                />
              </span>
            </>
          );
          return (
            <li key={r.label} title={`${r.label}: ${r.n}`}>
              {r.href ? (
                <Link href={r.href} className="block rounded-md hover:text-brand-600">
                  {inner}
                </Link>
              ) : (
                inner
              )}
            </li>
          );
        })}
      </ul>
    </section>
  );
}
