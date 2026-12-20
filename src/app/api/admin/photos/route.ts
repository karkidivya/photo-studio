import { and, count, eq, max } from "drizzle-orm";
import { db, schema } from "@/lib/db";
import { isAdmin } from "@/lib/auth";
import { slotById } from "@/lib/slots";

const TYPES = ["image/jpeg", "image/webp", "image/png"];
const MAX_BYTES = 4 * 1024 * 1024;

/** Admin: upload one photo into a site section. The browser resizes it first. */
export async function POST(req: Request) {
  if (!(await isAdmin())) return Response.json({ error: "Please log in again" }, { status: 401 });

  const form = await req.formData();
  const file = form.get("file");
  const slot = slotById(String(form.get("slot")));
  const width = Number(form.get("width"));
  const height = Number(form.get("height"));
  const title = String(form.get("title") ?? "").slice(0, 120);

  if (!slot) return Response.json({ error: "Unknown section" }, { status: 400 });
  if (!(file instanceof File) || !TYPES.includes(file.type)) return Response.json({ error: "Please upload a JPG, PNG or WebP photo" }, { status: 400 });
  if (file.size > MAX_BYTES) return Response.json({ error: "Photo is too large (max 4 MB after resizing)" }, { status: 400 });
  if (!(width > 0 && height > 0)) return Response.json({ error: "Missing photo size" }, { status: 400 });

  const d = db();
  const [{ n }] = await d.select({ n: count() }).from(schema.photos).where(eq(schema.photos.slot, slot.id));
  if (slot.max === 1 && n > 0) {
    // single-photo sections: the new photo replaces the old one
    await d.delete(schema.photos).where(eq(schema.photos.slot, slot.id));
  } else if (n >= slot.max) {
    return Response.json({ error: `${slot.name} is full (${slot.max} photos). Remove one first.` }, { status: 400 });
  }
  const [{ top }] = await d.select({ top: max(schema.photos.position) }).from(schema.photos).where(and(eq(schema.photos.slot, slot.id)));

  const [row] = await d
    .insert(schema.photos)
    .values({
      slot: slot.id,
      position: (top ?? -1) + 1,
      title,
      mime: file.type,
      width: Math.round(width),
      height: Math.round(height),
      size: file.size,
      data: Buffer.from(await file.arrayBuffer()),
    })
    .returning({ id: schema.photos.id });
  return Response.json({ ok: true, id: row.id });
}
