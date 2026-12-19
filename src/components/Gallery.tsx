"use client";

import Image from "next/image";
import { useCallback, useEffect, useRef, useState, type PointerEvent } from "react";
import { AnimatePresence, motion, useScroll } from "framer-motion";
import { ids, img, tex, type PhotoKey } from "@/lib/images";
import { Kicker, Reveal } from "./ui";
import LazyCanvas from "./three/LazyCanvas";
import RingScene from "./three/RingScene";



const PHOTOS: { k: PhotoKey; t: string }[] = [
  { k: "bride", t: "Bridal portrait" },
  { k: "handsRed", t: "Sindoor and bangles" },
  { k: "mehendi", t: "Mehendi" },
  { k: "ritual", t: "Kanyadan" },
  { k: "mandap", t: "Reception stage" },
  { k: "saree", t: "Studio portrait" },
  { k: "rings", t: "Mangni rings" },
  { k: "boudha", t: "Boudhanath, Kathmandu" },
  { k: "couple", t: "Pre-wedding" },
  { k: "peaks", t: "Himalayan sunset" },
];

export default function Gallery() {
  const section = useRef<HTMLElement>(null);
  const { scrollYProgress } = useScroll({ target: section, offset: ["start end", "end start"] });
  const spinRef = useRef(0);
  const draggedRef = useRef(false);
  const drag = useRef<{ x: number; on: boolean }>({ x: 0, on: false });
  const [open, setOpen] = useState<number | null>(null);

  const progress = useCallback(() => scrollYProgress.get(), [scrollYProgress]);
  const urls = PHOTOS.map((p) => tex(ids[p.k], 640));

  const down = (e: PointerEvent) => {
    drag.current = { x: e.clientX, on: true };
    draggedRef.current = false;
  };
  const move = (e: PointerEvent) => {
    if (!drag.current.on) return;
    const dx = e.clientX - drag.current.x;
    drag.current.x = e.clientX;
    if (Math.abs(dx) > 2) draggedRef.current = true;
    spinRef.current += dx * 0.06;
  };
  const up = () => {
    drag.current.on = false;
    setTimeout(() => (draggedRef.current = false), 50);
  };

  useEffect(() => {
    if (open === null) return;
    const k = (e: KeyboardEvent) => {
      if (e.key === "Escape") setOpen(null);
      if (e.key === "ArrowRight") setOpen((o) => (o === null ? o : (o + 1) % PHOTOS.length));
      if (e.key === "ArrowLeft") setOpen((o) => (o === null ? o : (o + PHOTOS.length - 1) % PHOTOS.length));
    };
    window.addEventListener("keydown", k);
    return () => window.removeEventListener("keydown", k);
  }, [open]);

  return (
    <section id="gallery" ref={section} className="relative overflow-hidden bg-night py-24 md:py-32">
      <div className="pointer-events-none absolute inset-0 bg-[radial-gradient(60%_50%_at_50%_55%,rgba(179,18,42,.35),transparent_70%)]" />
      <div className="relative mx-auto max-w-[1320px] px-5 text-center md:px-8">
        <Reveal>
          <div className="flex justify-center">
            <Kicker ne="सम्झनाको माला" en="The memory ring" />
          </div>
          <h2 className="mx-auto max-w-[820px] font-display text-[clamp(38px,5vw,68px)] font-medium leading-[1.02] text-ivory">
            Turn the garland of memories
          </h2>
          <p className="mx-auto mt-5 max-w-[540px] text-[17px] text-ivory/65">Drag to spin, scroll to turn, tap any photo to open it.</p>
        </Reveal>
      </div>

      <div
        className="relative h-[min(72vh,640px)] cursor-grab touch-pan-y select-none active:cursor-grabbing"
        onPointerDown={down}
        onPointerMove={move}
        onPointerUp={up}
        onPointerLeave={up}
      >
        <LazyCanvas className="absolute inset-0" dpr={[1, 1.5]} camera={{ position: [0, 0.4, 10.5], fov: 34 }} gl={{ antialias: true, alpha: true }}>
          <RingScene urls={urls} spinRef={spinRef} progress={progress} onOpen={setOpen} draggedRef={draggedRef} />
        </LazyCanvas>
      </div>

      <AnimatePresence>
        {open !== null && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-[60] grid place-items-center bg-night/92 p-5 backdrop-blur"
            onClick={() => setOpen(null)}
            role="dialog"
            aria-modal="true"
            aria-label={PHOTOS[open].t}
          >
            <motion.figure
              key={open}
              initial={{ scale: 0.92, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              className="relative w-full max-w-[880px]"
              onClick={(e) => e.stopPropagation()}
            >
              <div className="relative aspect-[4/3] w-full overflow-hidden rounded-[4px] border border-gold/40">
                <Image src={img(PHOTOS[open].k, 1600)} alt={PHOTOS[open].t} fill sizes="880px" className="object-contain" />
              </div>
              <figcaption className="mt-4 flex items-center justify-between gap-4 text-ivory/80">
                <span className="font-display text-[24px]">{PHOTOS[open].t}</span>
                <span className="flex gap-2">
                  <button className="btn btn-line !min-h-[44px]" onClick={() => setOpen((open + PHOTOS.length - 1) % PHOTOS.length)} aria-label="Previous photo">
                    ←
                  </button>
                  <button className="btn btn-line !min-h-[44px]" onClick={() => setOpen((open + 1) % PHOTOS.length)} aria-label="Next photo">
                    →
                  </button>
                  <button className="btn btn-gold !min-h-[44px]" onClick={() => setOpen(null)}>
                    Close
                  </button>
                </span>
              </figcaption>
            </motion.figure>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  );
}
