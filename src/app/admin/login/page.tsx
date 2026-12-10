import type { Metadata } from "next";
import { redirect } from "next/navigation";

import { LoginForm } from "@/components/admin/login-form";
import { Logo } from "@/components/layout/logo";
import { adminSetupProblems, currentAdmin } from "@/lib/server/auth";

export const metadata: Metadata = { title: "Sign in" };

export default async function LoginPage({
  searchParams,
}: {
  searchParams: Promise<{ next?: string }>;
}) {
  if (await currentAdmin()) redirect("/admin/");
  const { next } = await searchParams;
  const problems = adminSetupProblems();

  return (
    <main className="flex flex-1 items-center justify-center px-5 py-16">
      <div className="w-full max-w-sm">
        <div className="mb-8 flex justify-center">
          <Logo priority className="dark:hidden" />
          <Logo priority variant="white" className="hidden dark:inline-flex" />
        </div>
        <div className="rounded-3xl border border-line bg-white p-7 shadow-lift sm:p-8">
          <h1 className="font-display text-2xl font-semibold">Team sign in</h1>
          <p className="mt-1 text-sm text-ink-soft">
            For the Aspire team: leads from the website&apos;s forms.
          </p>

          {problems.length > 0 ? (
            <div
              role="alert"
              className="mt-6 rounded-2xl bg-amber-50 p-4 text-sm text-amber-900 dark:bg-amber-400/10 dark:text-amber-100"
            >
              <p className="font-semibold">The admin isn&apos;t set up yet.</p>
              <ul className="mt-2 list-disc space-y-1 pl-5">
                {problems.map((p) => (
                  <li key={p}>{p}</li>
                ))}
              </ul>
              <p className="mt-2">
                Add these in Vercel → Project → Settings → Environment Variables (or in .env.local
                on your computer), then redeploy.
              </p>
            </div>
          ) : (
            <LoginForm next={next ?? ""} />
          )}
        </div>
      </div>
    </main>
  );
}
