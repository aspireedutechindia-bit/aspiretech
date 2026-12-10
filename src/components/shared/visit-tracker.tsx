"use client";

import { useEffect } from "react";

import { recordVisit } from "@/lib/visit";

/** Notes where this visit came from (see src/lib/visit.ts). Renders nothing. */
export function VisitTracker() {
  useEffect(() => recordVisit(), []);
  return null;
}
