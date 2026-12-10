"use client";

import { lazy, Suspense, useEffect, useState } from "react";

import { APPLY_EVENT, type ApplyRequest } from "@/lib/apply-link";

const ApplyDialog = lazy(() => import("@/components/apply/apply-dialog"));

/**
 * Listens for Apply clicks anywhere on the site and shows the pop-up. The pop-up and its form
 * are downloaded on first use, so pages don't pay for them up front.
 */
export function ApplyDialogHost() {
  const [request, setRequest] = useState<(ApplyRequest & { id: number }) | null>(null);

  useEffect(() => {
    const onApply = (e: Event) =>
      setRequest({ ...(e as CustomEvent<ApplyRequest>).detail, id: Date.now() });
    window.addEventListener(APPLY_EVENT, onApply);
    return () => window.removeEventListener(APPLY_EVENT, onApply);
  }, []);

  if (!request) return null;
  return (
    <Suspense fallback={null}>
      <ApplyDialog key={request.id} request={request} onClosed={() => setRequest(null)} />
    </Suspense>
  );
}
