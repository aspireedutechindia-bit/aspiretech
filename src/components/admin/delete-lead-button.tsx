"use client";

import { Trash2 } from "lucide-react";

import { deleteLeadAction } from "@/app/admin/actions";

export function DeleteLeadButton({ id, name }: { id: number; name: string }) {
  return (
    <form
      action={deleteLeadAction}
      onSubmit={(e) => {
        if (!window.confirm(`Delete the lead from ${name}? This can't be undone.`))
          e.preventDefault();
      }}
    >
      <input type="hidden" name="id" value={id} />
      <button
        type="submit"
        className="inline-flex items-center gap-2 rounded-full px-3 py-2 text-sm font-medium text-destructive hover:bg-destructive/5"
      >
        <Trash2 className="size-4" aria-hidden /> Delete lead
      </button>
    </form>
  );
}
