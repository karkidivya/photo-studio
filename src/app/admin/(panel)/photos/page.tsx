import { asc } from "drizzle-orm";
import { db, schema } from "@/lib/db";
import { mediaUrl } from "@/lib/load-site";
import { SLOTS } from "@/lib/slots";
import { DEFAULT_PHOTOS } from "@/lib/images";
import PhotoManager from "./PhotoManager";

export default async function Photos() {
  const rows = await db()
    .select({
      id: schema.photos.id,
      slot: schema.photos.slot,
      title: schema.photos.title,
      width: schema.photos.width,
      height: schema.photos.height,
      size: schema.photos.size,
      createdAt: schema.photos.createdAt,
    })
    .from(schema.photos)
    .orderBy(asc(schema.photos.slot), asc(schema.photos.position), asc(schema.photos.id));

  const photos = rows.map((r) => ({ id: r.id, slot: r.slot, title: r.title, width: r.width, height: r.height, size: r.size, src: mediaUrl(r) }));
  const samples = Object.fromEntries(SLOTS.map((s) => [s.id, (DEFAULT_PHOTOS[s.id] ?? []).slice(0, 4).map((p) => p.src)]));

  return (
    <div>
      <h1 className="font-display text-[40px] leading-tight">Photos</h1>
      <p className="mt-1 max-w-[680px] text-[15px] text-ink/60">
        Upload the studio&apos;s own photos into each part of the website. A section shows sample photos until you upload your own. Big
        photos are resized automatically before uploading.
      </p>
      <PhotoManager slots={SLOTS} photos={photos} samples={samples} />
    </div>
  );
}
