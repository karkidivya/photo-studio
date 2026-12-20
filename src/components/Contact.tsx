"use client";

import Image from "next/image";
import { useState, type FormEvent } from "react";
import { useSite } from "./site-data";
import { Kicker, Reveal, Diya } from "./ui";
import { TYPES, useEnquiry, type EnquiryType } from "./enquiry";
import { TikTokIcon } from "./Hero";

export default function Contact() {
  const site = useSite();
  const { type, setType, message, setMessage } = useEnquiry();
  const [name, setName] = useState("");
  const [phone, setPhone] = useState("");
  const [date, setDate] = useState("");
  const [venue, setVenue] = useState("");
  const [ready, setReady] = useState<string | null>(null);
  const [copied, setCopied] = useState(false);
  const [saved, setSaved] = useState<"idle" | "ok" | "fail">("idle");
  const [trap, setTrap] = useState("");

  const submit = (e: FormEvent) => {
    e.preventDefault();
    const lines = [
      `Namaste ${site.name},`,
      "",
      `Enquiry: ${type}`,
      `Name: ${name}`,
      `Phone: ${phone}`,
      date ? `Date: ${date}` : null,
      venue ? `Venue / city: ${venue}` : null,
      message ? "" : null,
      message ? `Details: ${message}` : null,
    ].filter((l): l is string => typeof l === "string");
    const text = lines.join("\n");
    // open WhatsApp first: browsers block pop-ups opened after an await
    const wa = site.waLink(text);
    if (wa) window.open(wa, "_blank", "noopener");
    setReady(text);
    setCopied(false);
    setSaved("idle");
    // keep a copy in the studio's admin inbox
    fetch("/api/enquiries", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      keepalive: true,
      body: JSON.stringify({ type, name, phone, date, venue, message, website: trap }),
    })
      .then((r) => setSaved(r.ok ? "ok" : "fail"))
      .catch(() => setSaved("fail"));
  };

  const copy = async () => {
    if (!ready) return;
    try {
      await navigator.clipboard.writeText(ready);
      setCopied(true);
    } catch {
      setCopied(false);
    }
  };

  const field =
    "w-full rounded-[4px] border border-ink/15 bg-white px-4 py-3.5 text-[16px] text-ink outline-none transition placeholder:text-ink/35 focus:border-sindoor";

  return (
    <section id="contact" className="bg-ivory px-5 py-24 text-ink md:px-8 md:py-32">
      <div className="mx-auto grid max-w-[1320px] gap-14 lg:grid-cols-[.9fr_1.1fr]">
        <Reveal>
          <Image src="/brand/logo-light.png" alt="Sagar Art Studio — Capture Essence" width={844} height={488} className="mb-8 h-24 w-auto" />
          <Kicker ne="सम्पर्क" en="Contact" light />
          <h2 className="font-display text-[clamp(38px,5vw,68px)] font-medium leading-[1.02]">Tell us about your wedding, frames or film</h2>
          <p className="mt-6 max-w-[460px] text-[17px] leading-relaxed text-ink/70">
            Wedding dates fill up fast in Mangsir and Magh. Send us your date and we will confirm availability.
          </p>
          <dl className="mt-10 divide-y divide-ink/10 border-y border-ink/10 text-[16px]">
            {(
              [
                ["Studio", site.name],
                ["Phone", site.phone, site.phoneHref],
                ["WhatsApp", site.phone, `https://wa.me/${site.whatsapp}`],
                ["Email", site.email, `mailto:${site.email}`],
                ["Facebook", site.facebook.replace(/^https?:\/\/(www\.)?/, ""), site.facebook],
                ["Address", site.address, site.mapUrl || undefined],
              ] as [string, string, string?][]
            ).filter(([, v]) => v).map(([k, v, href]) => (
              <div key={k} className="grid grid-cols-[7rem_1fr] gap-4 py-4">
                <dt className="text-ink/55">{k}</dt>
                <dd className="min-w-0 break-words">
                  {href ? (
                    <a href={href} target={href.startsWith("http") ? "_blank" : undefined} rel="noopener" className="text-sindoor hover:underline">
                      {v}
                    </a>
                  ) : (
                    v
                  )}
                </dd>
              </div>
            ))}
            <div className="grid grid-cols-[7rem_1fr] gap-4 py-4">
              <dt className="text-ink/55">TikTok</dt>
              <dd>
                <a href={site.tiktok} target="_blank" rel="noopener" className="inline-flex items-center gap-2 text-sindoor hover:underline">
                  <TikTokIcon className="h-4 w-4" /> {site.tiktokHandle}
                </a>
              </dd>
            </div>
          </dl>
        </Reveal>

        <Reveal delay={0.1}>
          <form onSubmit={submit} className="relative rounded-[6px] border border-ink/10 bg-white/60 p-6 shadow-[0_30px_60px_-40px_rgba(42,18,22,.5)] md:p-10">
            <Diya className="absolute -top-6 right-8 h-12 w-12" />
            <div className="mb-6 flex flex-wrap gap-2">
              {TYPES.map((t) => (
                <button
                  key={t}
                  type="button"
                  aria-pressed={type === t}
                  onClick={() => setType(t as EnquiryType)}
                  className={`min-h-[44px] rounded-full border px-4 text-[14.5px] transition ${
                    type === t ? "border-sindoor bg-sindoor text-ivory" : "border-ink/15 hover:border-ink/40"
                  }`}
                >
                  {t}
                </button>
              ))}
            </div>
            <div className="grid gap-4 sm:grid-cols-2">
              <label className="grid gap-1.5 text-[14.5px] text-ink/70">
                Your name
                <input id="c-name" required value={name} onChange={(e) => setName(e.target.value)} autoComplete="name" className={field} />
              </label>
              <label className="grid gap-1.5 text-[14.5px] text-ink/70">
                Phone or WhatsApp
                <input id="c-phone" required type="tel" value={phone} onChange={(e) => setPhone(e.target.value)} autoComplete="tel" placeholder="98XXXXXXXX" className={field} />
              </label>
              <label className="grid gap-1.5 text-[14.5px] text-ink/70">
                Date (B.S. or A.D.)
                <input id="c-date" value={date} onChange={(e) => setDate(e.target.value)} placeholder="e.g. 2083 Magh 12" className={field} />
              </label>
              <label className="grid gap-1.5 text-[14.5px] text-ink/70">
                Venue or city
                <input id="c-venue" value={venue} onChange={(e) => setVenue(e.target.value)} placeholder="Kathmandu, Pokhara, Chitwan…" className={field} />
              </label>
              <label className="grid gap-1.5 text-[14.5px] text-ink/70 sm:col-span-2">
                Details
                <textarea
                  id="c-msg"
                  rows={4}
                  value={message}
                  onChange={(e) => setMessage(e.target.value)}
                  placeholder="Ceremonies to cover, frame sizes and quantities, or your film idea"
                  className={field}
                />
              </label>
            </div>
            {/* spam trap: hidden from people, bots fill it in */}
            <input
              id="c-website"
              name="website"
              tabIndex={-1}
              autoComplete="off"
              value={trap}
              onChange={(e) => setTrap(e.target.value)}
              className="absolute -left-[9999px] h-0 w-0 opacity-0"
              aria-hidden="true"
            />
            <button type="submit" className="btn btn-dark mt-6">
              {site.whatsapp ? "Send on WhatsApp" : "Prepare my enquiry"}
            </button>

            {ready && (
              <div role="status" className="mt-6 rounded-[4px] border border-gold/40 bg-ivory p-5">
                <p className="font-medium">{site.whatsapp ? "WhatsApp opened with your message." : "Your enquiry is ready — copy it and send it to us on WhatsApp, Viber or TikTok."}</p>
                {saved === "ok" && <p className="mt-1 text-[14.5px] text-ink/70">We have also received a copy and will get back to you soon.</p>}
                <pre className="mt-3 whitespace-pre-wrap font-sans text-[15px] text-ink/80">{ready}</pre>
                <button type="button" onClick={copy} className="btn btn-line mt-4 !border-sindoor/50 !text-sindoor">
                  {copied ? "Copied" : "Copy enquiry"}
                </button>
              </div>
            )}
          </form>
        </Reveal>
      </div>
    </section>
  );
}
