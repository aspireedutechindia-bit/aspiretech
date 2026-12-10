"use client";

import { AlertCircle, Check, Loader2, Save } from "lucide-react";
import { useActionState } from "react";

import { type FormState, updateLeadAction } from "@/app/admin/actions";
import { selectClass } from "@/components/forms/form-kit";
import { Button } from "@/components/ui/button";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import { leadStatuses } from "@/lib/lead-meta";

export function LeadEditForm({
  id,
  status,
  notes,
  followUp,
  assignee,
}: {
  id: number;
  status: string;
  notes: string;
  followUp: string;
  /** Only for admins: who handles the lead. */
  assignee?: { current: number | null; users: { id: number; name: string }[] };
}) {
  const [state, action, pending] = useActionState<FormState, FormData>(updateLeadAction, {});

  return (
    <form action={action} className="mt-4 space-y-4">
      <input type="hidden" name="id" value={id} />
      <div className="space-y-1.5">
        <Label htmlFor="status">Status</Label>
        <select id="status" name="status" defaultValue={status} className={selectClass}>
          {leadStatuses.map((s) => (
            <option key={s.value} value={s.value}>
              {s.label}
            </option>
          ))}
        </select>
      </div>
      {assignee && (
        <div className="space-y-1.5">
          <Label htmlFor="assigned_to">Assigned to</Label>
          <select
            id="assigned_to"
            name="assigned_to"
            defaultValue={assignee.current ? String(assignee.current) : "none"}
            className={selectClass}
          >
            <option value="none">Nobody yet</option>
            {assignee.users.map((u) => (
              <option key={u.id} value={u.id}>
                {u.name}
              </option>
            ))}
          </select>
        </div>
      )}
      <div className="space-y-1.5">
        <Label htmlFor="follow_up">Follow-up date</Label>
        <input
          id="follow_up"
          name="follow_up"
          type="date"
          defaultValue={followUp}
          className="h-12 w-full rounded-xl border border-input bg-white px-4 text-base text-ink shadow-xs outline-none focus-visible:border-brand-500 focus-visible:ring-4 focus-visible:ring-brand-500/15 md:text-[0.9375rem]"
        />
      </div>
      <div className="space-y-1.5">
        <Label htmlFor="notes">Notes</Label>
        <Textarea
          id="notes"
          name="notes"
          defaultValue={notes}
          rows={6}
          maxLength={5000}
          placeholder="Call notes, colleges discussed, documents pending…"
        />
      </div>
      {state.error && (
        <p role="alert" className="flex gap-2 text-sm text-destructive">
          <AlertCircle className="mt-0.5 size-4 shrink-0" aria-hidden />
          {state.error}
        </p>
      )}
      <div className="flex items-center gap-3">
        <Button type="submit" variant="secondary" disabled={pending}>
          {pending ? <Loader2 className="animate-spin" aria-hidden /> : <Save aria-hidden />}
          Save
        </Button>
        {state.saved && !pending && (
          <span
            role="status"
            className="flex items-center gap-1 text-sm text-emerald-700 dark:text-emerald-300"
          >
            <Check className="size-4" aria-hidden /> Saved
          </span>
        )}
      </div>
    </form>
  );
}
