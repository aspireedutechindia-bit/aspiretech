"use server";

import { revalidatePath } from "next/cache";
import { redirect } from "next/navigation";

import { isLeadStatus } from "@/lib/lead-meta";
import { checkLogin, endSession, requireAdmin, startSession } from "@/lib/server/auth";
import { deleteLead, updateLead } from "@/lib/server/leads";

export type FormState = { error?: string; saved?: boolean; at?: number; email?: string };

/** Only same-site admin paths are allowed as the "go back to" target after login. */
const safeNext = (value: FormDataEntryValue | null) => {
  const next = typeof value === "string" ? value : "";
  return /^\/admin\/[\w\-/?=&%.]*$/.test(next) && !next.startsWith("/admin/login")
    ? next
    : "/admin/";
};

export async function loginAction(_prev: FormState, formData: FormData): Promise<FormState> {
  const email = String(formData.get("email") ?? "");
  const password = String(formData.get("password") ?? "");
  if (!email || !password) return { error: "Enter your email and password.", email };

  let result;
  try {
    result = await checkLogin(email, password);
  } catch (error) {
    console.error("Login failed:", error);
    return { error: "The database isn't reachable. Please try again in a minute.", email };
  }
  if (result === "not-configured") return { error: "The admin login isn't set up yet.", email };
  if (result === "locked") {
    return { error: "Too many wrong attempts. Please wait 15 minutes and try again.", email };
  }
  if (result === "wrong") return { error: "That email and password don't match.", email };

  await startSession();
  redirect(safeNext(formData.get("next")));
}

export async function logoutAction() {
  await endSession();
  redirect("/admin/login/");
}

const leadId = (value: FormDataEntryValue | null) => {
  const id = Number(value);
  return Number.isInteger(id) && id > 0 ? id : null;
};

export async function updateLeadAction(_prev: FormState, formData: FormData): Promise<FormState> {
  await requireAdmin();
  const id = leadId(formData.get("id"));
  const status = formData.get("status");
  const notes = String(formData.get("notes") ?? "").slice(0, 5000);
  const followUp = String(formData.get("follow_up") ?? "");

  if (!id) return { error: "Unknown lead." };
  if (!isLeadStatus(status)) return { error: "Choose a status." };
  if (followUp && !/^\d{4}-\d{2}-\d{2}$/.test(followUp))
    return { error: "Check the follow-up date." };

  try {
    await updateLead(id, { status, notes, followUp: followUp || null });
  } catch (error) {
    console.error("Updating lead failed:", error);
    return { error: "Couldn't save. Please try again." };
  }
  revalidatePath("/admin", "layout");
  return { saved: true, at: Date.now() };
}

export async function deleteLeadAction(formData: FormData) {
  await requireAdmin();
  const id = leadId(formData.get("id"));
  if (id) await deleteLead(id);
  revalidatePath("/admin", "layout");
  redirect("/admin/leads/");
}
