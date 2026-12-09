import { AlertCircle } from "lucide-react";
import type { FieldErrors, FieldValues, Resolver } from "react-hook-form";

import { primaryPhone, whatsappUrl } from "@/data/site";

/** Native <select> styled to match <Input>. */
export const selectClass =
  "h-12 w-full appearance-none rounded-xl border border-input bg-white bg-[url('data:image/svg+xml;utf8,<svg xmlns=%22http://www.w3.org/2000/svg%22 viewBox=%220 0 24 24%22 fill=%22none%22 stroke=%22%2346536d%22 stroke-width=%222%22><path d=%22m6 9 6 6 6-6%22/></svg>')] bg-[length:1.1rem] bg-[right_0.9rem_center] bg-no-repeat px-4 pr-10 text-base text-ink md:text-[0.9375rem] shadow-xs transition-[border-color,box-shadow] outline-none focus-visible:border-brand-500 focus-visible:ring-4 focus-visible:ring-brand-500/15 aria-invalid:border-destructive";

type SafeParser<T> = {
  safeParse: (v: unknown) =>
    | { success: true; data: T }
    | {
        success: false;
        error: { issues: { path: PropertyKey[]; code: string; message: string }[] };
      };
};

/**
 * Minimal zod → react-hook-form bridge. The schema is loaded on demand (first focus or submit)
 * so zod stays out of the initial page JavaScript, and @hookform/resolvers isn't needed.
 */
export function lazyResolver<T extends FieldValues>(
  load: () => Promise<SafeParser<T>>,
): Resolver<T> {
  return async (values) => {
    const schema = await load();
    const result = schema.safeParse(values);
    if (result.success) return { values: result.data, errors: {} };
    const errors: Record<string, { type: string; message: string }> = {};
    for (const issue of result.error.issues) {
      const key = String(issue.path[0]);
      errors[key] ??= { type: issue.code, message: issue.message };
    }
    return { values: {}, errors: errors as FieldErrors<T> };
  };
}

/** Accessible field wiring: id, aria-invalid and aria-describedby pointing at the error text. */
export function fieldA11y(uid: string, name: string, hasError: boolean) {
  return {
    id: `${uid}-${name}`,
    "aria-invalid": hasError ? true : undefined,
    "aria-describedby": hasError ? `${uid}-${name}-error` : undefined,
  } as const;
}

export function FieldError({
  uid,
  name,
  message,
}: {
  uid: string;
  name: string;
  message?: string;
}) {
  if (!message) return null;
  return (
    <p
      id={`${uid}-${name}-error`}
      className="mt-1.5 flex items-center gap-1.5 text-sm text-destructive"
    >
      <AlertCircle className="size-3.5 shrink-0" aria-hidden />
      {message}
    </p>
  );
}

/** Shown when sending fails (or the form key isn't set yet): offers WhatsApp and phone instead. */
export function SubmitError({ what = "message" }: { what?: string }) {
  return (
    <div
      role="alert"
      className="mt-6 flex gap-3 rounded-2xl border border-destructive/30 bg-destructive/5 p-4 text-sm text-ink"
    >
      <AlertCircle className="mt-0.5 size-4 shrink-0 text-destructive" aria-hidden />
      <p>
        Sorry, we couldn&apos;t send your {what}. Please try again, or reach us directly on{" "}
        <a href={whatsappUrl()} className="font-semibold text-brand-600 underline">
          WhatsApp
        </a>{" "}
        or{" "}
        <a href={`tel:${primaryPhone.tel}`} className="font-semibold text-brand-600 underline">
          {primaryPhone.display}
        </a>
        .
      </p>
    </div>
  );
}

/** Honeypot field: hidden from people and assistive tech; bots that fill it are rejected. */
export function Honeypot({
  uid,
  inputProps,
}: {
  uid: string;
  inputProps: React.ComponentProps<"input">;
}) {
  return (
    <div aria-hidden className="absolute -left-[9999px] h-px w-px overflow-hidden">
      <label htmlFor={`${uid}-botcheck`}>Leave this field empty</label>
      <input id={`${uid}-botcheck`} tabIndex={-1} autoComplete="off" {...inputProps} />
    </div>
  );
}
