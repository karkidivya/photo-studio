import { site } from "@/lib/site";
import { Monogram } from "./Nav";

export default function Footer() {
  return (
    <footer className="bg-night">
      <div className="dhaka" />
      <div className="mx-auto max-w-[1320px] px-5 py-16 md:px-8">
        <div className="flex flex-wrap items-start justify-between gap-10">
          <div className="flex items-center gap-4">
            <Monogram className="h-14 w-14" />
            <div>
              <p className="font-display text-[28px] text-ivory">{site.name}</p>
              <p className="font-deva text-[16px] text-gold-soft/80">{site.nameNe}</p>
            </div>
          </div>
          <nav className="grid grid-cols-2 gap-x-12 gap-y-2 text-[15px] text-ivory/70">
            <a href="#weddings" className="hover:text-gold-soft">Weddings</a>
            <a href="#frames" className="hover:text-gold-soft">3D frame studio</a>
            <a href="#gallery" className="hover:text-gold-soft">Gallery</a>
            <a href="#wholesale" className="hover:text-gold-soft">Wholesale</a>
            <a href="#production" className="hover:text-gold-soft">Production</a>
            <a href={site.tiktok} target="_blank" rel="noopener" className="hover:text-gold-soft">TikTok</a>
            <a href={site.facebook} target="_blank" rel="noopener" className="hover:text-gold-soft">Facebook</a>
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
