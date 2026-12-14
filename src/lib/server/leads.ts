import "server-only";

import { createHash } from "node:crypto";

import {
  type Enquiry,
  isLeadStatus,
  type Lead,
  type LeadFilters,
  leadForms,
  type LeadStatus,
  openStatuses,
  phoneKey,
  TIME_ZONE,
  type Viewer,
} from "@/lib/lead-meta";
import { getDb } from "@/lib/server/db";
import type { LeadInput } from "@/lib/server/lead-input";
import { classifySource, referrerHost } from "@/lib/server/traffic";

/** One-way hash of the visitor's IP: enough to rate-limit, never stored in readable form. */
export function hashIp(ip: string) {
  const salt = process.env.SESSION_SECRET ?? "aspire-edutech";
  return createHash("sha256").update(`${salt}:${ip}`).digest("hex").slice(0, 32);
}

/** Dates come back as text so both database drivers agree. */
const utc = (col: string, as: string) =>
  `to_char(${col} AT TIME ZONE 'UTC', 'YYYY-MM-DD"T"HH24:MI:SS"Z"') AS ${as}`;

/** What the apply form sends when no college was picked: not worth listing. */
const HELP_ME_CHOOSE = "Not sure yet — help me choose";

/** Lead columns for the admin, with the assignee and what repeat enquiries asked about. */
const columns = `l.id, ${utc("l.created_at", "created_at")}, ${utc("l.updated_at", "updated_at")},
  l.form, l.name, l.phone, l.email, l.city, l.course, l.college, l.quota, l.exam, l.location,
  l.message, l.page, l.status, l.notes, to_char(l.follow_up, 'YYYY-MM-DD') AS follow_up,
  l.form_label, l.landing_page, l.source, l.referrer, l.utm_source, l.utm_medium, l.utm_campaign,
  l.assigned_to, u.name AS assignee_name, u.email AS assignee_email, l.repeat_count,
  ${utc("coalesce(l.last_enquiry_at, l.created_at)", "last_enquiry_at")},
  ARRAY(
    SELECT DISTINCT concat_ws(' – ', e.course, nullif(e.college, '${HELP_ME_CHOOSE}'))
    FROM lead_enquiries e
    WHERE e.lead_id = l.id
      AND (e.course IS DISTINCT FROM l.course OR e.college IS DISTINCT FROM l.college)
      AND coalesce(e.course, e.college) IS NOT NULL
    ORDER BY 1
  ) AS also_asked`;

const from = `leads l LEFT JOIN admin_users u ON u.id = l.assigned_to`;

/** Newest activity first: a repeat enquiry brings the lead back to the top. */
const recentFirst = `coalesce(l.last_enquiry_at, l.created_at) DESC, l.id DESC`;

const blankToNull = (v: string | undefined) => (v && v.length > 0 ? v : null);

/** Counsellors only ever see leads assigned to them. */
const ownOnly = (viewer: Viewer) => (viewer.role === "counsellor" ? viewer.id : null);

/**
 * Saves a form submission. One lead per phone number: when the number is already known, the
 * submission is kept in that lead's history instead, blank details on the lead are filled in
 * (course details only from an enquiry about the same course),
 * and the lead goes back to the top of the list. A lead closed as "Not interested" is reopened.
 */
