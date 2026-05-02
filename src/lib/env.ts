/**
 * Centralized env access. We don't fail hard on missing vars at boot —
 * each integration no-ops gracefully so a fresh clone runs `pnpm dev`
 * before users wire up Clerk/Stripe/Resend/etc.
 */
export const env = {
  NODE_ENV: process.env.NODE_ENV ?? "development",
  APP_URL:
    process.env.NEXT_PUBLIC_APP_URL?.replace(/\/$/, "") ??
    "http://localhost:3000",

  CLERK_PUBLISHABLE_KEY: process.env.NEXT_PUBLIC_CLERK_PUBLISHABLE_KEY,
  CLERK_SECRET_KEY: process.env.CLERK_SECRET_KEY,
  CLERK_WEBHOOK_SECRET: process.env.CLERK_WEBHOOK_SECRET,

  DATABASE_URL: process.env.DATABASE_URL,

  STRIPE_SECRET_KEY: process.env.STRIPE_SECRET_KEY,
  STRIPE_WEBHOOK_SECRET: process.env.STRIPE_WEBHOOK_SECRET,
  STRIPE_PRO_MONTHLY: process.env.NEXT_PUBLIC_STRIPE_PRICE_PRO_MONTHLY,
  STRIPE_PRO_YEARLY: process.env.NEXT_PUBLIC_STRIPE_PRICE_PRO_YEARLY,
  STRIPE_TEAM_MONTHLY: process.env.NEXT_PUBLIC_STRIPE_PRICE_TEAM_MONTHLY,
  STRIPE_TEAM_YEARLY: process.env.NEXT_PUBLIC_STRIPE_PRICE_TEAM_YEARLY,

  RESEND_API_KEY: process.env.RESEND_API_KEY,
  EMAIL_FROM: process.env.EMAIL_FROM ?? "ShipKit <onboarding@example.com>",

  POSTHOG_KEY: process.env.NEXT_PUBLIC_POSTHOG_KEY,
  POSTHOG_HOST:
    process.env.NEXT_PUBLIC_POSTHOG_HOST ?? "https://us.i.posthog.com",
} as const;

export const featureFlags = {
  clerkEnabled: Boolean(env.CLERK_PUBLISHABLE_KEY && env.CLERK_SECRET_KEY),
  stripeEnabled: Boolean(env.STRIPE_SECRET_KEY),
  databaseEnabled: Boolean(env.DATABASE_URL),
  resendEnabled: Boolean(env.RESEND_API_KEY),
  posthogEnabled: Boolean(env.POSTHOG_KEY),
} as const;
