# Shivendra Nigam — Portfolio

Motion-heavy personal site built with **Next.js 15 (App Router) + TypeScript + Tailwind**, **GSAP / ScrollTrigger**, **Lenis** smooth scroll and **Framer Motion**. It has a real backend (API routes + admin inbox) and is ready to plug into **Supabase**.

## Quick start

```bash
npm install
cp .env.example .env.local   # fill in later — the site runs without it
npm run dev                  # http://localhost:3000
```

With no Supabase keys, projects come from `lib/seed/projects.ts` and contact-form inquiries are saved to `.data/inquiries.json`.

## What's inside

| Section | Effect |
|---|---|
| Preloader | Greetings in many languages + big % counter, holds ~90% until fonts/page load, curtain lift |
| Hero | Giant gradient name with letter-by-letter rise, scroll parallax, self-typing code window with mouse tilt |
| Show Reel | Pinned, scroll-driven project slider — clip-path wipes, giant index numbers, dots/arrows, progress bar |
| Scroll to Build | Canvas scene: scattered blocks fly into a website, get styled, then the camera dives in |
| About | Masked line reveals, italic accent word, typing terminal card, parallax outline monogram |
| Archive | Sticky category rail with a scroll-filled timeline, corner-bracket project cards with hover zoom |
| Together | Two glowing chevron panels (you + client) slide in and meet |
| Process | 5-step carousel with icon selector, auto-play, drag/swipe |
| Contact | Rotating emblem, magnetic CTA, slide-in inquiry drawer with chips, validation, success state |
| Footer | Curtain-reveal footer, magnetic "Let's Talk", live local clock |
| Global | Custom cursor with labels, glass pill navbar + full-screen menu, dark/light theme with circular reveal, film grain, reduced-motion support |

## Edit your content

- **Copy, links, socials, roles, process steps, budgets** → `lib/site.ts`
- **Your photos** → put files in `public/images/` and set `heroPortrait` / `aboutImage` in `lib/site.ts`
  (a transparent PNG of you works best in the hero — it sits in front of your name)
- **Projects** → Supabase `projects` table (or `lib/seed/projects.ts` until then)
  - `featured: true` → shows in the Show Reel
  - `category` → `platform` | `website` | `design` (Archive groups)
  - `image_url` / `video_url` → replace the generated mock-up with a real screenshot or mp4 loop
  - `accent` + `layout` → colour and style of the generated mock-up (`dashboard`, `landing`, `report`, `mobile`, `email`)
- **Theme colours** → CSS variables at the top of `app/globals.css`

## Backend

| Route | What it does |
|---|---|
| `POST /api/contact` | Validates (zod), honeypot + rate limit, saves inquiry |
| `GET /api/projects` | Published projects (`?featured=true`, `?category=platform`) |
| `POST /api/admin/login` / `logout` | Password login → signed httpOnly cookie |
| `GET/PATCH /api/admin/inquiries` | List inquiries, change status |
| `/admin` | Private inbox: filter, read, reply by email, mark replied/archived |

All data access goes through `lib/db/index.ts` — one switch picks Supabase when keys exist, local JSON otherwise.

## Connect Supabase

1. Create a project at supabase.com.
2. SQL Editor → run `supabase/schema.sql`, then `supabase/seed.sql`.
3. Project Settings → API → copy the URL, anon key and **service_role** key into `.env.local`:
   ```
   NEXT_PUBLIC_SUPABASE_URL=...
   NEXT_PUBLIC_SUPABASE_ANON_KEY=...
   SUPABASE_SERVICE_ROLE_KEY=...
   ```
4. Restart `npm run dev`. `/admin` will show "Storage: Supabase".

The service-role key is only used on the server (`lib/db/supabase.ts` imports `server-only`). RLS is on; the public can only read published projects.

## Deploy

- **Vercel**: import the repo, add the env vars, deploy. (Connect Supabase first — Vercel's filesystem is read-only, so the local JSON fallback can't save there.)
- **Your GCP VM / Docker**: `npm run build && npm start` (port 3000), or put it behind your existing Nginx.

## Notes

- The project mock-ups are generated in code (no images needed). Numbers inside them are decorative — swap in real screenshots via `image_url` when ready.
- Project descriptions in `lib/seed/projects.ts` were drafted from your work — review the wording, years and links before going live.
- GitHub and LinkedIn links in `lib/site.ts` are placeholders.