export async function insertLead(input: LeadInput, ipHash: string) {
  const query = await getDb();
  const host = referrerHost(input.referrer);
  const values = [
    phoneKey(input.phone), // $1
    input.form, // $2
    input.name, // $3
    input.phone, // $4
    (input.email ?? "").toLowerCase(), // $5
    blankToNull(input.city), // $6
    blankToNull(input.course), // $7
    blankToNull(input.college), // $8
    blankToNull(input.quota), // $9
    blankToNull(input.exam), // $10
    blankToNull(input.location), // $11
    blankToNull(input.message), // $12
    blankToNull(input.page), // $13
    ipHash, // $14
    blankToNull(input.formLabel), // $15
    blankToNull(input.landingPage), // $16
    classifySource(input, host), // $17
    host, // $18
    blankToNull(input.utmSource), // $19
    blankToNull(input.utmMedium), // $20
    blankToNull(input.utmCampaign), // $21
  ];
  const [row] = await query<{ id: number; merged: boolean }>(
    `WITH existing AS (
       SELECT id FROM leads WHERE phone_key = $1::text ORDER BY created_at LIMIT 1 FOR UPDATE
     ),
     enquiry AS (
       INSERT INTO lead_enquiries (lead_id, form, name, email, city, course, college, quota, exam,
         location, message, page, ip_hash, form_label, landing_page, source, referrer,
         utm_source, utm_medium, utm_campaign)
       SELECT id, $2::text, $3::text, $5::text, $6::text, $7::text, $8::text, $9::text,
         $10::text, $11::text, $12::text, $13::text, $14::text, $15::text, $16::text, $17::text,
         $18::text, $19::text, $20::text, $21::text
       FROM existing
       RETURNING lead_id
     ),
     updated AS (
       UPDATE leads SET
         repeat_count = repeat_count + 1,
         last_enquiry_at = now(),
         updated_at = now(),
         status = CASE WHEN status = 'not_interested' THEN 'new' ELSE status END,
         city = coalesce(city, $6::text),
         location = coalesce(location, $11::text),
         -- Course details are only filled in when they belong to the same course, so a
         -- college asked about for BBA never ends up next to an earlier MBA enquiry.
         course = coalesce(course, $7::text),
         college = CASE WHEN course IS NULL OR course = $7::text
           THEN coalesce(college, $8::text) ELSE college END,
         quota = CASE WHEN course IS NULL OR course = $7::text
           THEN coalesce(quota, $9::text) ELSE quota END,
         exam = CASE WHEN course IS NULL OR course = $7::text
           THEN coalesce(exam, $10::text) ELSE exam END
       WHERE id IN (SELECT lead_id FROM enquiry)
       RETURNING id
     ),
     inserted AS (
       INSERT INTO leads (phone_key, form, name, phone, email, city, course, college, quota, exam,
         location, message, page, ip_hash, form_label, landing_page, source, referrer,
         utm_source, utm_medium, utm_campaign, last_enquiry_at)
       SELECT $1::text, $2::text, $3::text, $4::text, $5::text, $6::text, $7::text, $8::text,
         $9::text, $10::text, $11::text, $12::text, $13::text, $14::text, $15::text, $16::text,
         $17::text, $18::text, $19::text, $20::text, $21::text, now()
       WHERE NOT EXISTS (SELECT 1 FROM existing)
       RETURNING id
     )
     SELECT id, true AS merged FROM updated
     UNION ALL
     SELECT id, false AS merged FROM inserted`,
    values,
  );
  return row;
}

/** Forms sent from this (hashed) IP in the last `minutes` — for the spam limit. */
export async function recentLeadsFrom(ipHash: string, minutes: number) {
  const query = await getDb();
  const [row] = await query<{ n: number }>(
    `SELECT (
       (SELECT count(*) FROM leads
        WHERE ip_hash = $1 AND created_at > now() - make_interval(mins => $2)) +
       (SELECT count(*) FROM lead_enquiries
        WHERE ip_hash = $1 AND created_at > now() - make_interval(mins => $2))
     )::int AS n`,
    [ipHash, minutes],
  );
  return row.n;
}

