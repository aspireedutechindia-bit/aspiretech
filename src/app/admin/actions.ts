"use server";

import { revalidatePath } from "next/cache";
import { redirect } from "next/navigation";

import { isLeadStatus, isRole, type Role } from "@/lib/lead-meta";
import {
  checkLogin,
  currentAdmin,
  OWNER_EMAIL,
  endSession,
  requireAdmin,
  requireAdminRole,
  startSession,
} from "@/lib/server/auth";
import { assignLeads, deleteLead, updateLead } from "@/lib/server/leads";
import {
  createUser,
  deleteUser,
  findUserByEmail,
  findUserById,
  MIN_PASSWORD,
  setPassword,
  updateUser,
  verifyPassword,
} from "@/lib/server/users";

export type FormState = {
  error?: string;
  saved?: boolean;
  /** A short confirmation, e.g. "3 leads assigned to Priya". */
  message?: string;
  at?: number;
  email?: string;
};

const done = (message?: string): FormState => ({ saved: true, message, at: Date.now() });

/** Only same-site admin paths are allowed as the "go back to" target after login. */
const safeNext = (value: FormDataEntryValue | null) => {
  const next = typeof value === "string" ? value : "";
  return /^\/admin\/[\w\-/?=&%.]*$/.test(next) && !next.startsWith("/admin/login")
    ? next
    : "/admin/";
};

export async function loginAction(_prev: FormState, formData: FormData): Promise<FormState> {
  const email = String(formData.get("email") ?? "").slice(0, 200);
  const password = String(formData.get("password") ?? "").slice(0, 500);
  if (!email || !password) return { error: "Enter your email and password.", email };

  let login;
  try {
    login = await checkLogin(email, password);
  } catch (error) {
    console.error("Login failed:", error);
    return { error: "The database isn't reachable. Please try again in a minute.", email };
  }
  if (login.result === "not-configured")
    return { error: "The admin login isn't set up yet.", email };
  if (login.result === "locked") {
    return { error: "Too many wrong attempts. Please wait 15 minutes and try again.", email };
  }
  if (login.result === "wrong") return { error: "That email and password don't match.", email };

  await startSession(login.user);
  redirect(safeNext(formData.get("next")));
}

export async function logoutAction() {
  await endSession();
  redirect("/admin/login/");
}

const positiveId = (value: FormDataEntryValue | null) => {
  const id = Number(value);
  return Number.isInteger(id) && id > 0 && id < 2 ** 31 ? id : null;
};

/** "none" → null (unassigned); an id → that active team member; anything else → undefined. */
async function readAssignee(value: FormDataEntryValue | null) {
  if (value === "none") return null;
  const id = positiveId(value);
  if (!id) return undefined;
  const user = await findUserById(id);
  return user?.active ? user : undefined;
}

export async function updateLeadAction(_prev: FormState, formData: FormData): Promise<FormState> {
  const viewer = await requireAdmin();
  const id = positiveId(formData.get("id"));
  const status = formData.get("status");
  const notes = String(formData.get("notes") ?? "").slice(0, 5000);
  const followUp = String(formData.get("follow_up") ?? "");

  if (!id) return { error: "Unknown lead." };
  if (!isLeadStatus(status)) return { error: "Choose a status." };
  if (followUp && !/^\d{4}-\d{2}-\d{2}$/.test(followUp))
    return { error: "Check the follow-up date." };

  try {
    const ok = await updateLead(id, { status, notes, followUp: followUp || null }, viewer);
    if (!ok) return { error: "This lead is no longer assigned to you." };
    // Admins can hand the lead over from the same form.
    if (viewer.role === "admin" && formData.has("assigned_to")) {
      const assignee = await readAssignee(formData.get("assigned_to"));
      if (assignee === undefined) return { error: "Choose who handles this lead." };
      await assignLeads([id], assignee?.id ?? null);
    }
  } catch (error) {
    console.error("Updating lead failed:", error);
    return { error: "Couldn't save. Please try again." };
  }
  revalidatePath("/admin", "layout");
  return done();
}

/** Assigns the ticked leads on the list page to one team member. */
export async function bulkAssignAction(_prev: FormState, formData: FormData): Promise<FormState> {
  await requireAdminRole();
  const ids = [
    ...new Set(
      formData
        .getAll("ids")
        .map(positiveId)
        .filter((id): id is number => id !== null),
    ),
  ].slice(0, 500);
  if (ids.length === 0) return { error: "Tick the leads you want to assign first." };
  const assignee = await readAssignee(formData.get("assignee"));
  if (assignee === undefined) return { error: "Choose who should handle them." };

  try {
    await assignLeads(ids, assignee?.id ?? null);
  } catch (error) {
    console.error("Assigning leads failed:", error);
    return { error: "Couldn't assign. Please try again." };
  }
  revalidatePath("/admin", "layout");
  const what = ids.length === 1 ? "1 lead" : `${ids.length} leads`;
  return done(assignee ? `${what} assigned to ${assignee.name}.` : `${what} unassigned.`);
}

