"use client";

import Image from "next/image";
import { useEffect, useMemo, useRef, useState, type ChangeEvent } from "react";
import { ids, img, tex, type PhotoKey } from "@/lib/images";
import { Kicker, Reveal } from "./ui";
import LazyCanvas from "./three/LazyCanvas";
import StudioScene, { type StudioState } from "./three/StudioScene";
import { MOULDINGS } from "./three/Frame3D";
import { useEnquiry } from "./enquiry";

const PHOTOS: PhotoKey[] = ["bride", "handsRed", "saree", "boudha", "couple", "himalaya"];
const MATS: { n: string; c: string | null }[] = [
  { n: "No mat", c: null },
  { n: "White", c: "#fbf8f2" },
  { n: "Ivory", c: "#efe3cb" },
  { n: "Black", c: "#141213" },
  { n: "Sindoor red", c: "#8e1023" },
];
const SIZES: [number, number][] = [
  [4, 6], [5, 7], [6, 8], [8, 10], [8, 12], [10, 12], [12, 18], [16, 20], [20, 30], [24, 36],
];
const WALLS: { n: string; c: string }[] = [
  { n: "Ivory", c: "#efe7dc" },
  { n: "Terracotta", c: "#b56a4c" },
  { n: "Charcoal", c: "#2b2729" },
  { n: "Himalayan blue", c: "#5f7b92" },
];

const swatch = (c: string) => ({ background: c });

function Opt({ on, onClick, children }: { on: boolean; onClick: () => void; children: React.ReactNode }) {
  return (
    <button
      type="button"
      aria-pressed={on}
      onClick={onClick}
      className={`inline-flex min-h-[44px] items-center gap-2.5 rounded-full border px-4 text-[14.5px] transition ${
        on ? "border-sindoor bg-sindoor text-ivory" : "border-ink/15 bg-white/70 text-ink hover:border-ink/40"
      }`}
    >
      {children}
    </button>
  );
}

