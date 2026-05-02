import {
  CreditCard,
  Database,
  Lock,
  Mail,
  PenLine,
  Rocket,
  ShieldCheck,
  Sparkles,
} from "lucide-react";

const features = [
  {
    icon: Lock,
    title: "Auth, sorted",
    body: "Clerk wired up with sign-in, sign-up, OAuth providers, and a webhook that syncs users to your DB.",
  },
  {
    icon: CreditCard,
    title: "Payments that work",
    body: "Stripe Checkout, customer portal, and a battle-tested webhook handler for subscription state.",
  },
  {
    icon: Database,
    title: "Typed database",
    body: "Drizzle ORM + Postgres with migrations, ready to plug into Neon, Supabase, or any Postgres.",
  },
  {
    icon: Mail,
    title: "Transactional email",
    body: "Resend + React Email templates for welcome, receipts, and waitlist confirmations.",
  },
  {
    icon: PenLine,
    title: "MDX blog + SEO",
    body: "File-based blog, auto-generated sitemap, robots.txt, and dynamic OG images.",
  },
  {
    icon: Sparkles,
    title: "Beautiful by default",
    body: "Tailwind + shadcn/ui with light & dark mode and a clean design system to remix.",
  },
  {
    icon: ShieldCheck,
    title: "Legal stubs included",
    body: "Terms and Privacy boilerplate so you don't ship without them on day one.",
  },
  {
    icon: Rocket,
    title: "Deploy in minutes",
    body: "One-click Vercel deploy. Drop in env vars, push to main, and you're live.",
  },
];

export function Features() {
  return (
    <section id="features" className="border-y bg-muted/30 py-20 md:py-28">
      <div className="container">
        <div className="mx-auto max-w-2xl text-center">
          <h2 className="text-3xl font-bold tracking-tight md:text-4xl">
            Everything you need. Nothing you don&apos;t.
          </h2>
          <p className="mt-4 text-muted-foreground">
            We did the boring stuff so you can focus on the thing that actually
            makes your product different.
          </p>
        </div>
        <div className="mt-12 grid gap-6 md:grid-cols-2 lg:grid-cols-4">
          {features.map((f) => (
            <div
              key={f.title}
              className="rounded-xl border bg-background p-6 transition-shadow hover:shadow-md"
            >
              <div className="mb-4 inline-flex size-9 items-center justify-center rounded-lg bg-primary/10 text-primary">
                <f.icon className="size-5" />
              </div>
              <h3 className="font-semibold">{f.title}</h3>
              <p className="mt-2 text-sm text-muted-foreground">{f.body}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
