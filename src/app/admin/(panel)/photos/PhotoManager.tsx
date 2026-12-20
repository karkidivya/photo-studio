"use client";

import { useRouter } from "next/navigation";
import { useState, useTransition, type ChangeEvent } from "react";
import type { Slot } from "@/lib/slots";
import { deletePhoto, movePhotoToSlot, shiftPhoto, updatePhotoTitle } from "../../actions";

type P = { id: number; slot: string; title: string; width: number; height: number; size: number; src: string };

const MAX_SIDE = 2000;

/** Resize in the browser so phone photos (often 5–10 MB) upload fast and stay small in the database. */
async function shrink(file: File): Promise<{ blob: Blob; width: number; height: number }> {
  const bmp = await createImageBitmap(file, { imageOrientation: "from-image" });
  const k = Math.min(1, MAX_SIDE / Math.max(bmp.width, bmp.height));
  const width = Math.round(bmp.width * k);
  const height = Math.round(bmp.height * k);
  const canvas = document.createElement("canvas");
  canvas.width = width;
  canvas.height = height;
  canvas.getContext("2d")!.drawImage(bmp, 0, 0, width, height);
  bmp.close();
  const encode = (type: string, q: number) => new Promise<Blob | null>((r) => canvas.toBlob(r, type, q));
  let blob = await encode("image/webp", 0.85);
  if (!blob || blob.type !== "image/webp") blob = await encode("image/jpeg", 0.86); // older Safari can't make WebP
  if (!blob) throw new Error("Could not read this photo");
  return { blob, width, height };
}

const kb = (n: number) => (n > 1024 * 1024 ? `${(n / 1024 / 1024).toFixed(1)} MB` : `${Math.round(n / 1024)} KB`);

