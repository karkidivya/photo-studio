# Sagar Art & Digital Studio — website

Next.js 16 (App Router) + Tailwind 4 + React Three Fiber.

## Run

```bash
npm install
npm run dev        # http://localhost:3010
npm run build && npm start
```

## Deploy (Cloudflare Workers, same as nepal-shop)

```bash
npm run cf:preview   # build and run on the Workers runtime locally
npm run cf:deploy    # build and deploy to https://sagar-studio.karkidivya5.workers.dev
```

## Where things live

- `src/lib/site.ts`: studio name, phone, WhatsApp number, address, TikTok. **Replace the sample phone/address and set `whatsapp`** (digits with country code, e.g. `9779812345678`). Once it's set, the contact form opens WhatsApp with the enquiry already typed in.
- `src/lib/images.ts`: placeholder photos (Unsplash/Pexels). Swap the IDs/URLs for the studio's own photos, or put files in `public/` and point to them.
- `src/components/three/`: the 3D scenes
  - `HeroScene`: a carved gold frame that follows the pointer, a marigold toran, falling petals and floating memory frames
  - `RingScene`: the "memory ring" 3D gallery (drag, scroll, tap to open)
  - `StudioScene` + `Frame3D`: the 3D frame configurator (moulding, mat, size, wall colour, upload your own photo)
- `src/components/*.tsx`: page sections (Services, Weddings, Gallery, FrameStudio, Wholesale, Production, Contact).

`legacy/static-v1.html` is the earlier single-file version, kept for reference.
