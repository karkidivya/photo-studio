"use client";

import Image from "next/image";
import { useRef } from "react";
import { motion, useScroll, useTransform } from "framer-motion";
import { img, type PhotoKey } from "@/lib/images";
import { site } from "@/lib/site";
import { Kicker, Reveal } from "./ui";
import { EnquiryLink } from "./enquiry";
import { TikTokIcon } from "./Hero";

const STRIP: PhotoKey[] = ["bouquet", "mandap", "himalaya", "walk", "camera", "saree", "boudha", "projector", "couple", "clapper", "peaks", "sareeTwo"];

const WORK = [
  ["Wedding films", "Cinematic highlights and full ceremony films, with drone and multi-camera coverage."],
  ["Music videos", "Story-led videos for Nepali artists — concept, locations, shoot and grade."],
  ["Ads & brand films", "Commercials and product films for businesses, made for TV and social."],
  ["Reels & TikTok", "Vertical short-form content, shot and edited to stop the scroll."],
];

const STEPS = [
  ["Idea", "Concept, script and shot list"],
  ["Shoot", "Crew, cameras, lights and locations"],
  ["Edit", "Cut, colour grade, music and titles"],
  ["Deliver", "Sized for TV, YouTube, TikTok and Reels"],
];

function Frame({ k }: { k: PhotoKey }) {
  return (
    <div className="relative flex-none bg-[#0b0405] px-2 py-6">
      <div className="absolute inset-x-0 top-1.5 h-3 bg-[repeating-linear-gradient(90deg,transparent_0_10px,#2a1418_10px_22px)]" />
      <div className="absolute inset-x-0 bottom-1.5 h-3 bg-[repeating-linear-gradient(90deg,transparent_0_10px,#2a1418_10px_22px)]" />
      <div className="relative h-[200px] w-[300px] overflow-hidden md:h-[240px] md:w-[360px]">
        <Image src={img(k, 720)} alt="" fill sizes="360px" className="object-cover" />
      </div>
    </div>
  );
}

export default function Production() {
  const ref = useRef<HTMLElement>(null);
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start end", "end start"] });
  const a = useTransform(scrollYProgress, [0, 1], ["0%", "-35%"]);
  const b = useTransform(scrollYProgress, [0, 1], ["-35%", "0%"]);

  return (
    <section id="production" ref={ref} className="relative overflow-hidden bg-[#0b0405] py-24 md:py-32">
      <div className="mx-auto grid max-w-[1320px] gap-10 px-5 md:px-8 lg:grid-cols-[1.1fr_.9fr] lg:items-end">
        <Reveal>
          <Kicker ne="प्रोडक्सन हाउस" en="Production house" />
          <h2 className="font-display text-[clamp(38px,5vw,68px)] font-medium leading-[1.02] text-ivory">
            Films, music videos and reels, from idea to final cut
          </h2>
        </Reveal>
        <Reveal delay={0.1}>
          <p className="text-[17px] leading-relaxed text-ivory/70">
            Our production team plans, shoots and edits video for couples, musicians, brands and creators — cameras, lighting, drone and
            editing all in-house.
          </p>
        </Reveal>
      </div>

      <div className="mt-16 -rotate-2 space-y-3" aria-hidden="true">
        <motion.div style={{ x: a }} className="flex w-max gap-0">
          {STRIP.map((k, i) => (
            <Frame key={i} k={k} />
          ))}
        </motion.div>
        <motion.div style={{ x: b }} className="flex w-max gap-0 opacity-70">
          {[...STRIP].reverse().map((k, i) => (
            <Frame key={i} k={k} />
          ))}
        </motion.div>
      </div>

      <div className="mx-auto mt-20 max-w-[1320px] px-5 md:px-8">
        <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
          {WORK.map(([t, d], i) => (
            <Reveal key={t} delay={i * 0.06} className="rounded-[4px] border border-gold/20 bg-wine/60 p-7">
              <p className="font-display text-[28px] leading-tight text-gold-soft">{t}</p>
              <p className="mt-2 text-[15px] text-ivory/70">{d}</p>
            </Reveal>
          ))}
        </div>

        <div className="mt-16 grid grid-cols-2 gap-y-10 md:grid-cols-4">
          {STEPS.map(([t, d], i) => (
            <Reveal key={t} delay={i * 0.08} className="relative border-t border-gold/50 pr-6 pt-7">
              <span className="absolute -top-[7px] left-0 h-3.5 w-3.5 rotate-45 bg-marigold" />
              <p className="font-display text-[28px] text-ivory">{t}</p>
              <p className="mt-1 text-[15px] text-ivory/60">{d}</p>
            </Reveal>
          ))}
        </div>

        <div className="mt-16 flex flex-wrap gap-3">
          <EnquiryLink type="Production project" className="btn btn-gold">
            Start a project
          </EnquiryLink>
          <a href={site.tiktok} target="_blank" rel="noopener" className="btn btn-line">
            <TikTokIcon className="h-4 w-4" /> See our reels on TikTok
          </a>
        </div>
      </div>
    </section>
  );
}
