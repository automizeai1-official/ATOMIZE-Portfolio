# Security Policy

## Reporting a Vulnerability

If you discover a security vulnerability in this repository or its live deployment, please report it privately rather than opening a public issue:

- **Email**: [automizeai1@gmail.com](mailto:automizeai1@gmail.com)

Please include a clear description of the issue, steps to reproduce, and any relevant URLs or screenshots.

## Security Guidelines for Contributors

- **Never commit `.env` files, API keys, webhooks, or access tokens.** Only `.env.example` (with empty placeholders) belongs in version control.
- **Remember that `VITE_*` variables are public.** Any variable prefixed with `VITE_` is compiled into client-side JavaScript and visible to anyone inspecting network traffic or build artifacts.
- **Protect automation endpoints.** Route OTP or lead-capture webhooks (e.g. Make.com, n8n) through a backend or serverless proxy with origin checks, rate limiting, and bot protection (such as Turnstile/reCAPTCHA).
- **Avoid storing sensitive PII in `localStorage`.** Only non-sensitive UI preferences (theme, language, non-authoritative verification flags) should be stored client-side.
