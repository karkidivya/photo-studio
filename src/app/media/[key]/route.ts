import { eq } from "drizzle-orm";
import { db, schema } from "@/lib/db";

// Serves photos uploaded in the admin. The URL carries the upload time
// (/media/12-lx8k2a), so a replaced photo gets a new URL and this one can be cached forever.
export async function GET(_req: Request, { params }: { params: Promise<{ key: string }> }) {
  const { key } = await params;
  const id = Number(key.split("-")[0]);
  if (!Number.isInteger(id) || id <= 0) return new Response("Not found", { status: 404 });

  const [row] = await db()
    .select({ mime: schema.photos.mime, data: schema.photos.data })
    .from(schema.photos)
    .where(eq(schema.photos.id, id))
    .limit(1);
  if (!row) return new Response("Not found", { status: 404 });

  return new Response(new Uint8Array(row.data), {
    headers: {
      "Content-Type": row.mime,
      "Cache-Control": "public, max-age=31536000, immutable",
      "Access-Control-Allow-Origin": "*",
    },
  });
}
