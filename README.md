# LeadPilot AI Employee — Sales Website

Public marketing site for the one-off sale of the **LeadPilot AI Employee**, a
buyer-owned AI Lead Finder sold as a digital asset. Built with Next.js (App
Router), TypeScript (strict), Tailwind CSS 4 and Lucide icons. No database, no
authentication, no payments, no external AI APIs — the whole site is static
and deploy-ready for Vercel.

> **Security rule — read first:** this repository is a public marketing site.
> **Never** paste production GrowthAgent secrets, credentials, prompts,
> customer data or infrastructure details into this repo, its environment
> files, its demo data or its git history. The buyer's real deployment lives
> in a separate, private repository.

## Routes

| Route | Purpose |
| --- | --- |
| `/` | Complete sales landing page |
| `/preview` | Static interactive dashboard preview (fictional data, no network calls) |
| `/assets` | Buyer due-diligence asset list — included / excluded |
| `/privacy` | Placeholder privacy policy (marked for legal review) |
| `/terms` | Placeholder terms of sale (marked for legal review) |
| `*` | Branded 404 page |

`sitemap.xml`, `robots.txt` and the Open Graph image are generated from
`src/app/sitemap.ts`, `src/app/robots.ts` and `src/app/opengraph-image.tsx`.

## Local setup

```bash
npm install
npm run dev      # http://localhost:3000
```

Other scripts:

```bash
npm run lint       # ESLint (next/core-web-vitals + next/typescript)
npm run typecheck  # tsc --noEmit (strict mode)
npm run build      # production build
npm run start      # serve the production build locally
```

## Environment variables

Copy `.env.example` to `.env.local` and fill in:

| Variable | Type | Purpose | If unset |
| --- | --- | --- | --- |
| `NEXT_PUBLIC_STRIPE_PAYMENT_LINK` | Public | Stripe-hosted Payment Link opened by the **Buy Direct** buttons (one-time purchase; no recurring billing) | Buy Direct renders disabled with “Direct checkout is being configured.” |
| `NEXT_PUBLIC_FLIPPA_LISTING_URL` | Public | Overrides the Flippa listing URL used by every Flippa button | Falls back to the live listing URL baked into `src/config/brand.ts` |
| `NEXT_PUBLIC_SITE_URL` | Public | Canonical deployed URL, used for metadata, sitemap and robots | `https://leadpilot.example.com` |
| `CONTACT_TO_EMAIL` | Server-only | Inbox that receives contact-form enquiries | Contact form returns a friendly “not configured” error |
| `EMAIL_FROM` | Server-only | Verified Resend sender, e.g. `LeadPilot <hello@your-domain.com>` | Same as above |
| `RESEND_API_KEY` | Server-only | Resend API key used by `src/app/api/contact/route.ts` | Same as above |

**Where to set them**

- **Local development:** put them in `.env.local` (git-ignored). Restart
  `npm run dev` after changes.
- **Railway:** service → **Variables** tab → add each variable → redeploy.
  `NEXT_PUBLIC_*` values are baked in at build time, so a redeploy (not just
  a restart) is required after changing them.
- **Vercel:** project → **Settings → Environment Variables** (set for
  Production and Preview) → redeploy.

Only `NEXT_PUBLIC_*` values ever reach the browser. `RESEND_API_KEY`,
`EMAIL_FROM` and `CONTACT_TO_EMAIL` are read exclusively inside the server
route and must never be prefixed with `NEXT_PUBLIC_`. No Stripe secret key
(`sk_...`) is needed anywhere — the Buy Direct button uses a Stripe-hosted
Payment Link only.

## Brand configuration

All repeated names, labels and links live in **`src/config/brand.ts`**:
brand/product name, employee role, tagline, Flippa URL, site URL, support
period, currency symbol, demo badge label, demo employee name, example
schedule, product labels, the trust line and the footer disclosure. To
rebrand the site, edit this one file.

## Demo data

All fictional dashboard content lives in **`src/data/demo.ts`** — typed KPI
cards, research runs and leads (evidence, confidence scores, “why not
higher”, missing information, placeholder sources, outreach drafts and
approval states). Rules for editing it:

- Everything must stay **fictional** — invented companies, placeholder
  `example.com` sources, no real people or contact details.
- Keep the “Demonstration Data” labelling intact in the UI.
- Never copy records from any real system into this file.

## Replacing copy and visuals

- **Landing sections:** `src/components/landing/*` — one file per section, in
  page order (hero, dashboard showcase, working day, evidence, one buyer,
  economics calculator, quality, buyer receives, ownership, FAQ, final CTA).
- **Dashboard preview:** `src/components/preview/preview-dashboard.tsx`.
- **Dashboard showcase:** rendered from live components, not screenshots —
  restyle it by editing `src/components/landing/dashboard-showcase.tsx` and
  the demo data. If you prefer real screenshots, drop optimised images into
  `public/` and swap them in with `next/image`.
- **Legal pages:** `src/app/privacy/page.tsx` and `src/app/terms/page.tsx` —
  both are placeholders and must be reviewed by a solicitor before launch.
- **Calculator defaults:** edit the `inputs` array in
  `src/components/landing/economics-calculator.tsx`.

## Deploying to Vercel

1. Push this repository to GitHub.
2. In Vercel: **Add New → Project**, import the repository. Vercel
   auto-detects Next.js; keep the default build settings.
3. Under **Settings → Environment Variables**, add
   `NEXT_PUBLIC_FLIPPA_URL` and `NEXT_PUBLIC_SITE_URL` (Production, and
   Preview if you want correct links on preview deployments).
4. Deploy. Attach your custom domain under **Settings → Domains**, then set
   `NEXT_PUBLIC_SITE_URL` to that domain and redeploy so metadata, the
   sitemap and robots use the final URL.

## Pre-launch checklist

- [ ] Confirm the Flippa listing URL in `src/config/brand.ts` (or the
      `NEXT_PUBLIC_FLIPPA_LISTING_URL` override) points at the live listing.
- [ ] Create the Stripe Payment Link (one-time price, not recurring) and set
      `NEXT_PUBLIC_STRIPE_PAYMENT_LINK`.
- [ ] Set `RESEND_API_KEY`, `EMAIL_FROM` (verified sender) and
      `CONTACT_TO_EMAIL`, then send a test enquiry through the contact form.
- [ ] Set `NEXT_PUBLIC_SITE_URL` to the real domain.
- [ ] Replace the contact placeholders in `/privacy` and `/terms` and have
      both pages reviewed by a solicitor.
- [ ] Confirm the support period in `src/config/brand.ts` matches the
      listing.
- [ ] Re-read all copy: no promises of guaranteed leads, sales, savings or
      ROI; calculator outputs remain labelled illustrative.
- [ ] Confirm all demo data is still fictional and labelled
      “Demonstration Data”.
- [ ] `npm run lint && npm run typecheck && npm run build` all pass.
- [ ] Click every button and link on `/`, `/preview`, `/assets`, `/privacy`,
      `/terms` and the 404 page at mobile (360px) and desktop widths.
- [ ] Verify the Open Graph card with a link-preview checker after deploy.
- [ ] Final sweep: no GrowthAgent secrets, data or references anywhere in
      the repo or git history.
