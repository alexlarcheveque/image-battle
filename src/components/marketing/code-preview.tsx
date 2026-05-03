"use client";

import { useState } from "react";

import { cn } from "@/lib/utils";
import { FadeUp } from "@/components/motion-primitives";

type Snippet = {
  id: string;
  label: string;
  filename: string;
  body: string;
};

const snippets: Snippet[] = [
  {
    id: "auth",
    label: "Auth",
    filename: "middleware.ts",
    body: `import { clerkMiddleware, createRouteMatcher } from "@clerk/nextjs/server";

const isProtected = createRouteMatcher(["/dashboard(.*)"]);

export default clerkMiddleware(async (auth, req) => {
  if (isProtected(req)) await auth.protect();
});

export const config = {
  matcher: ["/((?!_next|.*\\\\..*).*)", "/(api|trpc)(.*)"],
};`,
  },
  {
    id: "stripe",
    label: "Payments",
    filename: "api/stripe/checkout/route.ts",
    body: `const session = await stripe.checkout.sessions.create({
  mode: billingModel === "subscription" ? "subscription" : "payment",
  line_items: [{ price: priceId, quantity: 1 }],
  customer: customerId,
  customer_email: customerId ? undefined : email,
  client_reference_id: userId,
  success_url: absoluteUrl("/dashboard/billing?success=1"),
  cancel_url:  absoluteUrl("/#pricing?canceled=1"),
  allow_promotion_codes: true,
});

return NextResponse.json({ url: session.url });`,
  },
  {
    id: "db",
    label: "Database",
    filename: "db/schema.ts",
    body: `export const subscriptions = pgTable("subscriptions", {
  id: serial("id").primaryKey(),
  userClerkId: text("user_clerk_id").notNull(),
  stripeCustomerId: text("stripe_customer_id").notNull(),
  stripeSubscriptionId: text("stripe_subscription_id").notNull(),
  status: text("status").notNull(),
  priceId: text("price_id").notNull(),
  currentPeriodEnd: timestamp("current_period_end"),
  cancelAtPeriodEnd: boolean("cancel_at_period_end").default(false),
});`,
  },
  {
    id: "email",
    label: "Email",
    filename: "lib/email.ts",
    body: `export async function sendEmail({ to, subject, react }) {
  const resend = getResend();
  if (!resend) {
    console.warn(\`[email] no key — would send "\${subject}" to \${to}\`);
    return { skipped: true as const };
  }
  return resend.emails.send({ from: env.EMAIL_FROM, to, subject, react });
}`,
  },
  {
    id: "config",
    label: "Config",
    filename: "lib/site-config.ts",
    body: `export const siteConfig = {
  name: "ShipKit",
  tagline: "Ship your MVP this weekend.",
  description: "An opinionated Next.js SaaS starter…",
  url: process.env.NEXT_PUBLIC_APP_URL,
};

export const billingModel: BillingModel = "one_time";

export const pricingTiers: PricingTier[] = [
  { id: "solo",   name: "Solo",   price: 199, /* … */ },
  { id: "studio", name: "Studio", price: 399, highlighted: true, /* … */ },
  { id: "agency", name: "Agency", price: 899, /* … */ },
];`,
  },
];

export function CodePreview() {
  const [active, setActive] = useState(snippets[0].id);
  const current = snippets.find((s) => s.id === active) ?? snippets[0];

  return (
    <section id="code" className="border-t bg-muted/20 py-20 md:py-28">
      <div className="container">
        <FadeUp className="mx-auto max-w-2xl text-center">
          <p className="text-sm font-medium uppercase tracking-[0.18em] text-primary">
            What&apos;s in the box
          </p>
          <h2 className="mt-3 text-balance text-3xl font-semibold tracking-tight md:text-5xl">
            Real code. <span className="text-muted-foreground">No surprises.</span>
          </h2>
          <p className="mx-auto mt-4 max-w-xl text-balance text-muted-foreground">
            A peek at the actual files you&apos;ll get. Typed, tested, and ready
            to extend — not a wall of magic.
          </p>
        </FadeUp>

        <FadeUp delay={0.1} className="mx-auto mt-10 max-w-4xl">
          <div className="rounded-2xl border bg-card shadow-xl shadow-primary/5">
            <div className="flex items-center gap-1 overflow-x-auto border-b p-2">
              {snippets.map((s) => (
                <button
                  key={s.id}
                  onClick={() => setActive(s.id)}
                  className={cn(
                    "rounded-md px-3 py-1.5 text-xs font-medium transition-colors",
                    active === s.id
                      ? "bg-primary/10 text-primary"
                      : "text-muted-foreground hover:bg-accent hover:text-foreground",
                  )}
                >
                  {s.label}
                </button>
              ))}
            </div>
            <div className="flex items-center justify-between border-b bg-muted/30 px-4 py-2 font-mono text-[11px] text-muted-foreground">
              <span>{current.filename}</span>
              <span className="hidden sm:inline">TypeScript · Next.js 15</span>
            </div>
            <pre className="overflow-x-auto p-5 font-mono text-[12.5px] leading-[1.7] text-foreground/90">
              <code>{current.body}</code>
            </pre>
          </div>
        </FadeUp>
      </div>
    </section>
  );
}
