# Enclavemark website

Public website for Enclavemark (enclavemark.in), built from the *Website Requirements Brief v1.1*. It covers every **Must** item in the brief, in English, Hindi, Assamese, Bengali and Gujarati.

Built with Next.js 16 (App Router, Cache Components), React 19, Tailwind CSS 4 and TypeScript. The dark theme and colours follow the mobile app.

## Run it

```bash
npm install
npm run dev        # http://localhost:3000
npm run build && npm start   # production
```

Copy `.env.example` to `.env.local` to configure contact details, store links, analytics and lead delivery. The site runs without any of it.

## What's included

| Brief item | Where |
| --- | --- |
| Home (hero, problem strip, 4 modules, role tabs, steps, pilot banner, Services, Advertise band, screenshot carousel, FAQ + CTA) | `src/app/[locale]/page.tsx` |
| Features, Who It's For, How It Works, Pricing & Free Pilot, Book a Demo / Contact, About, Services, Partner With Us, Advertise With Us, Download App, Support | `src/app/[locale]/*/page.tsx` |
| Legal: Privacy, Terms, Refund & Cancellation, Data Deletion, Partner Terms, Advertising Policy | `src/content/legal.ts` |
| Lead forms: demo, quote, contact, partner, advertiser (validation, success message) | `src/components/forms/*`, `src/lib/leads/spec.ts` |
| Lead storage in Postgres + instant email to enclavemark@gmail.com + thank-you reply | `src/app/api/leads/route.ts`, `src/lib/leads/server.ts`, `src/lib/db.ts` |
| **Leads portal** at `/portal`: password-protected list of every request with status, notes, search, call / WhatsApp shortcuts and Excel export | `src/app/portal/`, `src/components/portal/`, `src/app/api/portal/`, `src/lib/portal/` |
| Spam protection: honeypot, timing check, rate limit (5 per 10 min per IP), optional Cloudflare Turnstile | same |
| WhatsApp click-to-chat on every page (hidden until a number is set) | `src/components/layout/WhatsAppButton.tsx` |
| Store badges (hidden until the listing URL is set), QR code, smart `/get-app` link | `src/components/StoreBadges.tsx`, `src/app/get-app/route.ts` |
| Language switch (EN / HI / AS / BN / GU), remembered by cookie | `src/i18n/*`, `src/proxy.ts` |
| GA4 + Meta Pixel after cookie consent; events per form type, WhatsApp clicks and store badge clicks | `src/lib/analytics.ts`, `src/components/layout/Analytics.tsx` |
| SEO: titles, descriptions, canonical + hreflang, Open Graph image, sitemap.xml, robots.txt, Organization schema | `src/i18n/index.ts`, `src/app/sitemap.ts`, `src/app/robots.ts` |
| Advertiser media kit (PDF) | `public/media-kit/`, source `scripts/media-kit.html` |
| Security headers (HSTS, nosniff, frame options) | `next.config.ts` |

## Editing content

- **All page copy** is in `src/i18n/dictionaries/{en,hi,as,bn}.ts`. English is the source; TypeScript fails the build if another language misses or adds a key.
- **Business details, emails, phone, store links**: `src/lib/site.ts` (mostly via env vars).
- **Team profiles**: `src/content/team.ts` (photos in `public/team/`).
- **Legal pages**: `src/content/legal.ts` (English only, by design).
- **App screenshots**: put new phone captures in the folder above `website/`, update `scripts/prepare-screens.mjs`, then run `node scripts/prepare-screens.mjs ..`. It crops the status bar, masks personal data and writes WebP.
- **Open Graph image / media kit PDF**: edit `scripts/og-image.html` / `scripts/media-kit.html`, then `node scripts/render-assets.mjs` (needs Chrome or Edge).

## Before launch: still needed from the team

1. **Native-speaker review** of Hindi, Assamese, Bengali and Gujarati (`src/i18n/dictionaries`). These are first drafts, as the brief requires review.
2. **Legal review** of `src/content/legal.ts`. Confirm the refund windows, retention periods and fees it states.
3. **Official logo** (the current mark is a placeholder in `src/components/icons.tsx` and `src/app/icon.svg`).
4. **WhatsApp number, phone, legal name and address**: env vars in `.env.example`.
5. **App Store URL**: its badge and the QR redirect switch on automatically. The Play Store link is already set in `src/lib/site.ts`.
6. **Leads portal**: connect a Postgres database in Vercel → Storage and set `PORTAL_PASSWORD` (see "Leads portal" below). For emails, a Resend API key with a verified `enclavemark.in` sender (SPF/DKIM/DMARC).
7. **GA4 and Meta Pixel IDs**.
8. **Screenshots with demo data**: the current ones show team test accounts. Also add a guard-app screen (Who It's For → Guards uses the parking screen for now).
9. **Team photos and bios**, and real audience numbers for the media kit when available.

## Hosting notes

Deploy to Vercel (or any Node host) under the company's account. Leads need a database on Vercel (see below). The rate limiter is in-memory per instance, so enable Turnstile for stronger spam protection.

## Leads portal (developer team only)

Every demo, quote, contact, partner and advertiser submission is saved in Postgres and shown at **`/portal`**, a separate, password-protected page that is not linked anywhere on the public site and is hidden from search engines.

- A list of requests with tabs (All / Customers / Partners / Advertisers), status chips (New, Contacted, In progress, Won, Lost), search, and a **new requests** banner. It refreshes every 15 seconds.
- Open a request to see everything the visitor sent, call / WhatsApp / email them in one click, set the status and write team notes.
- **Export to Excel (.csv)** of the current view.

**Set it up on Vercel (once):**
1. Project → **Storage** → **Create Database** → **Neon (Postgres)** → connect it to this project. Vercel adds `DATABASE_URL` itself.
2. **Settings → Environment Variables** → add `PORTAL_PASSWORD` (the shared team password).
3. **Redeploy.** The table is created on first use.

Then open `https://your-site/portal` and sign in. Changing `PORTAL_PASSWORD` signs everyone out. Without the variable the portal stays locked on a deployed site.

Locally, no setup is needed: a built-in database (PGlite) keeps requests in `.data/` and the portal is open.
