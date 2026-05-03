/**
 * Single source of truth for branding, copy, navigation, and pricing.
 * Edit this file first when rebranding the starter.
 */
export const siteConfig = {
  name: "ShipKit",
  tagline: "Ship your MVP this weekend.",
  description:
    "An opinionated Next.js SaaS starter — auth, payments, landing page, blog, email, and analytics wired up so you can stop yak-shaving and start shipping.",
  url:
    process.env.NEXT_PUBLIC_APP_URL?.replace(/\/$/, "") ??
    "http://localhost:3000",
  ogImage: "/opengraph-image",
  links: {
    twitter: "https://twitter.com/yourhandle",
    github: "https://github.com/yourhandle/shipkit",
  },
  author: "ShipKit",
  keywords: [
    "Next.js",
    "SaaS starter",
    "Boilerplate",
    "Stripe",
    "Clerk",
    "Drizzle",
    "Tailwind",
    "shadcn/ui",
  ],
} as const;

export const marketingNav = [
  { title: "Features", href: "/#features" },
  { title: "Code", href: "/#code" },
  { title: "Pricing", href: "/#pricing" },
  { title: "Blog", href: "/blog" },
] as const;

export const footerNav = {
  Product: [
    { title: "Features", href: "/#features" },
    { title: "Pricing", href: "/#pricing" },
    { title: "Changelog", href: "/blog" },
  ],
  Company: [
    { title: "Blog", href: "/blog" },
    { title: "Contact", href: "mailto:hello@example.com" },
  ],
  Legal: [
    { title: "Terms", href: "/terms" },
    { title: "Privacy", href: "/privacy" },
  ],
} as const;

/**
 * Billing model the pricing page renders.
 *  - "one_time"     → developer-tool / lifetime license (ShipKit's own model)
 *  - "subscription" → recurring SaaS pricing (toggle this when building a SaaS)
 */
export type BillingModel = "one_time" | "subscription";
export const billingModel: BillingModel = "one_time";

export type PricingTier = {
  id: string;
  name: string;
  description: string;
  /** Price in USD. For subscription, this is the monthly rate. */
  price: number;
  /** Optional yearly price for subscription tiers. */
  yearlyPrice?: number;
  features: string[];
  cta: string;
  highlighted?: boolean;
  /** Stripe price IDs from your dashboard. Read from env so the same code works in dev/prod. */
  stripePriceIds: {
    /** Used for one_time mode and subscription monthly. */
    primary?: string;
    /** Used for subscription yearly only. */
    yearly?: string;
  };
};

export const pricingTiers: PricingTier[] = [
  {
    id: "solo",
    name: "Solo",
    description: "For one indie hacker, one project at a time.",
    price: 199,
    features: [
      "1 project",
      "Lifetime updates within v1",
      "MIT license",
      "Community support",
      "All future v1 features",
    ],
    cta: "Get Solo",
    stripePriceIds: {
      primary: process.env.NEXT_PUBLIC_STRIPE_PRICE_SOLO,
    },
  },
  {
    id: "studio",
    name: "Studio",
    description: "For founders shipping multiple products.",
    price: 399,
    features: [
      "Unlimited projects",
      "Commercial use",
      "Lifetime updates within v1",
      "Priority email support",
      "Private GitHub access",
      "All future v1 features",
    ],
    cta: "Get Studio",
    highlighted: true,
    stripePriceIds: {
      primary: process.env.NEXT_PUBLIC_STRIPE_PRICE_STUDIO,
    },
  },
  {
    id: "agency",
    name: "Agency",
    description: "For agencies shipping for clients.",
    price: 899,
    features: [
      "Everything in Studio",
      "White-label rights",
      "Use for client work",
      "Private Discord channel",
      "Architecture office hours",
      "Free major-version upgrades",
    ],
    cta: "Get Agency",
    stripePriceIds: {
      primary: process.env.NEXT_PUBLIC_STRIPE_PRICE_AGENCY,
    },
  },
];

/** Trust bar — swap for real customer logos when you have them. */
export const trustLogos = [
  "Lattice",
  "Linear",
  "Ribbon",
  "Cal.com",
  "Resend",
  "Vercel",
] as const;
