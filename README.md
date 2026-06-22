# Nicolas Gonzalez Alfaro — Portfolio

Personal portfolio website with a Japanese-tech aesthetic: deep ocean palette, seigaiha wave patterns, falling sakura petals, faint ambient kanji, and glass-morphism cards. The hero leads with a **3D avatar** (`.glb`) that drops in and follows the cursor.

**Stack:** React 18 · Vite · Tailwind CSS v4 · Framer Motion · three.js / react-three-fiber

## Sections

- **Hero** — 3D avatar drop-in that presents your role chips, plus a first-person intro
- **About Me** — bio, photo, contact info, relocation badge
- **Tech Stack** — Full Stack / Data Analytics / IT Operations skill pills with devicons
- **Projects** — card grid with real screenshots, tech badges, and links
- **Contact** — contact buttons + demo form (UI only)

## Animated 3D avatar (.glb)

The hero avatar is any rigged, animated `.glb` model — loaded from a local file in `public/`
or a hosted URL. Any baked animation clip (idle, wave, gesture) plays automatically on a loop.

Make a stylized cartoon version of yourself from a selfie with **[Meshy](https://meshy.ai)**
or **[Tripo3D](https://tripo3d.ai)** (both free tiers):

1. **Image-to-3D:** upload a clear, front-facing selfie → generate the model.
2. **Auto-rig** the character (one click).
3. Add a **subtle looping animation** — idle / breathing / wave (avoid run/jump, it leaves frame).
4. **Export as GLB** (with animation) and download.
5. Drop it in `public/` (e.g. `public/avatar.glb`) and set `PROFILE.avatarUrl: '/avatar.glb'`
   in [`src/data/content.js`](src/data/content.js). A hosted `.glb` URL works too.

While `avatarUrl` is empty (or if the model ever fails to load), the hero gracefully
falls back to your photo (`public/profile.jpg`) with the same drop-in animation — so the
page always looks complete. The three.js bundle is lazy-loaded, so first paint stays fast.

> **Note:** Ready Player Me shut down its public services in January 2026 (Netflix acquisition),
> which is why this uses image-to-3D tools instead. Prefer anime? **VRoid Studio** (free) exports
> `.vrm` — convert to `.glb`.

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
- **3D avatar:** set `PROFILE.avatarUrl` to your Ready Player Me `.glb` URL (see section above).
- **Profile photo:** drop your picture at `public/profile.jpg` (portrait orientation works best). Used in the About section and as the hero fallback when no 3D avatar is set.
- **Ambient kanji:** the faint background characters live in the `KANJI` array — each has a `char` + `meaning`. Purely decorative.
- **Project screenshots:** drop an image in `public/projects/` and set the project's `image` field. Cards fall back to a stylized SVG (`art: 'kanban' | 'chart'`) if the image is missing.
