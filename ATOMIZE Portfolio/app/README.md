# ATOMIZE Portfolio

Bilingual (Arabic RTL / English LTR) portfolio website for ATOMIZE, a software house in Cairo building web apps, mobile apps, Shopify stores, and WhatsApp/n8n automation.

## Design & Motion Principles
1. **One concept ("Atomize"):** We break complex business problems into small atoms and connect them into a working system.
2. **Narrative thread:** Hero assembles the interactive atom → Services decompose it into capabilities → Process connects nodes with a scroll-drawn path → Work shows shipped proof → Contact converges into action.
3. **Craft over noise:** Every animation uses `transform`, `opacity`, or `clip-path` only, tied to scroll, cursor, or state—zero decorative loops.
4. **RTL & accessibility first:** Arabic text is never split by letter; `prefers-reduced-motion` and low-power devices receive a clean static experience.
5. **Strict budgets:** Initial JS route stays under 180 KB gzip with lazy-loaded canvas and case-study views.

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
