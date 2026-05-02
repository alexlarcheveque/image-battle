# ShipKit

> An opinionated Next.js SaaS starter. Auth, payments, database, email, blog, and a polished landing page — wired up so you can stop yak-shaving and start shipping.

## What's included

- **Framework** — Next.js 15 (App Router) + React 19 + TypeScript
- **UI** — Tailwind CSS + shadcn/ui + dark mode (`next-themes`)
- **Auth** — Clerk (sign-in/up, OAuth, user menu, protected routes, webhook → DB sync)
- **Payments** — Stripe Checkout, customer portal, subscription webhook
- **Database** — Drizzle ORM + Postgres (works with Neon, Supabase, RDS, anything)
- **Email** — Resend + React Email templates (welcome, waitlist, receipt)
- **Marketing site** — Hero, features, pricing, testimonials, FAQ, CTA, footer
- **Blog** — File-based MDX with frontmatter, sitemap entries, OG image
- **SEO** — `sitemap.xml`, `robots.txt`, dynamic OG image generation
- **Analytics** — PostHog (client + server, optional)
- **Lead capture** — Waitlist landing + newsletter signup, both wired to Resend
- **Legal** — Terms and Privacy stubs

Every third-party integration **gracefully no-ops when its env vars are missing**, so a fresh clone runs `pnpm dev` immediately. Wire up services as you need them.

## Quick start

```bash
pnpm install
cp .env.example .env.local
pnpm dev
```

Open http://localhost:3000.

To use the database, Stripe, Clerk, etc., follow the wiring guide below.

## Wiring up the services

### 1. Clerk (auth)

1. Create a project at https://dashboard.clerk.com.
2. Copy the publishable key and secret key into `.env.local`.
3. Create a webhook in **Webhooks**:
   - Endpoint URL: `https://yourdomain.com/api/webhooks/clerk`
   - Events: `user.created`, `user.updated`, `user.deleted`
   - Copy the signing secret into `CLERK_WEBHOOK_SECRET`.
4. Restart the dev server.

### 2. Postgres (Drizzle)

1. Get a Postgres connection string. We recommend [Neon](https://neon.tech) (free tier, serverless).
2. Paste it into `DATABASE_URL`.
3. Push the schema:

```bash
pnpm db:push
```

`pnpm db:studio` opens a GUI for browsing your data.

### 3. Stripe (payments)

1. Get your keys from https://dashboard.stripe.com.
2. Set `STRIPE_SECRET_KEY`.
3. Create products + recurring prices for your tiers (matching `pricingTiers` in `src/lib/site-config.ts`).
4. Paste price IDs into `NEXT_PUBLIC_STRIPE_PRICE_*`.
5. Set up the webhook:
   - Endpoint URL: `https://yourdomain.com/api/webhooks/stripe`
   - Events: `checkout.session.completed`, `customer.subscription.created`, `customer.subscription.updated`, `customer.subscription.deleted`
   - Copy the signing secret to `STRIPE_WEBHOOK_SECRET`.
6. For local testing:

```bash
stripe listen --forward-to localhost:3000/api/webhooks/stripe
```

The CLI prints a temporary signing secret for local use.

### 4. Resend (email)

1. Sign up at https://resend.com and verify a sender domain.
2. Set `RESEND_API_KEY` and `EMAIL_FROM`.

### 5. PostHog (optional)

1. Get a project key at https://posthog.com.
2. Set `NEXT_PUBLIC_POSTHOG_KEY`.

## Customizing

The single source of truth for branding is **`src/lib/site-config.ts`**. Edit it to change:

- App name, tagline, description
- Marketing nav, footer nav, social links
- Pricing tiers (name, price, features, Stripe price IDs)

To restyle, edit the CSS variables in `src/app/globals.css`. To swap fonts, edit `src/app/layout.tsx`.

## Project structure

```
src/
  app/
    (marketing)/       # Public pages: pricing, blog, waitlist, terms, privacy
    (app)/dashboard/   # Authenticated app surface
    api/               # Route handlers (auth, stripe, waitlist, webhooks)
    sign-in / sign-up  # Clerk catch-all routes
  components/
    marketing/         # Landing page sections
    app/               # Authenticated UI (sidebar, topbar)
    ui/                # shadcn primitives
  db/                  # Drizzle schema
  emails/              # React Email templates
  lib/                 # site-config, env, db, stripe, email, blog, utils
content/blog/          # MDX posts
```

## Deployment

### Vercel (recommended)

1. Push to GitHub.
2. Import the repo in Vercel.
3. Paste your env vars.
4. Update each provider's webhook endpoint to your Vercel URL.

### Anywhere else

It's a stock Next.js app — deploy with `pnpm build && pnpm start`, or to any Node-compatible platform.

## Scripts

| Command | What it does |
|---|---|
| `pnpm dev` | Local dev server on :3000 |
| `pnpm build` | Production build |
| `pnpm start` | Run the production build |
| `pnpm lint` | ESLint |
| `pnpm typecheck` | TypeScript check, no emit |
| `pnpm db:push` | Sync Drizzle schema to your DB |
| `pnpm db:studio` | Browse the DB in a GUI |
| `pnpm email:dev` | Preview React Email templates on :3333 |

## License

MIT. Fork it, brand it, ship it.
