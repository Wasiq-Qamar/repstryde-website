# RepStryde Public Website

Next.js landing page for the RepStryde fitness platform — connecting athletes, trainers, and nutritionists.

## Quick Start

```bash
npm install
npm run dev
```

Open [http://localhost:3000](http://localhost:3000).

## Scripts

```bash
npm run dev             # Start dev server
npm run build           # Build for production
npm run start            # Start production server
npm run lint             # Run ESLint
npm run format           # Format with Prettier
npm run type-check       # Check TypeScript
npm test                 # Run Jest tests
npm run test:coverage    # Coverage report
npm run test:e2e         # Playwright E2E tests
```

## Pages

The homepage is a single page with anchor-linked sections; the rest are standalone routes.

- `/` — Home (`#product`, `#how-it-works`, `#why-us`, `#about` sections)
- `/contact` — Contact form
- `/download` — App download / waitlist (Coming Soon)
- `/faq` — Frequently asked questions
- `/terms` — Terms of Service
- `/privacy` — Privacy Policy

## Stack

Next.js 16 (App Router) · TypeScript (strict) · Tailwind CSS v4 · Framer Motion · Zod · Resend · AWS Amplify

## Project structure

- `components/home/` — homepage sections (Hero, Features, HowItWorks, WhyUs, etc.), composed by `components/home/Home.tsx`
- `components/icons/` — one-off icons not available in `lucide-react` (e.g. WhatsApp)
- `components/` — shared layout pieces (Header, Footer, PageHero, LegalDoc, Reveal) and page-specific client components (ContactPageClient, DownloadPageClient, FAQPageClient)
- `lib/` — constants, types, and the FAQ dataset
- `docs/` — source markdown for the Terms of Service and Privacy Policy, rendered by `/terms` and `/privacy`

## Environment variables

Copy `.env.local.example` to `.env.local` and fill in:

- `NEXT_PUBLIC_SITE_URL` — canonical site URL, used for metadata and the sitemap
- `RESEND_API_KEY` — [Resend](https://resend.com) API key used by `/api/contact` to email submissions. The sending domain (`repstryde.com`) must be verified in the Resend dashboard. If unset, the route logs the submission to the server console instead of emailing it, and still returns success.

## API Routes

- `/api/contact` — validates the submission and emails it via Resend to the address in `CONTACT_FORM_DESTINATION_EMAIL` (`lib/constants.ts`), with `replyTo` set to the submitter's email.
- `/api/subscribe` — validates the email and returns a mock success; not yet wired to a real mailing list provider.
- `/api/faq` — returns the FAQ dataset as JSON for external consumers; the `/faq` page itself reads the dataset directly rather than calling this endpoint.

## Deployment

Push to `main` — AWS Amplify auto-deploys per `amplify.yml`. Set `RESEND_API_KEY` and `NEXT_PUBLIC_SITE_URL` as environment variables in the Amplify console (they aren't committed to the repo).
