"use client";

import Image from "next/image";
import { useRef } from "react";
import { motion, useScroll, useTransform } from "framer-motion";
import { usePhotos } from "./site-data";
import { Kicker, Reveal } from "./ui";
import { EnquiryLink } from "./enquiry";

const SUPPLY = [
  ["Ready-made frames", "Standard photo sizes from 4×6 to 24×36, boxed and ready to sell."],
  ["Moulding by the length", "Gold, wood, lacquer, black and white profiles for your own workshop."],
  ["Custom-cut frames", "Your sizes and finishes, cut and joined to order."],
  ["Certificate & award frames", "One consistent style for schools, offices and events."],
  ["Collage & family frames", "Multi-photo frames that sell well for gifts and festivals."],
  ["Wall & table frames", "Stands, hangers and glass fitted, ready for display."],
];

const WHO = ["Retail & gift shops", "Photo studios", "Schools & colleges", "Offices & institutions", "Event planners", "Hotels & restaurants"];

export default function Wholesale() {
  const [back, front] = usePhotos("wholesale");
  const ref = useRef<HTMLElement>(null);
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start end", "end start"] });
  const y1 = useTransform(scrollYProgress, [0, 1], [80, -80]);
  const y2 = useTransform(scrollYProgress, [0, 1], [-40, 60]);
  const r = useTransform(scrollYProgress, [0, 1], [-6, 4]);

  return (
    <section id="wholesale" ref={ref} className="relative overflow-hidden bg-sindoor-deep px-5 py-24 md:px-8 md:py-32">
      <div className="pointer-events-none absolute inset-0 bg-[radial-gradient(70%_60%_at_85%_20%,rgba(242,159,27,.25),transparent_60%)]" />
      <div className="relative mx-auto grid max-w-[1320px] gap-14 lg:grid-cols-[1fr_1fr] lg:items-center">
        <div>
          <Reveal>
            <Kicker ne="थोक बिक्री" en="Wholesale" />
            <h2 className="font-display text-[clamp(38px,5vw,68px)] font-medium leading-[1.02] text-ivory">
              Frames in bulk for shops, studios and businesses across Nepal
            </h2>
            <p className="mt-6 max-w-[520px] text-[17px] leading-relaxed text-ivory/75">
              Tell us the styles, sizes and quantities you need. We send a wholesale price list and can deliver to your shop.
            </p>
          </Reveal>
          <div className="mt-10 grid gap-px overflow-hidden rounded-[4px] bg-gold/25 sm:grid-cols-2">
            {SUPPLY.map(([t, d], i) => (
              <Reveal key={t} delay={i * 0.05} className="bg-sindoor-deep p-6">
                <p className="font-display text-[24px] leading-tight text-gold-soft">{t}</p>
                <p className="mt-1.5 text-[15px] text-ivory/70">{d}</p>
              </Reveal>
            ))}
          </div>
          <Reveal className="mt-10 flex flex-wrap gap-3">
            <EnquiryLink type="Wholesale frames" className="btn btn-gold">
              Request the wholesale price list
            </EnquiryLink>
          </Reveal>
        </div>

        <div className="relative h-[560px] max-sm:h-[440px]" style={{ perspective: 1200 }}>
          <motion.div style={{ y: y1, rotate: r }} className="absolute left-0 top-6 w-[62%] overflow-hidden rounded-[3px] border-[10px] border-[#c99a43] shadow-2xl">
            <div className="relative aspect-[4/5]">
              <Image src={back.src} alt={back.title || "Photo frames"} fill sizes="40vw" className="object-cover" />
            </div>
          </motion.div>
          <motion.div style={{ y: y2 }} className="absolute bottom-0 right-0 w-[55%] overflow-hidden rounded-[3px] border-[14px] border-[#3a2114] shadow-2xl">
            <div className="relative aspect-[4/5] border-[10px] border-[#efe3cb]">
              <Image src={front.src} alt={front.title || "Printed photos ready to frame"} fill sizes="35vw" className="object-cover" />
            </div>
          </motion.div>
        </div>
      </div>

      <div className="relative mx-auto mt-20 max-w-[1320px]">
        <p className="mb-5 text-[15px] text-ivory/60">We supply</p>
        <div className="flex flex-wrap gap-3">
          {WHO.map((w) => (
            <span key={w} className="rounded-full border border-gold/40 px-5 py-2.5 font-display text-[20px] text-ivory">
              {w}
            </span>
          ))}
        </div>
      </div>
    </section>
  );
}
