import type { Metadata } from "next";
import Link from "next/link";

import { DbError, PageTitle } from "@/components/admin/lead-bits";
import { AddMemberForm, MemberForms } from "@/components/admin/team-forms";
import { formatDateTime, openStatuses } from "@/lib/lead-meta";
import { OWNER_EMAIL, requireAdminRole } from "@/lib/server/auth";
import { listTeam, MIN_PASSWORD, type TeamMember } from "@/lib/server/users";
import { cn } from "@/lib/utils";

export const metadata: Metadata = { title: "Team" };

export default async function TeamPage() {
  const viewer = await requireAdminRole();
  let team: TeamMember[];
  try {
    team = await listTeam(OWNER_EMAIL, openStatuses);
  } catch (error) {
    console.error("Team query failed:", error);
    return (
      <>
        <PageTitle title="Team" />
        <DbError />
      </>
    );
  }

  return (
    <>
      <PageTitle title="Team" />
      <p className="-mt-3 mb-6 max-w-2xl text-sm text-ink-soft">
        Admins see every lead and assign them. Counsellors see and update only the leads assigned to
        them. Changing someone&apos;s role, turning off their sign-in or setting a new password
        signs them out everywhere.
      </p>

      <section className="rounded-2xl border border-line bg-white p-5 sm:p-6">
        <h2 className="font-sans text-base font-semibold">Add a team member</h2>
        <div className="mt-4">
          <AddMemberForm minPassword={MIN_PASSWORD} />
        </div>
      </section>

      <ul className="mt-4 space-y-4">
        {team.map((m) => (
          <li
            key={m.id}
            className={cn(
              "rounded-2xl border border-line bg-white p-5 sm:p-6",
              !m.active && "opacity-70",
            )}
          >
            <div className="mb-4 flex flex-wrap items-start justify-between gap-3">
              <div className="min-w-0">
                <p className="flex flex-wrap items-center gap-2 font-semibold">
                  {m.name}
                  <span className="rounded-full bg-ink/6 px-2 py-0.5 text-xs font-semibold text-ink-soft">
                    {m.owner ? "Owner" : m.role === "admin" ? "Admin" : "Counsellor"}
                  </span>
                  {m.id === viewer.id && <span className="text-xs text-ink-soft">(you)</span>}
                  {!m.active && (
                    <span className="rounded-full bg-red-50 px-2 py-0.5 text-xs font-semibold text-red-700 dark:bg-red-400/10 dark:text-red-200">
                      Signed off
                    </span>
                  )}
                </p>
                <p className="truncate text-sm text-ink-soft">{m.email}</p>
                <p className="mt-1 text-xs text-ink-soft">
                  {m.last_login_at
                    ? `Last signed in ${formatDateTime(m.last_login_at)}`
                    : "Hasn't signed in yet"}
                </p>
              </div>
              <Link
                href={`/admin/leads/?assigned=${m.id}`}
                className="rounded-xl bg-paper px-3 py-2 text-right text-sm hover:text-brand-600"
              >
                <span className="block font-semibold tabular-nums">
                  {m.open_leads.toLocaleString("en-IN")} open
                </span>
                <span className="block text-xs text-ink-soft">
                  {m.total_leads.toLocaleString("en-IN")} assigned in all
                </span>
              </Link>
            </div>
            {m.owner && (
              <p className="mb-3 text-xs text-ink-soft">
                The owner signs in with ADMIN_EMAIL and ADMIN_PASSWORD from Vercel&apos;s
                environment variables, so the password is changed there.
              </p>
            )}
            <MemberForms member={m} self={m.id === viewer.id} minPassword={MIN_PASSWORD} />
          </li>
        ))}
      </ul>
    </>
  );
}
