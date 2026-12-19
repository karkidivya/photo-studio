"use client";

import { useEffect, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { site } from "@/lib/site";

const LINKS = [
  ["#weddings", "Weddings"],
  ["#gallery", "Gallery"],
  ["#frames", "3D frames"],
  ["#wholesale", "Wholesale"],
  ["#production", "Production"],
];

export function Monogram({ className = "" }: { className?: string }) {
  return (
    <svg viewBox="0 0 44 44" className={className} aria-hidden="true">
      <rect x="2" y="2" width="40" height="40" rx="2" fill="none" stroke="#d9ad55" strokeWidth="2.5" />
      <rect x="7.5" y="7.5" width="29" height="29" fill="none" stroke="#d9ad55" strokeWidth="0.8" />
      <text x="22" y="29.5" textAnchor="middle" fontFamily="var(--font-cormorant), Georgia, serif" fontSize="21" fontWeight="600" fill="#f1d491">
        S
      </text>
    </svg>
  );
}

export default function Nav() {
  const [solid, setSolid] = useState(false);
  const [open, setOpen] = useState(false);

  useEffect(() => {
    const on = () => setSolid(window.scrollY > 40);
    on();
    window.addEventListener("scroll", on, { passive: true });
    return () => window.removeEventListener("scroll", on);
  }, []);

  return (
    <header
      className={`fixed inset-x-0 top-0 z-50 transition-colors duration-500 ${
        solid || open ? "bg-night/95 border-b border-gold/20" : "bg-gradient-to-b from-night/90 via-night/55 to-transparent"
      }`}
    >
      <div className="mx-auto flex max-w-[1320px] items-center gap-6 px-5 py-3 md:px-8">
        <a href="#top" className="flex items-center gap-3" aria-label={`${site.name}, home`}>
          <Monogram className="h-10 w-10 flex-none" />
          <span className="leading-tight">
            <span className="block font-display text-[21px] font-semibold text-ivory">Sagar Art &amp; Digital</span>
            <span className="block font-deva text-[12.5px] text-gold-soft/80">सागर आर्ट स्टुडियो</span>
          </span>
        </a>
        <nav className="ml-auto hidden items-center gap-1 lg:flex">
          {LINKS.map(([h, l]) => (
            <a key={h} href={h} className="rounded-full px-4 py-2.5 text-[15px] text-ivory/80 transition hover:text-gold-soft">
              {l}
            </a>
          ))}
          <a href="#contact" className="btn btn-gold ml-3 !min-h-[44px]">
            Book your date
          </a>
        </nav>
        <button
          className="ml-auto grid h-11 w-11 place-items-center rounded-full border border-gold/40 lg:hidden"
          aria-label={open ? "Close menu" : "Open menu"}
          aria-expanded={open}
          onClick={() => setOpen((o) => !o)}
        >
          <span className="relative block h-3 w-5">
            <span className={`absolute left-0 h-px w-5 bg-gold-soft transition ${open ? "top-1.5 rotate-45" : "top-0"}`} />
            <span className={`absolute left-0 h-px w-5 bg-gold-soft transition ${open ? "top-1.5 -rotate-45" : "top-3"}`} />
          </span>
        </button>
      </div>
      <AnimatePresence>
        {open && (
          <motion.nav
            initial={{ height: 0, opacity: 0 }}
            animate={{ height: "auto", opacity: 1 }}
            exit={{ height: 0, opacity: 0 }}
            className="overflow-hidden lg:hidden"
          >
            <div className="flex flex-col px-5 pb-6">
              {[...LINKS, ["#contact", "Contact"]].map(([h, l]) => (
                <a key={h} href={h} onClick={() => setOpen(false)} className="border-b border-gold/15 py-4 font-display text-2xl text-ivory">
                  {l}
                </a>
              ))}
            </div>
          </motion.nav>
        )}
      </AnimatePresence>
    </header>
  );
}
