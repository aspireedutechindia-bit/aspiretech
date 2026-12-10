import type { Metadata } from "next";

import { PageTitle } from "@/components/admin/lead-bits";
import { PasswordForm } from "@/components/admin/password-form";
import { roles } from "@/lib/lead-meta";
import { requireAdmin } from "@/lib/server/auth";
import { MIN_PASSWORD } from "@/lib/server/users";

export const metadata: Metadata = { title: "My account" };

export default async function AccountPage() {
  const viewer = await requireAdmin();
  const role = roles.find((r) => r.value === viewer.role);

  return (
    <>
      <PageTitle title="My account" />
      <div className="grid gap-4 lg:grid-cols-2">
        <section className="rounded-2xl border border-line bg-white p-5 sm:p-6">
          <h2 className="font-sans text-base font-semibold">You</h2>
          <dl className="mt-4 space-y-3">
            {[
              ["Name", viewer.name],
              ["Email", viewer.email],
              ["Role", viewer.owner ? "Owner (admin)" : role?.label],
              ["Access", role?.help],
            ].map(([k, v]) => (
              <div key={k}>
                <dt className="text-xs font-semibold tracking-wide text-ink-soft uppercase">{k}</dt>
                <dd className="mt-0.5 break-words">{v}</dd>
              </div>
            ))}
          </dl>
        </section>
        <section className="rounded-2xl border border-line bg-white p-5 sm:p-6">
          <h2 className="font-sans text-base font-semibold">Password</h2>
          {viewer.owner ? (
            <p className="mt-3 text-sm text-ink-soft">
              You sign in as the owner, with ADMIN_EMAIL and ADMIN_PASSWORD from Vercel → Project →
              Settings → Environment Variables. Change the password there and redeploy.
            </p>
          ) : (
            <PasswordForm minPassword={MIN_PASSWORD} />
          )}
        </section>
      </div>
    </>
  );
}
