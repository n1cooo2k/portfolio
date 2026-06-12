# Nicolas Gonzalez Alfaro — Portfolio

Personal portfolio website with a Japanese-tech aesthetic: deep ocean palette, katakana section subtitles, seigaiha wave patterns, falling sakura petals, and glass-morphism cards.

**Stack:** React 18 · Vite · Tailwind CSS v4 · Framer Motion

## Sections

- **Hero** — animated title with katakana, CTA buttons, floating decor
- **About Me (自己紹介)** — bio, contact info, relocation badge
- **Tech Stack (フルスタック技術)** — Full Stack / Data Analytics / IT Operations skill pills with devicons
- **Projects (プロジェクト)** — card grid with tech badges and links
- **Contact (コンタクト)** — contact buttons + demo form (UI only)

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
- **Profile photo:** drop your picture at `public/profile.jpg` (portrait orientation works best — it renders in a 4:5 frame in the About section). Until the file exists, a stylized placeholder is shown.
- **Project screenshots:** cards currently render stylized SVG placeholders (`art: 'kanban' | 'chart'`). To use real screenshots, drop images in `public/` and swap `<ProjectArt />` in `src/components/Projects.jsx` for an `<img loading="lazy" />`.
