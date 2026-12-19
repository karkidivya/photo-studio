"use client";

import Image from "next/image";
import { useRef } from "react";
import { motion, useScroll, useTransform } from "framer-motion";
import { img, pexelsCeremony, type PhotoKey } from "@/lib/images";
import { Kicker, Reveal } from "./ui";

const RITES: { k: PhotoKey | "ceremony"; ne: string; t: string; d: string }[] = [
  { k: "rings", ne: "मगनी", t: "Mangni", d: "The engagement: rings, tika and the first family portraits." },
  { k: "mehendi", ne: "मेहेन्दी", t: "Mehendi", d: "Close-ups of henna, laughter and the bride's hands." },
  { k: "marigoldField", ne: "हल्दी", t: "Haldi", d: "Turmeric, marigolds and candid colour from the morning." },
  { k: "ceremony", ne: "घरको पूजा", t: "Puja at home", d: "Blessings and rituals with family before the big day." },
  { k: "ritual", ne: "कन्यादान", t: "Bibaha & Kanyadan", d: "The sacred fire, the vows and every hand that gives a blessing." },
  { k: "handsRed", ne: "सिन्दूर र पोते", t: "Sindoor & Pote", d: "The moment that seals it — framed exactly as it happened." },
  { k: "walk", ne: "बिदाइ", t: "Bidaai", d: "The farewell: tender, emotional, unrepeatable." },
  { k: "mandap", ne: "रिसेप्सन", t: "Reception", d: "Stage, lights, first dance and every guest who came." },
];

const DELIVER = [
  ["Edited photos", "Colour-graded, high resolution, delivered online"],
  ["Wedding album", "Hand-bound premium album printed in our studio"],
  ["Framed portraits", "Your favourite moments framed in gold or wood"],
  ["Cinematic film", "Highlight film plus full-length ceremony video"],
];

export default function Weddings() {
  const track = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({ target: track, offset: ["start start", "end end"] });
  const x = useTransform(scrollYProgress, [0, 1], ["0%", "-72%"]);

  return (
    <section id="weddings" className="relative bg-wine">
      <div className="mx-auto max-w-[1320px] px-5 pt-24 md:px-8 md:pt-32">
        <div className="grid gap-10 lg:grid-cols-[1.1fr_.9fr] lg:items-end">
          <Reveal>
            <Kicker ne="विवाह" en="Weddings" />
            <h2 className="font-display text-[clamp(38px,5vw,68px)] font-medium leading-[1.02] text-ivory">
              Every rite of a Nepali wedding, told as one story
            </h2>
          </Reveal>
          <Reveal delay={0.1}>
            <p className="text-[17px] leading-relaxed text-ivory/70">
              From the Mangni to the Bidaai, our photographers and videographers follow every ceremony — the rituals your grandparents
              will look for, and the candid moments you will treasure. Scroll through the days we cover.
            </p>
          </Reveal>
        </div>
      </div>

      {/* sticky horizontal scroll through the ceremonies */}
      <div ref={track} className="relative h-[360vh] max-md:h-auto">
        <div className="sticky top-0 flex h-[100svh] items-center overflow-hidden max-md:static max-md:h-auto max-md:py-12">
          <motion.div style={{ x }} className="flex gap-6 pl-[max(5vw,20px)] pr-[10vw] max-md:!transform-none max-md:snap-x max-md:snap-mandatory max-md:overflow-x-auto max-md:pr-5 no-scrollbar">
            {RITES.map((r, i) => (
              <article
                key={r.t}
                className={`group relative w-[min(78vw,400px)] flex-none snap-start overflow-hidden rounded-[4px] ${i % 2 ? "md:mt-24" : ""}`}
              >
                <div className="relative aspect-[4/5]">
                  <Image
                    src={r.k === "ceremony" ? pexelsCeremony : img(r.k, 900)}
                    alt={`${r.t} ceremony`}
                    fill
                    sizes="400px"
                    className="object-cover transition duration-[1.2s] group-hover:scale-105"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-night/95 via-night/20 to-transparent" />
                  <span className="absolute right-4 top-3 font-display text-[64px] leading-none text-gold-soft/30">{String(i + 1).padStart(2, "0")}</span>
                </div>
                <div className="absolute inset-x-0 bottom-0 p-6">
                  <p className="font-deva text-[19px] text-gold-soft">{r.ne}</p>
                  <h3 className="font-display text-[34px] leading-tight text-ivory">{r.t}</h3>
                  <p className="mt-1 text-[15px] text-ivory/75">{r.d}</p>
                </div>
              </article>
            ))}
          </motion.div>
        </div>
      </div>

      <div className="mx-auto max-w-[1320px] px-5 pb-24 md:px-8 md:pb-32">
        <Reveal>
          <h3 className="mb-8 font-display text-[34px] text-gold-soft">What you take home</h3>
        </Reveal>
        <div className="grid gap-px overflow-hidden rounded-[4px] border border-gold/20 bg-gold/20 sm:grid-cols-2 lg:grid-cols-4">
          {DELIVER.map(([t, d], i) => (
            <Reveal key={t} delay={i * 0.06} className="bg-wine p-7">
              <p className="font-display text-[26px] text-ivory">{t}</p>
              <p className="mt-2 text-[15px] text-ivory/65">{d}</p>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