/** Builds the WHERE clause for the list, the export and the counts. */
function whereClause(filters: LeadFilters, viewer: Viewer) {
  const clauses: string[] = [];
  const params: unknown[] = [];
  const add = (sql: (n: string) => string, value: unknown) => {
    params.push(value);
    clauses.push(sql(`$${params.length}`));
  };

  const own = ownOnly(viewer);
  if (own !== null) add((p) => `l.assigned_to = ${p}`, own);

  const q = filters.q?.trim();
  if (q) {
    const like = `%${q.replace(/[\\%_]/g, (c) => `\\${c}`)}%`;
    const digits = q.replace(/\D/g, "");
    params.push(like);
    const p = `$${params.length}`;
    const fields = [
      "name",
      "email",
      "city",
      "course",
      "college",
      "location",
      "message",
      "notes",
      "page",
      "landing_page",
      "form_label",
      "source",
      "utm_campaign",
    ];
    const parts = [...fields.map((f) => `l.${f} ILIKE ${p}`), `l.phone ILIKE ${p}`];
    // Repeat enquiries count too: someone who first asked about MBA and later about BBA.
    parts.push(
      `EXISTS (SELECT 1 FROM lead_enquiries e WHERE e.lead_id = l.id
        AND (e.course ILIKE ${p} OR e.college ILIKE ${p} OR e.message ILIKE ${p}))`,
    );
    if (digits.length >= 4) {
      params.push(`%${digits}%`);
      parts.push(`regexp_replace(l.phone, '\\D', '', 'g') LIKE $${params.length}`);
    }
    if (/^\d{1,9}$/.test(q)) {
      params.push(Number(q));
      parts.push(`l.id = $${params.length}`);
    }
    clauses.push(`(${parts.join(" OR ")})`);
  }
  if (filters.status && isLeadStatus(filters.status)) add((p) => `l.status = ${p}`, filters.status);
  if (filters.course) add((p) => `l.course = ${p}`, filters.course);
  if (filters.quota) add((p) => `l.quota = ${p}`, filters.quota);
  if (leadForms.some((f) => f.value === filters.form)) add((p) => `l.form = ${p}`, filters.form);
  if (filters.source) add((p) => `coalesce(l.source, 'Not recorded') = ${p}`, filters.source);
  if (filters.assigned === "none") clauses.push(`l.assigned_to IS NULL`);
  else if (filters.assigned && /^\d{1,9}$/.test(filters.assigned))
    add((p) => `l.assigned_to = ${p}`, Number(filters.assigned));
  if (filters.repeat === "yes") clauses.push(`l.repeat_count > 0`);

  const isDate = (v?: string) => Boolean(v && /^\d{4}-\d{2}-\d{2}$/.test(v));
  if (isDate(filters.from)) {
    add((p) => `l.created_at >= (${p}::date)::timestamp AT TIME ZONE '${TIME_ZONE}'`, filters.from);
  }
  if (isDate(filters.to)) {
    add(
      (p) => `l.created_at < (${p}::date + 1)::timestamp AT TIME ZONE '${TIME_ZONE}'`,
      filters.to,
    );
  }
  if (filters.followUp === "due") {
    clauses.push(
      `l.follow_up <= (now() AT TIME ZONE '${TIME_ZONE}')::date AND l.status IN (${openStatuses
        .map((s) => `'${s}'`)
        .join(", ")})`,
    );
  }

  return { where: clauses.length ? `WHERE ${clauses.join(" AND ")}` : "", params };
}

export const PAGE_SIZE = 50;

export async function listLeads(filters: LeadFilters, page: number, viewer: Viewer) {
  const query = await getDb();
  const { where, params } = whereClause(filters, viewer);
  const offset = (Math.max(1, page) - 1) * PAGE_SIZE;
  const order = filters.followUp === "due" ? `l.follow_up ASC, ${recentFirst}` : recentFirst;
  const [rows, [count]] = await Promise.all([
    query<Lead>(
      `SELECT ${columns} FROM ${from} ${where} ORDER BY ${order}
       LIMIT ${PAGE_SIZE} OFFSET ${offset}`,
      params,
    ),
    query<{ n: number }>(`SELECT count(*)::int AS n FROM leads l ${where}`, params),
  ]);
  return { leads: rows, total: count.n };
}

