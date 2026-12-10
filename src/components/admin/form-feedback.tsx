import { AlertCircle, Check } from "lucide-react";

import type { FormState } from "@/app/admin/actions";

/** The error or success line under an admin form. */
export function FormFeedback({ state, pending }: { state: FormState; pending: boolean }) {
  if (pending) return null;
  if (state.error)
    return (
      <p role="alert" className="flex gap-2 text-sm text-destructive">
        <AlertCircle className="mt-0.5 size-4 shrink-0" aria-hidden />
        {state.error}
      </p>
    );
  if (state.saved)
    return (
      <p role="status" className="flex gap-2 text-sm text-emerald-700 dark:text-emerald-300">
        <Check className="mt-0.5 size-4 shrink-0" aria-hidden />
        {state.message ?? "Saved."}
      </p>
    );
  return null;
}
