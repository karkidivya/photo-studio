import { db, schema } from "@/lib/db";
import { TYPES } from "@/lib/enquiry-types";

const clip = (v: unknown, n: number) => (typeof v === "string" ? v.trim().slice(0, n) : "");

/** Public: the contact form posts here so every enquiry lands in the admin inbox. */
export async function POST(req: Request) {
  let body: Record<string, unknown>;
  try {
    body = await req.json();
  } catch {
    return Response.json({ error: "Invalid request" }, { status: 400 });
  }
  // bots fill the hidden "website" field; pretend it worked
  if (clip(body.website, 200)) return Response.json({ ok: true });

  const name = clip(body.name, 120);
  const phone = clip(body.phone, 40);
  if (!name || !phone) return Response.json({ error: "Name and phone are required" }, { status: 400 });
  const type = (TYPES as readonly string[]).includes(String(body.type)) ? String(body.type) : TYPES[0];

  await db()
    .insert(schema.enquiries)
    .values({
      type,
      name,
      phone,
      date: clip(body.date, 80) || null,
      venue: clip(body.venue, 160) || null,
      message: clip(body.message, 4000) || null,
    });
  return Response.json({ ok: true });
}