/** Every matching lead, newest first (capped) — for the CSV export. */
export async function exportLeads(filters: LeadFilters, viewer: Viewer) {
  const query = await getDb();
  const { where, params } = whereClause(filters, viewer);
  return query<Lead>(
    `SELECT ${columns} FROM ${from} ${where} ORDER BY ${recentFirst} LIMIT 50000`,
    params,
  );
}

/** One lead, or null if it doesn't exist or this viewer may not see it. */
export async function getLead(id: number, viewer: Viewer) {
  const query = await getDb();
  const own = ownOnly(viewer);
  const [row] = await query<Lead>(
    `SELECT ${columns} FROM ${from} WHERE l.id = $1 ${own !== null ? "AND l.assigned_to = $2" : ""}`,
    own !== null ? [id, own] : [id],
  );
  return row ?? null;
}

/** Repeat enquiries for a lead, newest first. */
export async function getEnquiries(leadId: number) {
  const query = await getDb();
  return query<Enquiry>(
    `SELECT id, ${utc("created_at", "created_at")}, form, form_label, course, college, quota, exam,
       city, location, message, page, landing_page, source, name, email
     FROM lead_enquiries WHERE lead_id = $1 ORDER BY created_at DESC`,
    [leadId],
  );
}

/** Saves status, notes and follow-up. Returns false if the lead isn't visible to the viewer. */
export async function updateLead(
  id: number,
  changes: { status: LeadStatus; notes: string; followUp: string | null },
  viewer: Viewer,
) {
  const query = await getDb();
  const own = ownOnly(viewer);
  const rows = await query(
    `UPDATE leads l SET status = $2, notes = $3, follow_up = $4::date, updated_at = now()
     WHERE l.id = $1 ${own !== null ? "AND l.assigned_to = $5" : ""}
     RETURNING l.id`,
    own !== null
      ? [id, changes.status, changes.notes, changes.followUp, own]
      : [id, changes.status, changes.notes, changes.followUp],
  );
  return rows.length > 0;
}

/** Hands leads to a team member (or takes them back with null). Admins only — checked by the caller. */
export async function assignLeads(ids: number[], userId: number | null) {
  if (ids.length === 0) return 0;
  const query = await getDb();
  const rows = await query(
    `UPDATE leads SET assigned_to = $2::int, updated_at = now()
     WHERE id = ANY($1::int[]) AND assigned_to IS DISTINCT FROM $2::int
     RETURNING id`,
    [ids, userId],
  );
  return rows.length;
}

export async function deleteLead(id: number) {
  const query = await getDb();
  await query(`DELETE FROM leads WHERE id = $1`, [id]);
}

/** Distinct values for the filter drop-downs (from the leads this viewer can see). */
export async function filterOptions(viewer: Viewer) {
  const query = await getDb();
  const own = ownOnly(viewer);
  const scope = own !== null ? `AND assigned_to = $1` : "";
  const params = own !== null ? [own] : [];
  const [courses, quotas, sources] = await Promise.all([
    query<{ v: string }>(
      `SELECT DISTINCT course AS v FROM leads WHERE course IS NOT NULL ${scope} ORDER BY 1`,
      params,
    ),
    query<{ v: string }>(
      `SELECT DISTINCT quota AS v FROM leads WHERE quota IS NOT NULL ${scope} ORDER BY 1`,
      params,
    ),
    query<{ v: string }>(
      `SELECT DISTINCT coalesce(source, 'Not recorded') AS v FROM leads WHERE true ${scope}
       ORDER BY 1`,
      params,
    ),
  ]);
  return {
    courses: courses.map((r) => r.v),
    quotas: quotas.map((r) => r.v),
    sources: sources.map((r) => r.v),
  };
}

type Count = { label: string; n: number; key?: string };

