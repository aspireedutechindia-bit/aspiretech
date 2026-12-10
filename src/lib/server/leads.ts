import "server-only";

import { createHash } from "node:crypto";

import {
  isLeadStatus,
  type Lead,
  type LeadFilters,
  type LeadStatus,
  openStatuses,
  TIME_ZONE,
} from "@/lib/lead-meta";
import { getDb } from "@/lib/server/db";
import type { LeadInput } from "@/lib/server/lead-input";

/** One-way hash of the visitor's IP: enough to rate-limit, never stored in readable form. */
export function hashIp(ip: string) {
  const salt = process.env.SESSION_SECRET ?? "aspire-edutech";
  return createHash("sha256").update(`${salt}:${ip}`).digest("hex").slice(0, 32);
}

/** Columns read back for the admin. Dates come back as text so both drivers agree. */
const utc = (col: string) =>
  `to_char(${col} AT TIME ZONE 'UTC', 'YYYY-MM-DD"T"HH24:MI:SS"Z"') AS ${col}`;
const columns = `id, ${utc("created_at")}, ${utc("updated_at")}, form, name, phone, email, city,
  course, college, quota, exam, location, message, page, status, notes,
  to_char(follow_up, 'YYYY-MM-DD') AS follow_up`;

const blankToNull = (v: string | undefined) => (v && v.length > 0 ? v : null);

export async function insertLead(input: LeadInput, ipHash: string) {
  const query = await getDb();
  const [row] = await query<{ id: number }>(
    `INSERT INTO leads (form, name, phone, email, city, course, college, quota, exam, location,
       message, page, ip_hash)
     VALUES ($1, $2, $3, $4, $5, $6, $7, $8, $9, $10, $11, $12, $13)
     RETURNING id`,
    [
      input.form,
      input.name,
      input.phone,
      input.email.toLowerCase(),
      blankToNull(input.city),
      blankToNull(input.course),
      blankToNull(input.college),
      blankToNull(input.quota),
      blankToNull(input.exam),
      blankToNull(input.location),
      blankToNull(input.message),
      blankToNull(input.page),
      ipHash,
    ],
  );
  return row.id;
}

/** Leads sent from this (hashed) IP in the last `minutes` — for the spam limit. */
export async function recentLeadsFrom(ipHash: string, minutes: number) {
  const query = await getDb();
  const [row] = await query<{ n: number }>(
    `SELECT count(*)::int AS n FROM leads
     WHERE ip_hash = $1 AND created_at > now() - make_interval(mins => $2)`,
    [ipHash, minutes],
  );
  return row.n;
}

/** Builds the WHERE clause for the list, the export and the counts. */
function whereClause(filters: LeadFilters) {
  const clauses: string[] = [];
  const params: unknown[] = [];
  const add = (sql: (n: string) => string, value: unknown) => {
    params.push(value);
    clauses.push(sql(`$${params.length}`));
  };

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
    ];
    const parts = [...fields.map((f) => `${f} ILIKE ${p}`), `phone ILIKE ${p}`];
    if (digits.length >= 4) {
      params.push(`%${digits}%`);
      parts.push(`regexp_replace(phone, '\\D', '', 'g') LIKE $${params.length}`);
    }
    if (/^\d+$/.test(q)) {
      params.push(Number(q));
      parts.push(`id = $${params.length}`);
    }
    clauses.push(`(${parts.join(" OR ")})`);
  }
  if (filters.status && isLeadStatus(filters.status)) add((p) => `status = ${p}`, filters.status);
  if (filters.course) add((p) => `course = ${p}`, filters.course);
  if (filters.quota) add((p) => `quota = ${p}`, filters.quota);
  if (filters.form === "apply" || filters.form === "contact")
    add((p) => `form = ${p}`, filters.form);

  const isDate = (v?: string) => Boolean(v && /^\d{4}-\d{2}-\d{2}$/.test(v));
  if (isDate(filters.from)) {
    add((p) => `created_at >= (${p}::date)::timestamp AT TIME ZONE '${TIME_ZONE}'`, filters.from);
  }
  if (isDate(filters.to)) {
    add((p) => `created_at < (${p}::date + 1)::timestamp AT TIME ZONE '${TIME_ZONE}'`, filters.to);
  }
  if (filters.followUp === "due") {
    clauses.push(
      `follow_up <= (now() AT TIME ZONE '${TIME_ZONE}')::date AND status IN (${openStatuses
        .map((s) => `'${s}'`)
        .join(", ")})`,
    );
  }

  return { where: clauses.length ? `WHERE ${clauses.join(" AND ")}` : "", params };
}

export const PAGE_SIZE = 50;

