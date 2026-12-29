# Atomize-AI Portfolio

Official bilingual (**Arabic RTL / English LTR**) agency portfolio website for **Atomize-AI** — Software House & AI Transformation Agency.

## Features

- **Bilingual (AR / EN) with automatic RTL/LTR switching** via `i18next` & `react-i18next` (166 synchronized keys per locale).
- **Dark & Light brand themes** derived from the Atomize-AI visual identity (`#008084` Cyber Teal, `#3580E6` Electric Blue, `#88E03F` Lime Energy).
- **Interactive Portfolio Showcase** with category filters, browser-framed screenshots, and a slide-over case-study drawer with image gallery.
- **Lead Capture & OTP Verification Modal** (fail-closed verification, Eastern/Arabic numeral normalization, Egyptian phone formatting, configurable via `VITE_OTP_WEBHOOK_URL`).
- **Smooth Animations** powered by `framer-motion` and scroll-linked counters.
- **Direct Conversion Flows**: WhatsApp floating widget, Consultation / Project Estimation contact form, FAQ accordion, and pricing sections.

## Featured Projects

| Project | Category | Live Demo |
| --- | --- | --- |
| **APEX Fitness** — Gym Management System | Web / Enterprise | Preview in portfolio drawer |
| **Dahab Sender** — WhatsApp Bulk Marketing Extension | Chrome Extension | Preview in portfolio drawer |
| **AutiCare** — Autism Care & Treatment Platform | Web / EdTech | [auticare-ruddy.vercel.app](https://auticare-ruddy.vercel.app/) |
| **Awlad Khedr Group** — Industrial Leader | Web / Enterprise | [awlad-khedr.vercel.app](https://awlad-khedr.vercel.app/) |
| **El Omran** — General Contracting & Infrastructure | Web / Enterprise | [portfolio-elomran-s-projects.vercel.app](https://portfolio-elomran-s-projects.vercel.app) |
| **Mukth Platform** — Quran Memorization (WIP) | Web / EdTech | [mukth-green.vercel.app](https://mukth-green.vercel.app) |
| **NEXRO** — Sports Supplements Store (Shopify) | E-Commerce | [nexrosupplements.myshopify.com](https://nexrosupplements.myshopify.com/) |

## Tech Stack

- **Framework**: React 19 + TypeScript 5.9
- **Build Tool**: Vite 7
- **Styling**: Tailwind CSS 3 + CSS custom properties (theme tokens)
- **Animations**: Framer Motion 12
- **Internationalization**: i18next + react-i18next
- **Icons**: Lucide React

## Project Structure

```text
├── .github/workflows/ci.yml   # Lint & build CI check
├── docs/                      # Brand identity reference assets
├── public/
│   ├── favicon.svg
│   └── screenshots/           # Portfolio project screenshots
├── src/
│   ├── components/            # Shared UI components (Header, LeadCaptureModal, etc.)
│   ├── context/               # Theme & language context
│   ├── data/                  # Portfolio projects, socials, tech stack
│   ├── hooks/                 # Custom React hooks
│   ├── i18n/locales/          # ar.json & en.json translations
│   ├── sections/              # Landing page sections
│   ├── App.tsx
│   ├── index.css
│   └── main.tsx
├── .env.example
├── index.html
├── vercel.json                # Security headers & SPA rewrite
└── vite.config.ts
```

## Getting Started

```bash
# 1. Install dependencies
npm install

# 2. (Optional) Configure environment variables
cp .env.example .env

# 3. Run the development server (http://localhost:3000)
npm run dev
```

## Scripts

| Command | Description |
| --- | --- |
| `npm run dev` | Start Vite dev server on port 3000 |
| `npm run build` | Type-check (`tsc -b`) and build production bundle to `dist/` |
| `npm run lint` | Run ESLint across the project |
| `npm run preview` | Preview the production build locally |

## Environment Variables & Security

See [.env.example](.env.example) and [SECURITY.md](SECURITY.md).

- `VITE_OTP_WEBHOOK_URL` *(optional)* — Endpoint used by `LeadCaptureModal` (`send_otp`, `verify_otp`, `resend_otp`). If unset, the modal fails safely and directs visitors to WhatsApp / the contact form.
- **Important**: Vite embeds every `VITE_*` variable into the **public browser bundle**. For production anti-abuse protection (rate limiting, CAPTCHA/Turnstile, secret credentials), place your automation webhook (Make.com / n8n) behind a serverless proxy (Vercel Function, Cloudflare Worker, etc.) instead of calling it directly from the browser.
- `VITE_BASE_PATH` *(optional)* — Base URL path for Vite builds (defaults to `/`).

## Deployment

- **Vercel / Netlify**: Connect the repository at root level; build command is `npm run build` and output directory is `dist`. `vercel.json` includes baseline security headers and SPA fallback rewrites.
- **GitHub Pages**: Build with `VITE_BASE_PATH=/ATOMIZE-Portfolio/ npm run build` and deploy `dist/`.

## Contact

- **Email**: [automizeai1@gmail.com](mailto:automizeai1@gmail.com)
- **WhatsApp / Phone**: [+20 111 255 0714](https://wa.me/201112550714)
- **Social**: [Facebook](https://www.facebook.com/profile.php?id=61597899690205) · [Instagram](https://www.instagram.com/atomize.ai/) · [TikTok](https://www.tiktok.com/@atomize.ai)

## License

All rights reserved © Atomize-AI. See [LICENSE](LICENSE).
