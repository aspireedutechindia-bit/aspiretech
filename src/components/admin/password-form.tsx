"use client";

import { KeyRound, Loader2 } from "lucide-react";
import { useActionState } from "react";

import { changeOwnPasswordAction, type FormState } from "@/app/admin/actions";
import { FormFeedback } from "@/components/admin/form-feedback";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";

export function PasswordForm({ minPassword }: { minPassword: number }) {
  const [state, action, pending] = useActionState<FormState, FormData>(changeOwnPasswordAction, {});
  return (
    <form action={action} className="mt-4 max-w-sm space-y-4">
      <div className="space-y-1.5">
        <Label htmlFor="current">Current password</Label>
        <Input
          id="current"
          name="current"
          type="password"
          autoComplete="current-password"
          required
        />
      </div>
      <div className="space-y-1.5">
        <Label htmlFor="password">New password</Label>
        <Input
          id="password"
          name="password"
          type="password"
          autoComplete="new-password"
          minLength={minPassword}
          required
        />
        <p className="text-xs text-ink-soft">At least {minPassword} characters.</p>
      </div>
      <div className="space-y-1.5">
        <Label htmlFor="confirm">New password again</Label>
        <Input
          id="confirm"
          name="confirm"
          type="password"
          autoComplete="new-password"
          minLength={minPassword}
          required
        />
      </div>
      <FormFeedback state={state} pending={pending} />
      <Button type="submit" variant="secondary" disabled={pending}>
        {pending ? <Loader2 className="animate-spin" aria-hidden /> : <KeyRound aria-hidden />}
        Change password
      </Button>
    </form>
  );
}
