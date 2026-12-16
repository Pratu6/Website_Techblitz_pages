# TechBlitz Systems website

Responsive React + Vite website for TechBlitz Systems. The homepage is a long-form company landing page with a hero, company positioning, service capabilities, delivery approach, industries/use cases, insights and contact call-to-action. Individual pages are available for Services, Insights, Careers, About, Reviews and Contact.

## Requirements

- Node.js 22 LTS (Node.js 20.19+ also supported by Vite 8)
- npm

## Run locally

```bash
npm install
npm run dev
```

Open the local URL printed by Vite (configured for `http://localhost:3000`).

## Production build

```bash
npm run build
```

The production site is generated in `dist/`.

## Cloudflare Pages

- Build command: `npm run build`
- Build output directory: `dist`
- Framework preset: Vite

`public/_redirects` is included for SPA route fallback.
