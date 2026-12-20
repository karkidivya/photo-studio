"use client";

import Image from "next/image";
import { motion, useMotionValue, useSpring, useTransform } from "framer-motion";
import type { MouseEvent } from "react";
import { usePhotos } from "./site-data";
import { Kicker, Reveal } from "./ui";

const RIBBON = ["Bibaha", "Mangni", "Mehendi", "Haldi", "Janti", "Bratabandha", "Pasni", "Pre-wedding", "Photo frames", "Wholesale", "Music videos", "Reels"];

const SERVICES: { ne: string; t: string; d: string; href: string }[] = [
  { ne: "विवाह फोटोग्राफी", t: "Wedding photography", d: "Every ritual from Mangni to Bidaai, photographed by a team that knows Nepali weddings.", href: "#weddings" },
  { ne: "फोटो फ्रेम", t: "Photo framing", d: "Print and frame any photo. Choose the moulding, mat and size in our 3D studio.", href: "#frames" },
  { ne: "थोक बिक्री", t: "Frame wholesale", d: "Ready-made frames and moulding in bulk for shops, studios, schools and offices.", href: "#wholesale" },
  { ne: "प्रोडक्सन हाउस", t: "Production house", d: "Wedding films, music videos, ads and reels — planned, shot and edited in-house.", href: "#production" },
];

function TiltCard({ s, i, src }: { s: (typeof SERVICES)[number]; i: number; src: string }) {
  const mx = useMotionValue(0);
  const my = useMotionValue(0);
  const rx = useSpring(useTransform(my, [-0.5, 0.5], [8, -8]), { stiffness: 200, damping: 20 });
  const ry = useSpring(useTransform(mx, [-0.5, 0.5], [-10, 10]), { stiffness: 200, damping: 20 });
  const move = (e: MouseEvent<HTMLAnchorElement>) => {
    const r = e.currentTarget.getBoundingClientRect();
    mx.set((e.clientX - r.left) / r.width - 0.5);
    my.set((e.clientY - r.top) / r.height - 0.5);
  };
  return (
    <Reveal delay={i * 0.08} style={{ perspective: 900 }}>
      <motion.a
        href={s.href}
        onMouseMove={move}
        onMouseLeave={() => {
          mx.set(0);
          my.set(0);
        }}
        style={{ rotateX: rx, rotateY: ry, transformStyle: "preserve-3d" }}
        className="group relative block aspect-[3/4] overflow-hidden rounded-[4px] bg-wine"
      >
        <Image src={src} alt="" fill sizes="(max-width: 768px) 100vw, 25vw" className="object-cover transition duration-700 group-hover:scale-105" />
        <div className="absolute inset-0 bg-gradient-to-t from-night via-night/40 to-transparent" />
        <div className="absolute inset-3 rounded-[2px] border border-gold/40" style={{ transform: "translateZ(30px)" }} />
        <div className="absolute inset-x-0 bottom-0 p-6" style={{ transform: "translateZ(50px)" }}>
          <p className="font-deva text-[15px] text-gold-soft">{s.ne}</p>
          <h3 className="mt-1 font-display text-[30px] leading-tight text-ivory">{s.t}</h3>
          <p className="mt-2 text-[15px] leading-relaxed text-ivory/75">{s.d}</p>
        </div>
      </motion.a>
    </Reveal>
  );
}

export default function Services() {
  const photos = usePhotos("services");
  return (
    <>
      <div className="dhaka" />
      <div className="overflow-hidden border-b border-gold/15 bg-sindoor-deep py-4">
        <div className="marquee flex w-max gap-10 whitespace-nowrap font-display text-[24px] italic text-gold-soft">
          {[...RIBBON, ...RIBBON].map((r, i) => (
            <span key={i} className="flex items-center gap-10">
              {r} <span className="text-marigold not-italic">✦</span>
            </span>
          ))}
        </div>
      </div>
      <section className="bg-ivory px-5 py-24 text-ink md:px-8 md:py-32">
        <div className="mx-auto max-w-[1320px]">
          <div className="grid gap-8 md:grid-cols-[1fr_1fr] md:items-end">
            <Reveal>
              <Kicker ne="हाम्रो सेवा" en="What we do" light />
              <h2 className="font-display text-[clamp(38px,5vw,68px)] font-medium leading-[1.02]">
                One studio for the photos, the frames and the film
              </h2>
            </Reveal>
            <Reveal delay={0.1}>
              <p className="max-w-[460px] text-[17px] leading-relaxed text-ink/70 md:justify-self-end">
                We shoot your wedding, print and frame the best moments in our own workshop, supply frames to businesses across Nepal, and
                produce films for couples, artists and brands.
              </p>
            </Reveal>
          </div>
          <div className="mt-14 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
            {SERVICES.map((s, i) => (
              <TiltCard key={s.t} s={s} i={i} src={photos[i]?.src ?? photos[0].src} />
            ))}
          </div>
        </div>
      </section>
    </>
  );
}
