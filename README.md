# Jumbo Palace Hotel — website

Marketing site for Jumbo Palace Hotel, Adamu Street, New Town, Limbe, South West Region, Cameroon.

Built with React 19, TypeScript, Vite and React Router. Deployed on Netlify.

## Local development

```bash
npm install
npm run dev
```

## Build

```bash
npm run build
```

The build has three steps:

1. `vite build` — client bundle into `dist/`.
2. `vite build --ssr src/entry-server.tsx --outDir dist-ssr` — server bundle used for prerendering.
3. `node scripts/prerender.mjs` — writes a static HTML file for every public route into `dist/`, plus `dist/404.html` and `dist/sitemap.xml`.

Prerendering means crawlers and no-JS visitors get full page content, and Netlify can return real 404s.

## Type check

```bash
npm run lint
```

## Where things live

- `src/config/site.ts` — site URL, contact details, preview gate.
- `src/config/hotel.ts` — rooms, facilities, gallery and FAQ content (English + French).
- `src/config/seo.ts` — per-route titles/descriptions and the prerender route list.
- `src/i18n/` — language context and the English/French dictionary.
- `src/pages/` — one component per route.
- `public/images/` — the hotel photos used across the site.
- `scripts/prerender.mjs` — build-time prerendering.
- `public/_redirects` — intentionally contains no SPA catch-all, so prerendered pages and 404s work.

## Editing content

All copy that changes per hotel belongs in `src/config/*` and `src/i18n/dictionary.ts`. Both languages live side by side, and TypeScript fails the build if one is missing a key.

## Language

The site is bilingual (English / French). The language toggle stores the choice in `localStorage` under `jph-locale`. Prerendered HTML is always English; the saved language is applied after mount.