export async function deleteLeadAction(formData: FormData) {
  await requireAdminRole();
  const id = positiveId(formData.get("id"));
  if (id) await deleteLead(id);
  revalidatePath("/admin", "layout");
  redirect("/admin/leads/");
}

/* ----------------------------------------------------------------------------- Team ---- */

const EMAIL = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

const readName = (formData: FormData) =>
  String(formData.get("name") ?? "")
    .trim()
    .slice(0, 80);

function passwordProblem(password: string) {
  if (password.length < MIN_PASSWORD)
    return `Use a password of at least ${MIN_PASSWORD} characters.`;
  if (password.length > 200) return "That password is too long.";
  return null;
}

export async function createUserAction(_prev: FormState, formData: FormData): Promise<FormState> {
  await requireAdminRole();
  const name = readName(formData);
  const email = String(formData.get("email") ?? "")
    .trim()
    .toLowerCase()
    .slice(0, 200);
  const role = formData.get("role");
  const password = String(formData.get("password") ?? "");

  if (name.length < 2) return { error: "Enter their name." };
  if (!EMAIL.test(email)) return { error: "Enter a valid email address." };
  if (!isRole(role)) return { error: "Choose a role." };
  const problem = passwordProblem(password);
  if (problem) return { error: problem };

  try {
    if (await findUserByEmail(email))
      return { error: "Someone with that email is already on the team." };
    const id = await createUser({ email, name, role, password });
    if (!id) return { error: "Someone with that email is already on the team." };
  } catch (error) {
    console.error("Creating user failed:", error);
    return { error: "Couldn't add them. Please try again." };
  }
  revalidatePath("/admin", "layout");
  return done(`${name} can now sign in with ${email}.`);
}

export async function updateUserAction(_prev: FormState, formData: FormData): Promise<FormState> {
  const viewer = await requireAdminRole();
  const id = positiveId(formData.get("id"));
  const name = readName(formData);
  if (!id) return { error: "Unknown team member." };
  if (name.length < 2) return { error: "Enter their name." };

  const user = await findUserById(id);
  if (!user) return { error: "That team member no longer exists." };
  const isOwner = user.email === OWNER_EMAIL || !user.password_hash;
  let role: Role = isOwner ? "admin" : (formData.get("role") as Role);
  if (!isRole(role)) return { error: "Choose a role." };
  const active = isOwner ? true : formData.get("active") === "on";
  if (id === viewer.id) {
    // Don't let anyone lock themselves out.
    role = viewer.role;
    if (!active) return { error: "You can't turn off your own account." };
  }

  try {
    await updateUser(id, { name, role, active });
  } catch (error) {
    console.error("Updating user failed:", error);
    return { error: "Couldn't save. Please try again." };
  }
  revalidatePath("/admin", "layout");
  return done("Saved.");
}

export async function resetPasswordAction(
  _prev: FormState,
  formData: FormData,
): Promise<FormState> {
  const viewer = await requireAdminRole();
  const id = positiveId(formData.get("id"));
  const password = String(formData.get("password") ?? "");
  if (!id) return { error: "Unknown team member." };
  const problem = passwordProblem(password);
  if (problem) return { error: problem };

  const user = await findUserById(id);
  if (!user) return { error: "That team member no longer exists." };
  if (!user.password_hash) return { error: "The owner's password is set in Vercel, not here." };
  try {
    const version = await setPassword(id, password);
    // Changing your own password here keeps you signed in on this device.
    if (id === viewer.id && version !== null) await startSession({ id, session_version: version });
  } catch (error) {
    console.error("Resetting password failed:", error);
    return { error: "Couldn't save. Please try again." };
  }
  return done(`New password set for ${user.name}. Share it with them privately.`);
}

export async function deleteUserAction(formData: FormData) {
  const viewer = await requireAdminRole();
  const id = positiveId(formData.get("id"));
  if (id && id !== viewer.id) {
    const user = await findUserById(id);
    // The owner's row (no password) stays; it is recreated on sign-in anyway.
    if (user?.password_hash) await deleteUser(id);
  }
  revalidatePath("/admin", "layout");
  redirect("/admin/team/");
}

/** Any team member (not the owner) changing their own password. */
export async function changeOwnPasswordAction(
  _prev: FormState,
  formData: FormData,
): Promise<FormState> {
  const viewer = await currentAdmin();
  if (!viewer) redirect("/admin/login/");
  if (viewer.owner) return { error: "The owner's password is set in Vercel, not here." };

  const current = String(formData.get("current") ?? "");
  const next = String(formData.get("password") ?? "");
  const confirm = String(formData.get("confirm") ?? "");
  const problem = passwordProblem(next);
  if (problem) return { error: problem };
  if (next !== confirm) return { error: "The two new passwords don't match." };

  const user = await findUserById(viewer.id);
  if (!user || !(await verifyPassword(current, user.password_hash))) {
    return { error: "Your current password isn't right." };
  }
  try {
    const version = await setPassword(viewer.id, next);
    if (version !== null) await startSession({ id: viewer.id, session_version: version });
  } catch (error) {
    console.error("Changing password failed:", error);
    return { error: "Couldn't save. Please try again." };
  }
  return done("Password changed. You're still signed in here; other devices are signed out.");
}
