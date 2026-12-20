"use server";

import { revalidatePath } from "next/cache";
import { redirect } from "next/navigation";
import { and, asc, count, eq, gt, lt, desc, max } from "drizzle-orm";
import { db, schema } from "@/lib/db";
import { checkPassword, endSession, requireAdmin, startSession } from "@/lib/auth";
import { slotById } from "@/lib/slots";
import { STATUSES } from "@/lib/enquiry-types";
import { SETTING_FIELDS } from "@/lib/site";

function refresh() {
  revalidatePath("/admin", "layout");
  revalidatePath("/");
}

/* ---------- login ---------- */

export async function login(_prev: { error?: string } | undefined, form: FormData) {
  const pw = String(form.get("password") ?? "");
  if (!(await checkPassword(pw))) {
    await new Promise((r) => setTimeout(r, 700)); // slow down guessing
    return { error: "That password is not right." };
  }
  await startSession();
  redirect("/admin");
}

export async function logout() {
  await endSession();
  redirect("/admin/login");
}

/* ---------- enquiries ---------- */

export async function setEnquiryStatus(id: number, status: string) {
  await requireAdmin();
  if (!STATUSES.some((s) => s.id === status)) return;
  await db().update(schema.enquiries).set({ status }).where(eq(schema.enquiries.id, id));
  refresh();
}

export async function saveEnquiryNotes(id: number, form: FormData) {
  await requireAdmin();
  const notes = String(form.get("notes") ?? "").slice(0, 4000);
  await db().update(schema.enquiries).set({ notes: notes || null }).where(eq(schema.enquiries.id, id));
  refresh();
}

export async function deleteEnquiry(id: number) {
  await requireAdmin();
  await db().delete(schema.enquiries).where(eq(schema.enquiries.id, id));
  refresh();
}

/* ---------- photos ---------- */

export async function updatePhotoTitle(id: number, title: string) {
  await requireAdmin();
  await db().update(schema.photos).set({ title: title.slice(0, 120) }).where(eq(schema.photos.id, id));
  refresh();
}

export async function movePhotoToSlot(id: number, slotId: string): Promise<{ error?: string }> {
  await requireAdmin();
  const slot = slotById(slotId);
  if (!slot) return { error: "Unknown section" };
  const d = db();
  const [{ n }] = await d.select({ n: count() }).from(schema.photos).where(eq(schema.photos.slot, slot.id));
  if (slot.max === 1 && n > 0) await d.delete(schema.photos).where(eq(schema.photos.slot, slot.id));
  else if (n >= slot.max) return { error: `${slot.name} is full (${slot.max} photos). Remove one first.` };
  const [{ top }] = await d.select({ top: max(schema.photos.position) }).from(schema.photos).where(eq(schema.photos.slot, slot.id));
  await d.update(schema.photos).set({ slot: slot.id, position: (top ?? -1) + 1 }).where(eq(schema.photos.id, id));
  refresh();
  return {};
}

export async function shiftPhoto(id: number, dir: -1 | 1) {
  await requireAdmin();
  const d = db();
  const [p] = await d.select({ slot: schema.photos.slot, position: schema.photos.position }).from(schema.photos).where(eq(schema.photos.id, id));
  if (!p) return;
  const [other] = await d
    .select({ id: schema.photos.id, position: schema.photos.position })
    .from(schema.photos)
    .where(and(eq(schema.photos.slot, p.slot), dir < 0 ? lt(schema.photos.position, p.position) : gt(schema.photos.position, p.position)))
    .orderBy(dir < 0 ? desc(schema.photos.position) : asc(schema.photos.position))
    .limit(1);
  if (!other) return;
  await d.update(schema.photos).set({ position: other.position }).where(eq(schema.photos.id, id));
  await d.update(schema.photos).set({ position: p.position }).where(eq(schema.photos.id, other.id));
  refresh();
}

export async function deletePhoto(id: number) {
  await requireAdmin();
  await db().delete(schema.photos).where(eq(schema.photos.id, id));
  refresh();
}

/* ---------- studio details ---------- */

export async function saveSettings(_prev: { ok?: boolean; error?: string } | undefined, form: FormData) {
  await requireAdmin();
  const d = db();
  for (const f of SETTING_FIELDS) {
    const value = String(form.get(f.key) ?? "").trim().slice(0, 500);
    if ((f.key === "facebook" || f.key === "instagram" || f.key === "youtube" || f.key === "tiktok" || f.key === "mapUrl") && value && !/^https?:\/\//.test(value)) {
      return { error: `${f.label} must start with https://` };
    }
    await d
      .insert(schema.settings)
      .values({ key: f.key, value })
      .onConflictDoUpdate({ target: schema.settings.key, set: { value } });
  }
  refresh();
  return { ok: true };
}
