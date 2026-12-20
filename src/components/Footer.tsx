"use client";

import { useSite } from "./site-data";
import Image from "next/image";

export default function Footer() {
  const site = useSite();
  return (
    <footer className="bg-night">
      <div className="dhaka" />
      <div className="mx-auto max-w-[1320px] px-5 py-16 md:px-8">
        <div className="flex flex-wrap items-start justify-between gap-10">
          <div className="flex items-center gap-4">
            <div>
              <Image src="/brand/logo-dark.png" alt="Sagar Art Studio — Capture Essence" width={844} height={488} className="h-24 w-auto" />
              <p className="mt-2 font-deva text-[16px] text-gold-soft/80">{site.nameNe}</p>
            </div>
          </div>
          <nav className="grid grid-cols-2 gap-x-12 gap-y-2 text-[15px] text-ivory/70">
            <a href="#weddings" className="hover:text-gold-soft">Weddings</a>
            <a href="#frames" className="hover:text-gold-soft">3D frame studio</a>
            <a href="#gallery" className="hover:text-gold-soft">Gallery</a>
            <a href="#wholesale" className="hover:text-gold-soft">Wholesale</a>
            <a href="#production" className="hover:text-gold-soft">Production</a>
            <a href={site.tiktok} target="_blank" rel="noopener" className="hover:text-gold-soft">TikTok</a>
            {site.facebook && <a href={site.facebook} target="_blank" rel="noopener" className="hover:text-gold-soft">Facebook</a>}
            <a href={site.phoneHref} className="hover:text-gold-soft">{site.phone}</a>
            <a href={`mailto:${site.email}`} className="break-all hover:text-gold-soft">{site.email}</a>
          </nav>
        </div>
        <div className="mt-14 flex flex-wrap justify-between gap-4 border-t border-gold/15 pt-6 text-[13.5px] text-ivory/45">
          <p>© 2026 {site.name}. All rights reserved.</p>
          <p>Placeholder photography from Unsplash and Pexels.</p>
        </div>
      </div>
    </footer>
  );
}
