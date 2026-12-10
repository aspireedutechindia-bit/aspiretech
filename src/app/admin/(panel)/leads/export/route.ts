import { formatDate, formatDateTime, readFilters, statusLabel } from "@/lib/lead-meta";
import { currentAdmin } from "@/lib/server/auth";
import { exportLeads } from "@/lib/server/leads";

/** CSV download of the leads matching the list's filters. Opens directly in Excel. */
export async function GET(request: Request) {
  if (!(await currentAdmin())) return new Response("Not signed in", { status: 401 });

  const url = new URL(request.url);
  const filters = readFilters(Object.fromEntries(url.searchParams));
  const leads = await exportLeads(filters);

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
    "Follow-up",
    "Notes",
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
    l.follow_up ? formatDate(l.follow_up) : "",
    l.notes,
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
