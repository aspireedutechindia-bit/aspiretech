"use client";

import { AlertCircle, Check, Loader2, UserPlus } from "lucide-react";
import { useActionState, useEffect, useState } from "react";

import { bulkAssignAction, type FormState } from "@/app/admin/actions";
import { selectClass } from "@/components/forms/form-kit";
import { cn } from "@/lib/utils";

export const BULK_FORM = "bulk-assign";

/**
 * "Assign / update" for many leads at once. The tick boxes live in the table rows and join
 * this form through their form="bulk-assign" attribute.
 */
export function BulkAssign({ users }: { users: { id: number; name: string }[] }) {
  const [state, action, pending] = useActionState<FormState, FormData>(bulkAssignAction, {});
  const [ticked, setTicked] = useState(0);

  useEffect(() => {
    const count = () =>
      setTicked(
        [
          ...document.querySelectorAll<HTMLInputElement>(`input[form="${BULK_FORM}"][name="ids"]`),
        ].filter((b) => b.checked).length,
      );
    // After a successful assign the form is reset, which unticks the boxes without "change".
    const afterReset = () => setTimeout(count);
    const form = document.getElementById(BULK_FORM);
    document.addEventListener("change", count);
    form?.addEventListener("reset", afterReset);
    return () => {
      document.removeEventListener("change", count);
      form?.removeEventListener("reset", afterReset);
    };
  }, []);

  return (
    <form
      id={BULK_FORM}
      action={action}
      className="flex flex-wrap items-center gap-2 rounded-2xl border border-line bg-white px-4 py-3"
      aria-label="Assign ticked leads"
    >
      <span className="text-sm font-medium">
        {ticked === 0 ? "Tick leads to assign them" : `${ticked} ticked`}
      </span>
      <label htmlFor="bulk-assignee" className="sr-only">
        Assign to
      </label>
      <select
        id="bulk-assignee"
        name="assignee"
        defaultValue=""
        className={cn(selectClass, "h-10 w-auto min-w-48")}
        required
      >
        <option value="" disabled>
          Assign to…
        </option>
        {users.map((u) => (
          <option key={u.id} value={u.id}>
            {u.name}
          </option>
        ))}
        <option value="none">Nobody (unassign)</option>
      </select>
      <button
        type="submit"
        disabled={pending || ticked === 0}
        className="inline-flex h-10 items-center gap-2 rounded-full bg-brand-500 px-4 text-sm font-semibold text-white hover:bg-brand-600 disabled:opacity-50"
      >
        {pending ? (
          <Loader2 className="size-4 animate-spin" aria-hidden />
        ) : (
          <UserPlus className="size-4" aria-hidden />
        )}
        Assign / update
      </button>
      {state.error && !pending && (
        <p role="alert" className="flex items-center gap-1.5 text-sm text-destructive">
          <AlertCircle className="size-4 shrink-0" aria-hidden /> {state.error}
        </p>
      )}
      {state.saved && !pending && (
        <p
          role="status"
          className="flex items-center gap-1.5 text-sm text-emerald-700 dark:text-emerald-300"
        >
          <Check className="size-4 shrink-0" aria-hidden /> {state.message}
        </p>
      )}
    </form>
  );
}

/** Ticks or unticks every lead on the page. */
export function TickAll() {
  return (
    <input
      type="checkbox"
      aria-label="Tick all leads on this page"
      className="size-4 accent-brand-500"
      onChange={(e) => {
        for (const box of document.querySelectorAll<HTMLInputElement>(
          `input[form="${BULK_FORM}"][name="ids"]`,
        ))
          box.checked = e.currentTarget.checked;
        document.dispatchEvent(new Event("change"));
      }}
    />
  );
}
