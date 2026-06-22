# Nicolas Gonzalez Alfaro — Portfolio

Personal portfolio website with a Japanese-tech aesthetic: deep ocean palette, seigaiha wave patterns, falling sakura petals, faint ambient kanji, and glass-morphism cards. The hero leads with a **looping pixel-art scene** of Nicolas in a Japanese street.

**Stack:** React 18 · Vite · Tailwind CSS v4 · Framer Motion

## Sections

- **Hero** — framed pixel-art video scene plus a first-person intro
- **About Me** — bio, photo, contact info, relocation badge
- **Tech Stack** — Full Stack / Data Analytics / IT Operations skill pills with devicons
- **Projects** — card grid with real screenshots, tech badges, and links
- **Contact** — contact buttons + demo form (UI only)

## Hero pixel scene (video)

The hero centerpiece is a looping video in `public/hero-pixel.{webm,mp4}` rendered by
[`PixelScene.jsx`](src/components/PixelScene.jsx) — autoplaying, muted, `playsInline`, with
crisp pixel rendering and a retro framed look. A `hero-pixel-poster.jpg` shows instantly
while the video loads.

To swap the clip, replace those files. The current clip is a **seamless boomerang**
(forward + reverse) so it loops without a jump — useful when the source has a slow zoom or
pan. To regenerate from a raw video (requires `ffmpeg`):

```bash
# keep 0–7s, boomerang, web-optimized, no audio
ffmpeg -i raw.mp4 -filter_complex \
  "[0:v]trim=0:7,setpts=PTS-STARTPTS,split[f][t];[t]reverse[r];[f][r]concat=n=2:v=1,format=yuv420p[v]" \
  -map "[v]" -an -c:v libx264 -crf 20 -movflags +faststart public/hero-pixel.mp4
ffmpeg -i public/hero-pixel.mp4 -frames:v 1 public/hero-pixel-poster.jpg
```

## Run locally

```bash
npm install
npm run dev
```

Open http://localhost:5173.

## Build

```bash
npm run build    # output in dist/
npm run preview  # preview the production build
```

## Deploy to Vercel

### Option A — Vercel CLI

```bash
npm i -g vercel
vercel          # first deploy (accept defaults: Vite is auto-detected)
vercel --prod   # production deploy
```

### Option B — GitHub integration (recommended)

1. Push this folder to a GitHub repository.
2. Go to [vercel.com/new](https://vercel.com/new) and import the repo.
3. Vercel auto-detects Vite — keep the defaults:
   - Build command: `vite build`
   - Output directory: `dist`
4. Click **Deploy**. Every push to `main` redeploys automatically.

## Customizing content

All text, skills, and projects live in [`src/data/content.js`](src/data/content.js):

- **Add a project:** append an object to the `PROJECTS` array (a commented template is included at the bottom of the array).
- **Update links:** fill in the `github` / `demo` fields and the `PROFILE.github` URL.
- **Hero scene:** swap the pixel clip via `public/hero-pixel.{webm,mp4}` (see section above).
- **Profile photo:** drop your picture at `public/profile.jpg` (portrait orientation works best). Used in the About section.
- **Ambient kanji:** the faint background characters live in the `KANJI` array — each has a `char` + `meaning`. Purely decorative.
- **Project screenshots:** drop an image in `public/projects/` and set the project's `image` field. Cards fall back to a stylized SVG (`art: 'kanban' | 'chart'`) if the image is missing.