export async function dashboardStats(viewer: Viewer) {
  const query = await getDb();
  const today = `(now() AT TIME ZONE '${TIME_ZONE}')::date`;
  const createdDay = `(l.created_at AT TIME ZONE '${TIME_ZONE}')::date`;
  const open = openStatuses.map((s) => `'${s}'`).join(", ");
  const own = ownOnly(viewer);
  const where = own !== null ? `WHERE l.assigned_to = $1` : "";
  const and = own !== null ? `AND l.assigned_to = $1` : "";
  const params = own !== null ? [own] : [];
  const groupBy = (expr: string, limit = 8) =>
    query<Count>(
      `SELECT ${expr} AS label, count(*)::int AS n FROM leads l ${where}
       GROUP BY 1 ORDER BY 2 DESC, 1 LIMIT ${limit}`,
      params,
    );

  const [[totals], byStatus, bySource, byCourse, byForm, byLanding, byAssignee, recent, dueSoon] =
    await Promise.all([
      query<{
        total: number;
        today: number;
        week: number;
        month: number;
        fresh: number;
        due: number;
        management: number;
        unassigned: number;
        repeats: number;
      }>(
        `SELECT count(*)::int AS total,
          count(*) FILTER (WHERE ${createdDay} = ${today})::int AS today,
          count(*) FILTER (WHERE ${createdDay} > ${today} - 7)::int AS week,
          count(*) FILTER (WHERE ${createdDay} > ${today} - 30)::int AS month,
          count(*) FILTER (WHERE l.status = 'new')::int AS fresh,
          count(*) FILTER (WHERE l.follow_up <= ${today} AND l.status IN (${open}))::int AS due,
          count(*) FILTER (WHERE l.quota ILIKE 'Management%')::int AS management,
          count(*) FILTER (WHERE l.assigned_to IS NULL)::int AS unassigned,
          count(*) FILTER (WHERE l.repeat_count > 0)::int AS repeats
         FROM leads l ${where}`,
        params,
      ),
      groupBy(`l.status`, 20),
      groupBy(`coalesce(l.source, 'Not recorded')`, 12),
      groupBy(`coalesce(l.course, 'Not given')`),
      groupBy(
        `coalesce(l.form_label, CASE l.form WHEN 'apply' THEN 'Apply form' WHEN 'alerts' THEN 'WhatsApp alerts' ELSE 'Contact form' END)`,
      ),
      groupBy(`coalesce(l.landing_page, l.page, 'Unknown')`),
      own !== null
        ? Promise.resolve([] as Count[])
        : query<Count>(
            `SELECT coalesce(u.name, 'Unassigned') AS label, count(*)::int AS n,
               coalesce(l.assigned_to::text, 'none') AS key
             FROM ${from} GROUP BY 1, 3 ORDER BY 2 DESC, 1 LIMIT 12`,
          ),
      query<Lead>(
        `SELECT ${columns} FROM ${from} ${where} ORDER BY ${recentFirst} LIMIT 8`,
        params,
      ),
      query<Lead>(
        `SELECT ${columns} FROM ${from} WHERE l.follow_up IS NOT NULL AND l.status IN (${open})
         AND l.follow_up <= ${today} + 7 ${and} ORDER BY l.follow_up ASC, ${recentFirst} LIMIT 8`,
        params,
      ),
    ]);

  return { totals, byStatus, bySource, byCourse, byForm, byLanding, byAssignee, recent, dueSoon };
}

/** Small counts for the sidebar badges. */
export async function navCounts(viewer: Viewer) {
  const query = await getDb();
  const own = ownOnly(viewer);
  const open = openStatuses.map((s) => `'${s}'`).join(", ");
  const [row] = await query<{ fresh: number; due: number; unassigned: number }>(
    `SELECT count(*) FILTER (WHERE status = 'new')::int AS fresh,
       count(*) FILTER (WHERE follow_up <= (now() AT TIME ZONE '${TIME_ZONE}')::date
         AND status IN (${open}))::int AS due,
       count(*) FILTER (WHERE assigned_to IS NULL)::int AS unassigned
     FROM leads ${own !== null ? "WHERE assigned_to = $1" : ""}`,
    own !== null ? [own] : [],
  );
  return row;
}
