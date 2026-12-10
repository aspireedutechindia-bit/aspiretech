import { formatDate, formatDateTime, readFilters, statusLabel } from "@/lib/lead-meta";
import { currentAdmin } from "@/lib/server/auth";
import { exportLeads } from "@/lib/server/leads";

/** CSV download of the leads matching the list's filters. Opens directly in Excel. */
export async function GET(request: Request) {
  const viewer = await currentAdmin();
  if (!viewer) return new Response("Not signed in", { status: 401 });
  // The whole list leaves the admin in a download: admins only.
  if (viewer.role !== "admin") return new Response("Admins only", { status: 403 });

  const url = new URL(request.url);
  const filters = readFilters(Object.fromEntries(url.searchParams));
  const leads = await exportLeads(filters, viewer);

  const header = [
    "ID",
    "Received",
    "Form",
    "Name",
    "Phone",
    "Email",
    "City",
    "Course",
    "College",
    "Seat type",
    "Entrance exam",
    "Location",
    "Message",
    "Page",
    "Status",
    "Assigned to",
    "Follow-up",
    "Notes",
    "Form name",
    "Source",
    "Landing page",
    "Referrer",
    "UTM source",
    "UTM medium",
    "UTM campaign",
    "Times asked",
    "Last enquiry",
    "Also asked about",
  ];
  const rows = leads.map((l) => [
    l.id,
    formatDateTime(l.created_at),
    l.form,
    l.name,
    l.phone,
    l.email,
    l.city,
    l.course,
    l.college,
    l.quota,
    l.exam,
    l.location,
    l.message,
    l.page,
    statusLabel(l.status),
    l.assignee_name ?? "",
    l.follow_up ? formatDate(l.follow_up) : "",
    l.notes,
    l.form_label,
    l.source,
    l.landing_page,
    l.referrer,
    l.utm_source,
    l.utm_medium,
    l.utm_campaign,
    l.repeat_count + 1,
    formatDateTime(l.last_enquiry_at),
    l.also_asked.join("; "),
  ]);

  // BOM so Excel reads UTF-8 (₹, names in Indian scripts); CRLF line ends.
  const csv = "﻿" + [header, ...rows].map((r) => r.map(cell).join(",")).join("\r\n");
  const day = new Intl.DateTimeFormat("en-CA", { timeZone: "Asia/Kolkata" }).format(new Date());

  return new Response(csv, {
    headers: {
      "Content-Type": "text/csv; charset=utf-8",
      "Content-Disposition": `attachment; filename="aspire-leads-${day}.csv"`,
      "Cache-Control": "no-store",
    },
  });
}

/** Quotes a value; values starting with = + - @ are prefixed so Excel won't run them as formulas. */
function cell(value: unknown) {
  let s = value == null ? "" : String(value);
  if (/^[=+\-@\t\r]/.test(s)) s = `'${s}`;
  return `"${s.replace(/"/g, '""')}"`;
}
