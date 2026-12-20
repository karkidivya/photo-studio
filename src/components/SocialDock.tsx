"use client";

import { motion } from "framer-motion";
import type { ReactNode } from "react";
import { useSite } from "./site-data";

const I = {
  tiktok: <path d="M16.6 3c.4 2.2 1.8 3.7 4 3.9v3.1a7.3 7.3 0 0 1-4-1.2v6.3a5.9 5.9 0 1 1-5.9-5.9c.3 0 .6 0 .9.1v3.2a2.8 2.8 0 1 0 1.9 2.6V3h3.1Z" />,
  whatsapp: (
    <path d="M12 2.2a9.7 9.7 0 0 0-8.4 14.6L2.3 21.7l5-1.3A9.7 9.7 0 1 0 12 2.2Zm0 17.7c-1.5 0-3-.4-4.2-1.2l-.3-.2-3 .8.8-2.9-.2-.3A8 8 0 1 1 12 19.9Zm4.4-6c-.2-.1-1.4-.7-1.7-.8-.2-.1-.4-.1-.5.1l-.8 1c-.1.2-.3.2-.5.1a6.6 6.6 0 0 1-3.3-2.9c-.2-.4.2-.4.7-1.3.1-.2 0-.3 0-.4l-.8-1.8c-.2-.5-.4-.4-.5-.4h-.5a.9.9 0 0 0-.7.3 2.8 2.8 0 0 0-.9 2.1c0 1.2.9 2.4 1 2.6.1.2 1.8 2.7 4.3 3.8 1.6.7 2.2.7 3 .6.5-.1 1.4-.6 1.6-1.1.2-.6.2-1 .1-1.1l-.5-.3Z" />
  ),
  facebook: <path d="M13.5 21v-7.6h2.6l.4-3h-3V8.5c0-.9.2-1.5 1.5-1.5h1.6V4.3c-.3 0-1.2-.1-2.3-.1-2.3 0-3.9 1.4-3.9 4v2.2H7.8v3h2.6V21h3.1Z" />,
  instagram: (
    <path d="M12 7.2a4.8 4.8 0 1 0 0 9.6 4.8 4.8 0 0 0 0-9.6Zm0 7.9a3.1 3.1 0 1 1 0-6.2 3.1 3.1 0 0 1 0 6.2Zm6.1-8.1a1.1 1.1 0 1 1-2.2 0 1.1 1.1 0 0 1 2.2 0ZM21.3 8c-.1-1.5-.4-2.8-1.5-3.9S17.5 2.7 16 2.6c-1.5-.1-6.4-.1-7.9 0-1.5.1-2.8.4-3.9 1.5S2.7 6.5 2.6 8c-.1 1.5-.1 6.4 0 7.9.1 1.5.4 2.8 1.5 3.9s2.4 1.4 3.9 1.5c1.5.1 6.4.1 7.9 0 1.5-.1 2.8-.4 3.9-1.5s1.4-2.4 1.5-3.9c.1-1.5.1-6.4 0-7.9Zm-2.1 9.6a3.2 3.2 0 0 1-1.8 1.8c-1.3.5-4.3.4-5.4.4s-4.2.1-5.4-.4a3.2 3.2 0 0 1-1.8-1.8c-.5-1.3-.4-4.3-.4-5.6s-.1-4.3.4-5.6a3.2 3.2 0 0 1 1.8-1.8c1.3-.5 4.3-.4 5.4-.4s4.2-.1 5.4.4a3.2 3.2 0 0 1 1.8 1.8c.5 1.3.4 4.3.4 5.6s.1 4.3-.4 5.6Z" />
  ),
  phone: <path d="M6.6 10.8a15.1 15.1 0 0 0 6.6 6.6l2.2-2.2c.3-.3.7-.4 1-.2 1.1.4 2.3.6 3.6.6.6 0 1 .4 1 1V20c0 .6-.4 1-1 1A17 17 0 0 1 3 4c0-.6.4-1 1-1h3.5c.6 0 1 .4 1 1 0 1.3.2 2.5.6 3.6.1.3 0 .7-.2 1l-2.3 2.2Z" />,
  youtube: <path d="M21.6 7.2a2.6 2.6 0 0 0-1.8-1.8C18.2 5 12 5 12 5s-6.2 0-7.8.4a2.6 2.6 0 0 0-1.8 1.8C2 8.8 2 12 2 12s0 3.2.4 4.8a2.6 2.6 0 0 0 1.8 1.8C5.8 19 12 19 12 19s6.2 0 7.8-.4a2.6 2.6 0 0 0 1.8-1.8c.4-1.6.4-4.8.4-4.8s0-3.2-.4-4.8ZM10 15V9l5.2 3L10 15Z" />,
};

type Item = { label: string; href: string; icon: ReactNode; bg: string; external: boolean };

export default function SocialDock() {
  const site = useSite();
  const items: Item[] = [
    {
      label: "Chat on WhatsApp",
      href: site.whatsapp ? `https://wa.me/${site.whatsapp}` : "#contact",
      icon: I.whatsapp,
      bg: "#25d366",
      external: !!site.whatsapp,
    },
    ...(site.phoneHref ? [{ label: `Call ${site.phone}`, href: site.phoneHref, icon: I.phone, bg: "#7d0b1d", external: false }] : []),
    { label: `TikTok ${site.tiktokHandle}`, href: site.tiktok, icon: I.tiktok, bg: "#111", external: true },
    ...(site.instagram ? [{ label: "Instagram", href: site.instagram, icon: I.instagram, bg: "linear-gradient(45deg,#f9a13a,#e1306c 50%,#833ab4)", external: true }] : []),
    ...(site.facebook ? [{ label: "Facebook", href: site.facebook, icon: I.facebook, bg: "#1877f2", external: true }] : []),
    ...(site.youtube ? [{ label: "YouTube", href: site.youtube, icon: I.youtube, bg: "#ff0000", external: true }] : []),
  ];

  return (
    <div className="fixed bottom-5 right-4 z-40 flex flex-col-reverse items-end gap-3 md:bottom-7 md:right-6">
      {items.map((it, i) => (
        <motion.a
          key={it.label}
          href={it.href}
          target={it.external ? "_blank" : undefined}
          rel={it.external ? "noopener" : undefined}
          aria-label={it.label}
          initial={{ opacity: 0, scale: 0.4, y: 20 }}
          animate={{ opacity: 1, scale: 1, y: 0 }}
          transition={{ delay: 1.2 + i * 0.12, type: "spring", stiffness: 260, damping: 18 }}
          className="group relative grid h-12 w-12 place-items-center rounded-full text-white shadow-[0_10px_25px_-8px_rgba(0,0,0,.6)] ring-2 ring-gold/60 transition-transform hover:-translate-y-0.5 hover:scale-105"
          style={{ background: it.bg }}
        >
          <svg viewBox="0 0 24 24" className="h-[22px] w-[22px]" fill="currentColor" aria-hidden="true">
            {it.icon}
          </svg>
          <span className="pointer-events-none absolute right-full mr-3 whitespace-nowrap rounded-full bg-night/95 px-3 py-1.5 text-[13px] text-ivory opacity-0 transition group-hover:opacity-100 group-focus-visible:opacity-100">
            {it.label}
          </span>
          {i === 0 && <span className="absolute inset-0 -z-10 animate-ping rounded-full bg-[#25d366]/40 motion-reduce:hidden" />}
        </motion.a>
      ))}
    </div>
  );
}
