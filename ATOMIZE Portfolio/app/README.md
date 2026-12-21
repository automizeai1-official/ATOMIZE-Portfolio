# ATOMIZE Portfolio

Bilingual (Arabic RTL / English LTR) portfolio website for ATOMIZE, a software house in Cairo building web apps, mobile apps, Shopify stores, and WhatsApp/n8n automation.

## Tech Stack
- React 19 + TypeScript + Vite
- Tailwind CSS 3
- i18next / react-i18next (`src/i18n/locales/ar.json`, `en.json`)
- Lucide React icons

## Development
```bash
npm install
npm run dev
```

## Build & Lint
```bash
npm run lint
npm run build
```

## Editing Content
- **Copy & translations:** `src/i18n/locales/ar.json` and `src/i18n/locales/en.json`
- **Portfolio projects:** `src/data/portfolio.ts` (screenshots in `public/screenshots/`)
- **Tech stack:** `src/data/techStack.ts`
- **Contact form webhook:** set `VITE_CONTACT_WEBHOOK_URL` in `.env` (see `.env.example`). If unset, the form falls back to `mailto:`.