export default function PhotoManager({ slots, photos, samples }: { slots: Slot[]; photos: P[]; samples: Record<string, string[]> }) {
  const router = useRouter();
  const [busy, setBusy] = useState<Record<string, string>>({});
  const [errors, setErrors] = useState<Record<string, string>>({});
  const [, start] = useTransition();
  const groups = [...new Set(slots.map((s) => s.group))];

  const upload = async (slot: Slot, e: ChangeEvent<HTMLInputElement>) => {
    const files = Array.from(e.target.files ?? []);
    e.target.value = "";
    if (!files.length) return;
    const have = photos.filter((p) => p.slot === slot.id).length;
    const room = slot.max === 1 ? 1 : slot.max - have;
    if (room <= 0) return setErrors((x) => ({ ...x, [slot.id]: `${slot.name} is full. Remove a photo first.` }));
    const list = files.slice(0, room);
    setErrors((x) => ({ ...x, [slot.id]: files.length > room ? `Only ${room} more fit here; the rest were skipped.` : "" }));

    for (let i = 0; i < list.length; i++) {
      setBusy((b) => ({ ...b, [slot.id]: `Uploading ${i + 1} of ${list.length}…` }));
      try {
        const { blob, width, height } = await shrink(list[i]);
        const fd = new FormData();
        fd.append("file", new File([blob], "photo", { type: blob.type }));
        fd.append("slot", slot.id);
        fd.append("width", String(width));
        fd.append("height", String(height));
        fd.append("title", list[i].name.replace(/\.[^.]+$/, "").replace(/[_-]+/g, " ").slice(0, 80));
        const r = await fetch("/api/admin/photos", { method: "POST", body: fd });
        if (!r.ok) {
          const j = await r.json().catch(() => ({}));
          throw new Error(j.error || "Upload failed");
        }
      } catch (err) {
        setErrors((x) => ({ ...x, [slot.id]: err instanceof Error ? err.message : "Upload failed" }));
        break;
      }
    }
    setBusy((b) => ({ ...b, [slot.id]: "" }));
    router.refresh();
  };

  const act = (fn: () => Promise<unknown>) => start(async () => void (await fn()));

  return (
    <div className="mt-8 space-y-12">
      <nav className="no-scrollbar flex gap-2 overflow-x-auto">
        {groups.map((g) => (
          <a key={g} href={`#g-${g}`} className="flex-none rounded-full border border-ink/15 bg-white px-4 py-2 text-[14.5px] hover:border-ink/40">
            {g}
          </a>
        ))}
      </nav>

      {groups.map((g) => (
        <section key={g} id={`g-${g}`} className="scroll-mt-32">
          <h2 className="mb-4 font-display text-[30px]">{g}</h2>
          <div className={g === "Wedding ceremonies" ? "grid gap-4 sm:grid-cols-2 lg:grid-cols-4" : "space-y-4"}>
            {slots
              .filter((s) => s.group === g)
              .map((slot) => {
                const mine = photos.filter((p) => p.slot === slot.id);
                const full = slot.max > 1 && mine.length >= slot.max;
                return (
                  <div key={slot.id} id={slot.id} className="scroll-mt-32 rounded-[8px] border border-ink/10 bg-white p-5">
                    <div className="flex flex-wrap items-start gap-3">
                      <div className="min-w-0 flex-1">
                        <h3 className="text-[17px] font-medium">{slot.name}</h3>
                        <p className="text-[14px] text-ink/55">{slot.hint}</p>
                      </div>
                      <span className="text-[13.5px] text-ink/50">
                        {mine.length}/{slot.max}
                      </span>
                    </div>

                    {mine.length === 0 ? (
                      <div className="mt-4">
                        <p className="mb-2 text-[13.5px] text-ink/50">Showing sample photos:</p>
                        <div className="flex gap-2 opacity-60">
                          {samples[slot.id]?.map((src) => (
                            // eslint-disable-next-line @next/next/no-img-element
                            <img key={src} src={src.replace(/w=\d+/, "w=200")} alt="" className="h-16 w-16 rounded-[3px] object-cover" />
                          ))}
                        </div>
                      </div>
                    ) : (
                      <ul className={`mt-4 grid gap-3 ${slot.max === 1 ? "" : "grid-cols-2 sm:grid-cols-3 lg:grid-cols-6"}`}>
                        {mine.map((p, i) => (
                          <li key={p.id} className="overflow-hidden rounded-[6px] border border-ink/10 bg-ivory">
                            {/* eslint-disable-next-line @next/next/no-img-element */}
                            <img src={p.src} alt={p.title} className="aspect-[4/5] w-full object-cover" loading="lazy" />
                            <div className="space-y-2 p-2">
                              <input
                                id={`title-${p.id}`}
                                defaultValue={p.title}
                                placeholder="Caption"
                                aria-label="Caption"
                                onBlur={(e) => e.target.value !== p.title && act(() => updatePhotoTitle(p.id, e.target.value))}
                                className="w-full rounded-[4px] border border-ink/15 bg-white px-2 py-1.5 text-[16px] outline-none focus:border-sindoor"
                              />
                              <p className="text-[12.5px] text-ink/45">
                                {p.width}×{p.height} · {kb(p.size)}
                              </p>
                              <div className="flex items-center gap-1">
                                {slot.max > 1 && (
                                  <>
                                    <button disabled={i === 0} onClick={() => act(() => shiftPhoto(p.id, -1))} aria-label="Move earlier" className="grid h-9 w-9 place-items-center rounded-full border border-ink/15 disabled:opacity-30">
                                      ←
                                    </button>
                                    <button disabled={i === mine.length - 1} onClick={() => act(() => shiftPhoto(p.id, 1))} aria-label="Move later" className="grid h-9 w-9 place-items-center rounded-full border border-ink/15 disabled:opacity-30">
                                      →
                                    </button>
                                  </>
                                )}
                                <button
                                  onClick={() => confirm("Delete this photo from the website?") && act(() => deletePhoto(p.id))}
                                  className="ml-auto h-9 rounded-full px-3 text-[13.5px] text-ink/50 hover:bg-sindoor/10 hover:text-sindoor"
                                >
                                  Delete
                                </button>
                              </div>
                              <select
                                id={`move-${p.id}`}
                                aria-label="Move to another section"
                                value=""
                                onChange={(e) => {
                                  const to = e.target.value;
                                  if (!to) return;
                                  act(async () => {
                                    const r = await movePhotoToSlot(p.id, to);
                                    if (r.error) setErrors((x) => ({ ...x, [slot.id]: r.error! }));
                                  });
                                }}
                                className="w-full rounded-[4px] border border-ink/15 bg-white px-2 py-1.5 text-[14px]"
                              >
                                <option value="">Move to…</option>
                                {slots
                                  .filter((s) => s.id !== slot.id)
                                  .map((s) => (
                                    <option key={s.id} value={s.id}>
                                      {s.group === "Wedding ceremonies" ? `Ceremony: ${s.name}` : s.name}
                                    </option>
                                  ))}
                              </select>
                            </div>
                          </li>
                        ))}
                      </ul>
                    )}

                    <div className="mt-4 flex flex-wrap items-center gap-3">
                      <label className={`btn !min-h-[44px] !px-5 ${full || busy[slot.id] ? "pointer-events-none bg-ink/10 text-ink/40" : "btn-dark cursor-pointer"}`}>
                        {busy[slot.id] || (slot.max === 1 && mine.length ? "Replace photo" : "Upload photos")}
                        <input
                          id={`up-${slot.id}`}
                          type="file"
                          accept="image/*"
                          multiple={slot.max > 1}
                          className="sr-only"
                          disabled={full || !!busy[slot.id]}
                          onChange={(e) => upload(slot, e)}
                        />
                      </label>
                      {full && <span className="text-[13.5px] text-ink/50">Full — delete or move one to add more.</span>}
                      {errors[slot.id] && (
                        <span role="alert" className="text-[14px] text-sindoor">
                          {errors[slot.id]}
                        </span>
                      )}
                    </div>
                  </div>
                );
              })}
          </div>
        </section>
      ))}
    </div>
  );
}