export default function FrameStudio() {
  const [photo, setPhoto] = useState<string>(tex(ids.bride, 1000));
  const [upload, setUpload] = useState<string | null>(null);
  const [m, setM] = useState(0);
  const [mat, setMat] = useState(1);
  const [size, setSize] = useState(3);
  const [land, setLand] = useState(false);
  const [wall, setWall] = useState(0);
  const fileRef = useRef<HTMLInputElement>(null);
  const { prefill } = useEnquiry();

  useEffect(() => () => void (upload && URL.revokeObjectURL(upload)), [upload]);

  const state: StudioState = useMemo(
    () => ({ url: photo, moulding: MOULDINGS[m], mat: MATS[mat].c, size: SIZES[size], landscape: land, wall: WALLS[wall].c }),
    [photo, m, mat, size, land, wall]
  );

  const onFile = (e: ChangeEvent<HTMLInputElement>) => {
    const f = e.target.files?.[0];
    if (!f) return;
    const u = URL.createObjectURL(f);
    setUpload(u);
    setPhoto(u);
  };

  const summary = `${MOULDINGS[m].name} frame, ${MATS[mat].c ? MATS[mat].n.toLowerCase() + " mat" : "no mat"}, ${SIZES[size][0]} × ${SIZES[size][1]} in, ${land ? "landscape" : "portrait"}`;

  return (
    <section id="frames" className="bg-ivory px-5 py-24 text-ink md:px-8 md:py-32">
      <div className="mx-auto max-w-[1320px]">
        <div className="grid gap-8 lg:grid-cols-[1fr_1fr] lg:items-end">
          <Reveal>
            <Kicker ne="फ्रेम स्टुडियो" en="3D frame studio" light />
            <h2 className="font-display text-[clamp(38px,5vw,68px)] font-medium leading-[1.02]">See your photo framed before we make it</h2>
          </Reveal>
          <Reveal delay={0.1}>
            <p className="max-w-[480px] text-[17px] leading-relaxed text-ink/70 lg:justify-self-end">
              Upload your own photo or pick one of ours, then choose the moulding, mat, size and even the wall colour. Drag the frame to
              look at it from the side. When it looks right, send it to us for a price.
            </p>
          </Reveal>
        </div>

        <div className="mt-12 grid gap-8 lg:grid-cols-[1.25fr_1fr]">
          <div className="relative overflow-hidden rounded-[6px] border border-ink/10 shadow-[0_40px_80px_-40px_rgba(42,18,22,.45)]">
            <LazyCanvas
              className="aspect-[4/5] w-full sm:aspect-[5/4] lg:aspect-auto lg:h-full lg:min-h-[640px]"
              shadows
              dpr={[1, 1.5]}
              camera={{ position: [0, 0, 7.2], fov: 34 }}
              gl={{ antialias: true }}
            >
              <StudioScene s={state} />
            </LazyCanvas>
            <p className="pointer-events-none absolute bottom-4 left-4 right-4 rounded-full bg-night/70 px-4 py-2 text-center text-[13.5px] text-ivory backdrop-blur">
              {summary}
            </p>
          </div>

          <div className="space-y-7">
            <fieldset>
              <legend className="mb-3 text-[15px] font-medium">Photo</legend>
              <div className="flex flex-wrap gap-2.5">
                {PHOTOS.map((k) => {
                  const u = tex(ids[k], 1000);
                  return (
                    <button
                      key={k}
                      type="button"
                      onClick={() => setPhoto(u)}
                      aria-pressed={photo === u}
                      aria-label={`Use photo: ${k}`}
                      className={`relative h-16 w-14 overflow-hidden rounded-[3px] ring-offset-2 ring-offset-ivory transition ${photo === u ? "ring-2 ring-sindoor" : "opacity-80 hover:opacity-100"}`}
                    >
                      <Image src={img(k, 160)} alt="" fill sizes="56px" className="object-cover" />
                    </button>
                  );
                })}
                <button
                  type="button"
                  onClick={() => fileRef.current?.click()}
                  className={`grid h-16 w-24 place-items-center rounded-[3px] border border-dashed border-ink/30 text-center text-[13px] leading-tight transition hover:border-sindoor hover:text-sindoor ${upload && photo === upload ? "ring-2 ring-sindoor ring-offset-2 ring-offset-ivory" : ""}`}
                >
                  Upload
                  <br />
                  your photo
                </button>
                <input ref={fileRef} id="frame-upload" type="file" accept="image/*" className="hidden" onChange={onFile} />
              </div>
            </fieldset>

            <fieldset>
              <legend className="mb-3 text-[15px] font-medium">Moulding</legend>
              <div className="flex flex-wrap gap-2">
                {MOULDINGS.map((x, i) => (
                  <Opt key={x.id} on={m === i} onClick={() => setM(i)}>
                    <span className="h-5 w-5 rounded-full border border-black/15" style={swatch(x.color)} />
                    {x.name}
                  </Opt>
                ))}
              </div>
            </fieldset>

            <fieldset>
              <legend className="mb-3 text-[15px] font-medium">Mat</legend>
              <div className="flex flex-wrap gap-2">
                {MATS.map((x, i) => (
                  <Opt key={x.n} on={mat === i} onClick={() => setMat(i)}>
                    <span className="h-5 w-5 rounded-full border border-black/20" style={x.c ? swatch(x.c) : { background: "repeating-linear-gradient(45deg,#ddd 0 3px,#fff 3px 6px)" }} />
                    {x.n}
                  </Opt>
                ))}
              </div>
            </fieldset>

            <fieldset>
              <legend className="mb-3 text-[15px] font-medium">Size in inches</legend>
              <div className="flex flex-wrap gap-2">
                {SIZES.map((x, i) => (
                  <Opt key={x.join("x")} on={size === i} onClick={() => setSize(i)}>
                    {x[0]} × {x[1]}
                  </Opt>
                ))}
              </div>
            </fieldset>

            <div className="grid gap-7 sm:grid-cols-2">
              <fieldset>
                <legend className="mb-3 text-[15px] font-medium">Orientation</legend>
                <div className="flex flex-wrap gap-2">
                  <Opt on={!land} onClick={() => setLand(false)}>Portrait</Opt>
                  <Opt on={land} onClick={() => setLand(true)}>Landscape</Opt>
                </div>
              </fieldset>
              <fieldset>
                <legend className="mb-3 text-[15px] font-medium">Wall</legend>
                <div className="flex flex-wrap gap-2">
                  {WALLS.map((x, i) => (
                    <button
                      key={x.n}
                      type="button"
                      aria-pressed={wall === i}
                      aria-label={`${x.n} wall`}
                      title={x.n}
                      onClick={() => setWall(i)}
                      className={`h-11 w-11 rounded-full border border-black/15 transition ${wall === i ? "ring-2 ring-sindoor ring-offset-2 ring-offset-ivory" : ""}`}
                      style={swatch(x.c)}
                    />
                  ))}
                </div>
              </fieldset>
            </div>

            <div className="flex flex-wrap items-center gap-3 border-t border-ink/10 pt-7">
              <a href="#contact" className="btn btn-dark" onClick={() => prefill("Photo framing", `Price please for: ${summary}. Quantity: 1.`)}>
                Get a price for this frame
              </a>
              <span className="text-[14px] text-ink/55">Custom sizes cut to order · colours on screen are a guide</span>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
