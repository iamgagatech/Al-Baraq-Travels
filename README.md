# Al-Baraq Travels and Tours Ltd

Production React + Vite website for Al-Baraq Travels and Tours Ltd, a full-service travel agency in Ikeja, Lagos.

## Run locally

Requires Node.js 22.x and npm.

```sh
npm ci
npm run dev
```

## Production build

```sh
npm run build
npm run preview
```

The build type-checks TypeScript (`npm run typecheck`) and writes the site to `dist/`: a self-contained `index.html` with inlined CSS, JS and fonts, plus local images, `favicon.svg`, `robots.txt` and `sitemap.xml`.

## Deploy to Vercel

Import this repository in Vercel and deploy. `vercel.json` configures the Vite build and `dist/` output. No environment variables are required.

## Content & verification

All public-facing copy and contact details live in `src/data/business.ts`. See [HANDOFF.md](HANDOFF.md) for the sources of verified business information and the short list of details awaiting owner confirmation.
