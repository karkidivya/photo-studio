"use client";

import dynamic from "next/dynamic";
import { useRef } from "react";
import { motion, useScroll, useTransform } from "framer-motion";
import { usePhotos, useSite } from "./site-data";

const HeroScene = dynamic(() => import("./three/HeroScene"), { ssr: false });

const words = ["Your", "wedding,", "captured", "in", "light", "and", "framed", "in", "gold."];

export default function Hero() {
  const site = useSite();
  const heroPhotos = usePhotos("hero").map((p) => p.tex);
  const ref = useRef<HTMLElement>(null);
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start start", "end start"] });
  const fade = useTransform(scrollYProgress, [0, 0.8], [1, 0]);
  const lift = useTransform(scrollYProgress, [0, 1], [0, -120]);

  return (
    <section
      id="top"
      ref={ref}
      className="relative min-h-[100svh] overflow-hidden bg-[radial-gradient(120%_90%_at_75%_40%,#4a0f1a_0%,#22070d_45%,#0f0608_80%)]"
    >
      <div className="absolute inset-x-0 top-0 h-[60svh] lg:inset-0 lg:h-auto">
        <HeroScene eventSource={ref} urls={heroPhotos} />
      </div>
      {/* legibility veil on the text side */}
      <div className="pointer-events-none absolute inset-0 bg-[linear-gradient(90deg,rgba(15,6,8,.85)_0%,rgba(15,6,8,.45)_42%,transparent_65%)] max-lg:bg-[linear-gradient(0deg,rgba(15,6,8,.95)_0%,rgba(15,6,8,.75)_40%,transparent_55%)]" />

      <motion.div
        style={{ opacity: fade, y: lift }}
        className="relative z-10 mx-auto flex min-h-[100svh] max-w-[1320px] flex-col justify-end px-5 pb-16 pt-[54svh] md:px-8 lg:justify-center lg:pb-10 lg:pt-32"
      >
        <div className="max-w-[640px]">
          <motion.p
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.2 }}
            className="mb-6 flex flex-wrap items-center gap-3 text-gold-soft"
          >
            <span className="font-deva text-[22px]">शुभ विवाह</span>
            <span className="h-px w-10 bg-gold/60" />
            <span className="font-display text-[20px] italic">{site.name}</span>
          </motion.p>
          <h1 className="font-display text-[clamp(44px,6.6vw,92px)] font-medium leading-[0.98] text-ivory">
            {words.map((w, i) => (
              <motion.span
                key={i}
                initial={{ opacity: 0, y: 40, rotateX: -60 }}
                animate={{ opacity: 1, y: 0, rotateX: 0 }}
                transition={{ duration: 0.9, delay: 0.35 + i * 0.07, ease: [0.2, 0.7, 0.2, 1] }}
                className={`mr-[0.22em] inline-block origin-bottom ${w === "gold." ? "gold-text italic" : ""}`}
              >
                {w}
              </motion.span>
            ))}
          </h1>
          <motion.p
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 1, delay: 1.1 }}
            className="mt-7 max-w-[520px] text-[17.5px] leading-relaxed text-ivory/75"
          >
            Nepali wedding photography and films, handmade frames for every photo, wholesale frame supply for shops and studios — all
            from one studio.
          </motion.p>
          <motion.div
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 1.3 }}
            className="mt-9 flex flex-wrap gap-3"
          >
            <a href="#contact" className="btn btn-gold">
              Book your wedding date
            </a>
            <a href="#frames" className="btn btn-line">
              Design a frame in 3D
            </a>
          </motion.div>
          <motion.a
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 1.6 }}
            href={site.tiktok}
            target="_blank"
            rel="noopener"
            className="mt-8 inline-flex items-center gap-2 text-[14.5px] text-ivory/60 transition hover:text-gold-soft"
          >
            <TikTokIcon className="h-4 w-4" /> Watch our weddings on TikTok {site.tiktokHandle}
          </motion.a>
        </div>
      </motion.div>

      <div className="pointer-events-none absolute bottom-6 left-1/2 z-10 hidden -translate-x-1/2 flex-col items-center gap-2 text-[12.5px] text-ivory/50 lg:flex">
        Scroll
        <span className="h-10 w-px animate-pulse bg-gradient-to-b from-gold to-transparent" />
      </div>
    </section>
  );
}

export function TikTokIcon({ className = "" }: { className?: string }) {
  return (
    <svg viewBox="0 0 24 24" className={className} fill="currentColor" aria-hidden="true">
      <path d="M16.6 3c.4 2.2 1.8 3.7 4 3.9v3.1a7.3 7.3 0 0 1-4-1.2v6.3a5.9 5.9 0 1 1-5.9-5.9c.3 0 .6 0 .9.1v3.2a2.8 2.8 0 1 0 1.9 2.6V3h3.1Z" />
    </svg>
  );
}
