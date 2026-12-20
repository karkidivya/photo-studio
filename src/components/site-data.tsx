"use client";

import { createContext, useContext, useMemo, type ReactNode } from "react";
import { makeSite, type Site } from "@/lib/site";
import type { SiteData } from "@/lib/load-site";
import { DEFAULT_PHOTOS, type Photo } from "@/lib/images";

const Ctx = createContext<{ site: Site; photos: Record<string, Photo[]> } | null>(null);

export function SiteDataProvider({ data, children }: { data: SiteData; children: ReactNode }) {
  const value = useMemo(() => ({ site: makeSite(data.settings), photos: data.photos }), [data]);
  return <Ctx.Provider value={value}>{children}</Ctx.Provider>;
}

function use() {
  const c = useContext(Ctx);
  if (!c) throw new Error("SiteDataProvider is missing");
  return c;
}

export const useSite = () => use().site;
export const usePhotos = (slot: string): Photo[] => use().photos[slot] ?? DEFAULT_PHOTOS[slot] ?? [];
/** First photo of a slot, from the full map (for loops). */
export function usePhotoMap() {
  const photos = use().photos;
  return (slot: string): Photo | undefined => (photos[slot] ?? DEFAULT_PHOTOS[slot])?.[0];
}
