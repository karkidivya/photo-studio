# Sagar Art & Digital Studio — website

Next.js 16 (App Router) + Tailwind 4 + React Three Fiber.

## Run

```bash
npm install
npm run dev        # http://localhost:3010
npm run build && npm start
```

## Secrets

Local secrets live in `.dev.vars` (git-ignored). `npm run dev`, `wrangler dev` and the `db:*` scripts all read it:

```
DATABASE_URL="postgresql://…"     # Neon
ADMIN_PASSWORD="…"                # admin panel login
SESSION_SECRET="…"                # 64+ random hex chars, signs the admin cookie
```

Don't put secrets in `.env*` files. OpenNext copies those into the deployed Worker bundle. In production the same three values are Worker secrets (`npx wrangler secret put NAME`).

## Admin panel

`/admin` (password = `ADMIN_PASSWORD`):

- **Enquiries**: every contact-form submission (it still opens WhatsApp too). Mark replied/booked/closed, add notes, reply on WhatsApp.
- **Photos**: upload the studio's own photos into each section of the site. Empty sections keep showing the sample photos.
- **Studio details**: phone, WhatsApp, email, address, map link, social links.

## Database (Neon Postgres)

The Neon database is **shared with another app** (a shop, in the `public` schema). Everything here lives in the `studio` schema (`src/db/schema.ts`). `drizzle.config.ts` only manages that schema.

```bash
npm run db:push     # apply schema changes
npm run db:studio   # browse the data
```

Photos are stored in Postgres as `bytea` and served from `/media/<id>-<version>` with a long cache header, because R2 isn't enabled on the Cloudflare account. To move them to R2 later, change `src/app/api/admin/photos/route.ts` and `src/app/media/[key]/route.ts`.

## Deploy (Cloudflare Workers, same as nepal-shop)

```bash
npm run cf:preview   # build and run on the Workers runtime locally
npm run cf:deploy    # build and deploy to the studio's Cloudflare account
```

Live: https://sagar-studio.serincharm.workers.dev

## Where things live

- `src/lib/site.ts`: default studio details. The admin's Studio details page overrides them.
- `src/lib/images.ts`: sample photos (Unsplash/Pexels), shown wherever no photo has been uploaded. `src/lib/slots.ts` lists the photo sections and how many photos each one holds.
- `src/lib/load-site.ts`: loads the settings and photos for the home page, and falls back to the defaults if the DB is unreachable.
- `src/components/three/`: the 3D scenes
  - `HeroScene`: a carved gold frame that follows the pointer, a marigold toran, falling petals and floating memory frames
  - `RingScene`: the "memory ring" 3D gallery (drag, scroll, tap to open)
  - `StudioScene` + `Frame3D`: the 3D frame configurator (moulding, mat, size, wall colour, upload your own photo)
- `src/components/*.tsx`: page sections (Services, Weddings, Gallery, FrameStudio, Wholesale, Production, Contact).

`legacy/static-v1.html` is the earlier single-file version, kept for reference.