export async function listLeads(filters: LeadFilters, page = 1) {
  const query = await getDb();
  const { where, params } = whereClause(filters);
  const offset = (Math.max(1, page) - 1) * PAGE_SIZE;
  const order = filters.followUp === "due" ? "follow_up ASC, created_at DESC" : "created_at DESC";
  const [rows, [count]] = await Promise.all([
    query<Lead>(
      `SELECT ${columns} FROM leads ${where} ORDER BY ${order}
       LIMIT ${PAGE_SIZE} OFFSET ${offset}`,
      params,
    ),
    query<{ n: number }>(`SELECT count(*)::int AS n FROM leads ${where}`, params),
  ]);
  return { leads: rows, total: count.n };
}

/** Every matching lead, newest first (capped) — for the CSV export. */
export async function exportLeads(filters: LeadFilters) {
  const query = await getDb();
  const { where, params } = whereClause(filters);
  const rows = await query<Lead>(
    `SELECT ${columns} FROM leads ${where} ORDER BY created_at DESC LIMIT 50000`,
    params,
  );
  return rows;
}

export async function getLead(id: number) {
  const query = await getDb();
  const [row] = await query<Lead>(`SELECT ${columns} FROM leads WHERE id = $1`, [id]);
  return row ?? null;
}

export async function updateLead(
  id: number,
  changes: { status: LeadStatus; notes: string; followUp: string | null },
) {
  const query = await getDb();
  await query(
    `UPDATE leads SET status = $2, notes = $3, follow_up = $4::date, updated_at = now()
     WHERE id = $1`,
    [id, changes.status, changes.notes, changes.followUp],
  );
}

export async function deleteLead(id: number) {
  const query = await getDb();
  await query(`DELETE FROM leads WHERE id = $1`, [id]);
}

/** Distinct values for the filter drop-downs. */
export async function filterOptions() {
  const query = await getDb();
  const [courses, quotas] = await Promise.all([
    query<{ v: string }>(
      `SELECT DISTINCT course AS v FROM leads WHERE course IS NOT NULL ORDER BY 1`,
    ),
    query<{ v: string }>(
      `SELECT DISTINCT quota AS v FROM leads WHERE quota IS NOT NULL ORDER BY 1`,
    ),
  ]);
  return { courses: courses.map((r) => r.v), quotas: quotas.map((r) => r.v) };
}

type Count = { label: string; n: number };

export async function dashboardStats() {
  const query = await getDb();
  const today = `(now() AT TIME ZONE '${TIME_ZONE}')::date`;
  const createdDay = `(created_at AT TIME ZONE '${TIME_ZONE}')::date`;
  const open = openStatuses.map((s) => `'${s}'`).join(", ");

  const [[totals], byStatus, byCourse, byPage, byForm, recent, dueSoon] = await Promise.all([
    query<{
      total: number;
      today: number;
      week: number;
      month: number;
      fresh: number;
      due: number;
      management: number;
    }>(
      `SELECT count(*)::int AS total,
        count(*) FILTER (WHERE ${createdDay} = ${today})::int AS today,
        count(*) FILTER (WHERE ${createdDay} > ${today} - 7)::int AS week,
        count(*) FILTER (WHERE ${createdDay} > ${today} - 30)::int AS month,
        count(*) FILTER (WHERE status = 'new')::int AS fresh,
        count(*) FILTER (WHERE follow_up <= ${today} AND status IN (${open}))::int AS due,
        count(*) FILTER (WHERE quota ILIKE 'Management%')::int AS management
       FROM leads`,
    ),
    query<Count>(
      `SELECT status AS label, count(*)::int AS n FROM leads GROUP BY 1 ORDER BY 2 DESC`,
    ),
    query<Count>(
      `SELECT coalesce(course, 'Not given') AS label, count(*)::int AS n FROM leads
       GROUP BY 1 ORDER BY 2 DESC LIMIT 8`,
    ),
    query<Count>(
      `SELECT coalesce(page, 'Unknown') AS label, count(*)::int AS n FROM leads
       GROUP BY 1 ORDER BY 2 DESC LIMIT 8`,
    ),
    query<Count>(`SELECT form AS label, count(*)::int AS n FROM leads GROUP BY 1 ORDER BY 2 DESC`),
    query<Lead>(`SELECT ${columns} FROM leads ORDER BY created_at DESC LIMIT 8`),
    query<Lead>(
      `SELECT ${columns} FROM leads WHERE follow_up IS NOT NULL AND status IN (${open})
       AND follow_up <= ${today} + 7 ORDER BY follow_up ASC, created_at DESC LIMIT 8`,
    ),
  ]);

  return {
    totals,
    byStatus,
    byCourse,
    byPage,
    byForm,
    recent: recent,
    dueSoon: dueSoon,
  };
}
