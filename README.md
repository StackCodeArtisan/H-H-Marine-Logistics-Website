# H.H. Marine & Logistics Ltd — Corporate Website

Built by **Tesselix LTD** · Astro 7 · Vue 3 (islands) · TypeScript · Tailwind CSS v4 · Cloudflare Pages

> **Status:** all seven pages are built — Home, About Us, Services, Operations & Capabilities,
> Projects & Experience, Request a Quote, Contact Us — plus Privacy notice and 404.
> Forms work once the email service is configured (see "Enquiry forms" below).

## Requirements

- **Node.js 22.23.4 or newer** (required by Astro 7) — check with `node -v`; install the LTS from nodejs.org if lower.
- npm 10+

## Getting started

```bash
npm install
npm run dev        # http://localhost:4321 — shows placeholder markers and "Pending confirmation" badges
```

| Command | Purpose |
| --- | --- |
| `npm run dev` | Development server |
| `npm run build` | Production build into `dist/` |
| `npm run build:review` | Production build that still shows placeholder/pending markers (client review) |
| `npm run build:release` | Launch build — **fails** while any `[[placeholder]]` or `pending` item remains |
| `npm run check:content` | Lists everything still awaiting client information or confirmation |
| `npm run check` | Astro + TypeScript checks |
| `npm run preview` | Serve the built site locally |
| `npm test` | Tests for the enquiry endpoint (validation, spam checks, email sending — mocked) |
| `npm run format` | Prettier |

## Architecture

- **Static by default.** Every page is pre-rendered HTML. JavaScript ships only for:
  - the mobile menu (Vue island, hydrated only below 1280px),
  - the header scroll behaviour and scroll reveals (small inline scripts, no library).
- **Images:** originals in `src/assets/images`, registered in `src/data/images.ts`. Astro generates responsive
  WebP sizes at build time — no runtime image service.
- **Fonts:** DM Serif Display (headlines) + Inter (body), self-hosted via Fontsource. Headline fonts are preloaded.
- **Page transitions:** native cross-document View Transitions (CSS only).
- **Forms:** Vue form (`src/components/vue/EnquiryForm.vue`) + one Cloudflare Pages Function
  (`functions/api/enquiry.ts`). Both use the same Zod rules (`src/lib/enquiry-schema.ts`). The site itself needs no server.

```
docs/source/          client's original company profile PDF (kept unchanged, not published)
functions/api/        Cloudflare Pages Function — POST /api/enquiry
public/               logos, favicon, company-profile PDF, robots.txt
scripts/              check-content.ts, generate-contours.py, build-company-profile.mjs
scripts/company-profile/  print template for the downloadable company profile PDF
src/
  assets/images/      photographs (processed at build time)
  components/home/    homepage sections — one file per section
  components/layout/  Header, Footer, PageHero, MobileActionBar, WhatsAppFloat
  components/ui/      Button, ArrowLink, Eyebrow, Icon, Logo, Text
  components/vue/     MobileMenu.vue, EnquiryForm.vue
  data/               ALL company content — edit copy here, not in components
  layouts/            BaseLayout (SEO, Open Graph, structured data)
  lib/                types, flags, utilities
  pages/              index, about, services, operations, projects, request-a-quote, contact, privacy, 404
  styles/global.css   design tokens + utilities
```

## Content rules (accuracy safeguards)

- **Startup positioning:** no statistics, project claims, testimonials, client logos, awards or fleet/infrastructure
  content. Reference sites (Boskalis, DEME, Wilhelmsen, Jan De Nul) informed design only.
- `[[Like this]]` = information still needed from the client (highlighted in review builds).
- `pending: "…"` = Tesselix-drafted content awaiting client confirmation (all services, positioning copy).
- **Projects:** `src/data/projects.ts` is empty, so the Projects page shows an honest "case studies are being
  documented" state. Adding a verified project switches it to the image-led project grid automatically.
- **No CEO photograph, portrait, name or profile section.** Leadership experience appears as company background
  (`src/data/experience.ts`); the NPA initiatives are always labelled as the CEO's prior public-service experience
  and must never be added to `src/data/projects.ts`.
- All photographs are **illustrative** stock (free Unsplash License; credits in `src/data/images.ts`) and are
  captioned as such where they could be read as company work. Replace with genuine company photos when supplied.

## Design system — "Charted Waters"

| Token | Value | Use |
| --- | --- | --- |
| `navy` | #071B33 | primary |
| `ocean` | #0B2D4D | deep surfaces |
| `blue` | #164B70 | secondary |
| `cyan` | #20C4D8 | accent — lines, states (never white text on cyan) |
| `cyan-ink` | #0A7180 | accent text on light backgrounds (AA) |
| `mist` | #F4F7FA | light background |
| `slate` | #667085 | secondary text |
| `ink` | #152536 | body text |

Motif: nautical-chart contour lines (`scripts/generate-contours.py`). All motion respects `prefers-reduced-motion`.

## Enquiry forms

The quote and contact forms validate in the browser and again on the server, block spam (hidden honeypot field,
minimum fill time, optional Cloudflare Turnstile), email the enquiry to the company and send the visitor a
confirmation. **Nothing is stored in a database.**

Until the variables below are set — and when running `npm run dev`, which has no server function — the form
clearly tells visitors that online enquiries are not available yet and offers phone, email and WhatsApp.
It never pretends a message was sent.

| Variable | Where | Purpose |
| --- | --- | --- |
| `RESEND_API_KEY` | Cloudflare secret | Resend API key (resend.com — free tier available) |
| `ENQUIRY_TO_EMAIL` | Cloudflare variable | Inbox that receives enquiries |
| `ENQUIRY_FROM_EMAIL` | Cloudflare variable | Sender, e.g. `HH Marine <website@client-domain>` — the domain must be verified in Resend |
| `TURNSTILE_SECRET_KEY` | Cloudflare secret | Optional: enables Turnstile verification |
| `PUBLIC_TURNSTILE_SITE_KEY` | Build variable | Optional: shows the Turnstile widget on the forms |

Resend cannot send from a Gmail address — the client's own domain must be connected first.
To test the function locally: `npm run build && npx wrangler pages dev dist` with the variables in a `.dev.vars` file.

## Deployment (full guide in Phase G)

Cloudflare Pages → connect the Git repository → build command `npm run build:release`, output directory `dist`,
environment variable `NODE_VERSION=22.23.4` (or newer) and `PUBLIC_SITE_URL=https://<client domain>`.

## Company profile PDF

`public/docs/hh-marine-company-profile.pdf` is the redesigned profile linked from the website. It is generated from
`scripts/company-profile/profile.html` with `npm run build:profile` (needs Playwright and Chromium, which are not
project dependencies: `npm install --no-save playwright && npx playwright install chromium`). The four paragraphs in the
template are the client's original text, word for word; change only the layout. The generated PDF is committed, so the
website build does not need Playwright. The client's original file is kept at `docs/source/`.
