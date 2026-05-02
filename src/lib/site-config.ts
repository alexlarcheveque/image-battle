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
  { title: "Pricing", href: "/pricing" },
  { title: "Blog", href: "/blog" },
] as const;

export const footerNav = {
  Product: [
    { title: "Features", href: "/#features" },
    { title: "Pricing", href: "/pricing" },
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

export type PricingTier = {
  id: "hobby" | "pro" | "team";
  name: string;
  description: string;
  monthlyPrice: number;
  yearlyPrice: number;
  features: string[];
  cta: string;
  highlighted?: boolean;
  /** Stripe price IDs from your dashboard. Read from env so the same code works in dev/prod. */
  stripePriceIds: {
    monthly: string | undefined;
    yearly: string | undefined;
  };
};

export const pricingTiers: PricingTier[] = [
  {
    id: "hobby",
    name: "Hobby",
    description: "For tinkerers and side projects.",
    monthlyPrice: 0,
    yearlyPrice: 0,
    features: [
      "1 project",
      "Community support",
      "Up to 1,000 monthly active users",
    ],
    cta: "Start free",
    stripePriceIds: { monthly: undefined, yearly: undefined },
  },
  {
    id: "pro",
    name: "Pro",
    description: "For solo founders shipping their first MVP.",
    monthlyPrice: 19,
    yearlyPrice: 190,
    features: [
      "Unlimited projects",
      "Email support",
      "Up to 10,000 MAUs",
      "Custom domain",
      "Stripe + Clerk integrations",
    ],
    cta: "Subscribe",
    highlighted: true,
    stripePriceIds: {
      monthly: process.env.NEXT_PUBLIC_STRIPE_PRICE_PRO_MONTHLY,
      yearly: process.env.NEXT_PUBLIC_STRIPE_PRICE_PRO_YEARLY,
    },
  },
  {
    id: "team",
    name: "Team",
    description: "For teams launching production apps together.",
    monthlyPrice: 49,
    yearlyPrice: 490,
    features: [
      "Everything in Pro",
      "Priority support",
      "Unlimited MAUs",
      "Team seats",
      "SOC 2 friendly setup",
    ],
    cta: "Subscribe",
    stripePriceIds: {
      monthly: process.env.NEXT_PUBLIC_STRIPE_PRICE_TEAM_MONTHLY,
      yearly: process.env.NEXT_PUBLIC_STRIPE_PRICE_TEAM_YEARLY,
    },
  },
];
