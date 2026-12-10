"use client";

import { KeyRound, Loader2, Save, Trash2, UserPlus } from "lucide-react";
import { useActionState } from "react";

import {
  createUserAction,
  deleteUserAction,
  type FormState,
  resetPasswordAction,
  updateUserAction,
} from "@/app/admin/actions";
import { FormFeedback } from "@/components/admin/form-feedback";
import { selectClass } from "@/components/forms/form-kit";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { roles } from "@/lib/lead-meta";
import { cn } from "@/lib/utils";

const smallSelect = cn(selectClass, "h-10");
const smallInput = "h-10";

/** A suggested starting password: 14 characters, no look-alikes (0/O, 1/l). */
function suggestPassword() {
  const chars = "ABCDEFGHJKLMNPQRSTUVWXYZabcdefghijkmnpqrstuvwxyz23456789";
  const bytes = crypto.getRandomValues(new Uint32Array(14));
  return Array.from(bytes, (b) => chars[b % chars.length]).join("");
}

export function AddMemberForm({ minPassword }: { minPassword: number }) {
  const [state, action, pending] = useActionState<FormState, FormData>(createUserAction, {});
  return (
    <form action={action} className="grid gap-4 sm:grid-cols-2">
      <div className="space-y-1.5">
        <Label htmlFor="new-name">Name</Label>
        <Input
          id="new-name"
          name="name"
          required
          minLength={2}
          maxLength={80}
          className={smallInput}
        />
      </div>
      <div className="space-y-1.5">
        <Label htmlFor="new-email">Email (their sign-in)</Label>
        <Input
          id="new-email"
          name="email"
          type="email"
          required
          maxLength={200}
          className={smallInput}
        />
      </div>
      <div className="space-y-1.5">
        <Label htmlFor="new-role">Role</Label>
        <select id="new-role" name="role" defaultValue="counsellor" className={smallSelect}>
          {roles.map((r) => (
            <option key={r.value} value={r.value}>
              {r.label} — {r.help}
            </option>
          ))}
        </select>
      </div>
      <div className="space-y-1.5">
        <Label htmlFor="new-password">Starting password</Label>
        <div className="flex gap-2">
          <Input
            id="new-password"
            name="password"
            type="text"
            required
            minLength={minPassword}
            maxLength={200}
            autoComplete="off"
            spellCheck={false}
            className={cn(smallInput, "font-mono")}
          />
          <Button
            type="button"
            variant="outline"
            size="sm"
            className="h-10"
            onClick={(e) => {
              const input = e.currentTarget.form?.elements.namedItem("password");
              if (input instanceof HTMLInputElement) input.value = suggestPassword();
            }}
          >
            Suggest
          </Button>
        </div>
        <p className="text-xs text-ink-soft">
          At least {minPassword} characters. Share it privately; they can change it under My
          account.
        </p>
      </div>
      <div className="flex flex-wrap items-center gap-3 sm:col-span-2">
        <Button type="submit" variant="secondary" size="sm" disabled={pending}>
          {pending ? <Loader2 className="animate-spin" aria-hidden /> : <UserPlus aria-hidden />}
          Add to team
        </Button>
        <FormFeedback state={state} pending={pending} />
      </div>
    </form>
  );
}

type Member = {
  id: number;
  name: string;
  email: string;
  role: string;
  active: boolean;
  owner: boolean;
};

export function MemberForms({
  member,
  self,
  minPassword,
}: {
  member: Member;
  self: boolean;
  minPassword: number;
}) {
  const [state, action, pending] = useActionState<FormState, FormData>(updateUserAction, {});
  const [pwState, pwAction, pwPending] = useActionState<FormState, FormData>(
    resetPasswordAction,
    {},
  );
  const locked = member.owner || self;

  return (
    <div className="space-y-4">
      <form action={action} className="flex flex-wrap items-end gap-3">
        <input type="hidden" name="id" value={member.id} />
        <div className="min-w-44 flex-1 space-y-1">
          <Label htmlFor={`name-${member.id}`} className="text-xs">
            Name
          </Label>
          <Input
            id={`name-${member.id}`}
            name="name"
            defaultValue={member.name}
            required
            minLength={2}
            maxLength={80}
            className={smallInput}
          />
        </div>
        <div className="space-y-1">
          <Label htmlFor={`role-${member.id}`} className="text-xs">
            Role
          </Label>
          <select
            id={`role-${member.id}`}
            name="role"
            defaultValue={member.role}
            disabled={locked}
            className={cn(smallSelect, "w-40")}
          >
            {roles.map((r) => (
              <option key={r.value} value={r.value}>
                {r.label}
              </option>
            ))}
          </select>
        </div>
        <label className="flex h-10 items-center gap-2 text-sm">
          <input
            type="checkbox"
            name="active"
            defaultChecked={member.active}
            disabled={locked}
            className="size-4 accent-brand-500"
          />
          Can sign in
        </label>
        {/* Disabled fields aren't sent: keep the current values for locked rows. */}
        {locked && <input type="hidden" name="active" value="on" />}
        {locked && <input type="hidden" name="role" value={member.role} />}
        <Button type="submit" variant="outline" size="sm" className="h-10" disabled={pending}>
          {pending ? <Loader2 className="animate-spin" aria-hidden /> : <Save aria-hidden />}
          Save
        </Button>
        <div className="basis-full empty:hidden">
          <FormFeedback state={state} pending={pending} />
        </div>
      </form>

      {!member.owner && (
        <div className="flex flex-wrap items-start gap-3">
          <form action={pwAction} className="flex flex-1 flex-wrap items-end gap-3">
            <input type="hidden" name="id" value={member.id} />
            <div className="min-w-44 flex-1 space-y-1">
              <Label htmlFor={`pw-${member.id}`} className="text-xs">
                New password
              </Label>
              <Input
                id={`pw-${member.id}`}
                name="password"
                type="text"
                required
                minLength={minPassword}
                maxLength={200}
                autoComplete="off"
                spellCheck={false}
                className={cn(smallInput, "font-mono")}
              />
            </div>
            <Button type="submit" variant="outline" size="sm" className="h-10" disabled={pwPending}>
              {pwPending ? (
                <Loader2 className="animate-spin" aria-hidden />
              ) : (
                <KeyRound aria-hidden />
              )}
              Set password
            </Button>
            <div className="basis-full empty:hidden">
              <FormFeedback state={pwState} pending={pwPending} />
            </div>
          </form>
          {!self && (
            <form
              action={deleteUserAction}
              onSubmit={(e) => {
                if (
                  !window.confirm(
                    `Remove ${member.name} from the team? Their leads become unassigned (nothing is deleted).`,
                  )
                )
                  e.preventDefault();
              }}
            >
              <input type="hidden" name="id" value={member.id} />
              <button
                type="submit"
                className="inline-flex h-10 items-center gap-2 rounded-full px-3 text-sm font-medium text-destructive hover:bg-destructive/5"
              >
                <Trash2 className="size-4" aria-hidden /> Remove
              </button>
            </form>
          )}
        </div>
      )}
    </div>
  );
}
