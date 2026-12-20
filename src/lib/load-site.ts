import "server-only";
import { connection } from "next/server";
import { asc } from "drizzle-orm";
import { db, schema } from "./db";
import { DEFAULT_SETTINGS, SETTING_FIELDS, type SiteSettings } from "./site";
import { DEFAULT_PHOTOS, type Photo } from "./images";
import { SLOTS } from "./slots";

export type SiteData = { settings: SiteSettings; photos: Record<string, Photo[]> };

export const mediaUrl = (p: { id: number; createdAt: Date }) => `/media/${p.id}-${p.createdAt.getTime().toString(36)}`;

/** Settings and photos for the public site. Falls back to defaults if the database is unreachable. */
export async function loadSite(): Promise<SiteData> {
  await connection(); // render per request so admin changes show immediately
  const settings: SiteSettings = { ...DEFAULT_SETTINGS };
  const photos: Record<string, Photo[]> = { ...DEFAULT_PHOTOS };
  try {
    const d = db();
    const [rows, pics] = await Promise.all([
      d.select().from(schema.settings),
      d
        .select({ id: schema.photos.id, slot: schema.photos.slot, title: schema.photos.title, createdAt: schema.photos.createdAt })
        .from(schema.photos)
        .orderBy(asc(schema.photos.slot), asc(schema.photos.position), asc(schema.photos.id)),
    ]);
    const keys = new Set<string>(SETTING_FIELDS.map((f) => f.key));
    for (const r of rows) if (keys.has(r.key)) settings[r.key as keyof SiteSettings] = r.value;

    const bySlot: Record<string, Photo[]> = {};
    for (const p of pics) {
      const url = mediaUrl(p);
      (bySlot[p.slot] ??= []).push({ src: url, tex: url, title: p.title });
    }
    for (const s of SLOTS) {
      const up = bySlot[s.id];
      if (!up?.length) continue;
      // fixed-size sections keep sample photos in any places not yet filled
      const fixed = s.id === "hero" || s.id === "services" || s.id === "wholesale";
      photos[s.id] = fixed ? [...up, ...(DEFAULT_PHOTOS[s.id] ?? []).slice(up.length)].slice(0, s.max) : up.slice(0, s.max);
    }
  } catch (e) {
    console.error("loadSite: using defaults", e instanceof Error ? e.message : e);
  }
  return { settings, photos };
}
