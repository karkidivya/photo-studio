"use client";

import { motion, type HTMLMotionProps } from "framer-motion";
import type { ReactNode } from "react";

export function Reveal({
  children,
  delay = 0,
  y = 28,
  ...rest
}: { children: ReactNode; delay?: number; y?: number } & HTMLMotionProps<"div">) {
  return (
    <motion.div
      initial={{ opacity: 0, y }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "-60px" }}
      transition={{ duration: 0.9, delay, ease: [0.2, 0.7, 0.2, 1] }}
      {...rest}
    >
      {children}
    </motion.div>
  );
}

/** Small bilingual section label: Nepali word + English. */
export function Kicker({ ne, en, light = false }: { ne: string; en: string; light?: boolean }) {
  return (
    <p className={`mb-5 flex items-center gap-3 text-[15px] ${light ? "text-sindoor" : "text-gold-soft"}`}>
      <span className="font-deva text-[17px]">{ne}</span>
      <span className={`h-px w-10 ${light ? "bg-sindoor/50" : "bg-gold/50"}`} />
      <span className="font-display text-[19px] italic">{en}</span>
    </p>
  );
}

export function Diya({ className = "" }: { className?: string }) {
  return (
    <svg viewBox="0 0 40 40" className={className} aria-hidden="true">
      <path d="M20 4c3 6 5 9 5 13a5 5 0 0 1-10 0c0-4 2-7 5-13Z" fill="#f29f1b" />
      <path d="M20 10c1.5 3.5 2.5 5 2.5 7a2.5 2.5 0 0 1-5 0c0-2 1-3.5 2.5-7Z" fill="#fde7a6" />
      <path d="M4 24h32c-1.5 7-8 11-16 11S5.5 31 4 24Z" fill="#c99a43" />
      <path d="M4 24h32" stroke="#7d5a1f" strokeWidth="1.2" />
    </svg>
  );
}
