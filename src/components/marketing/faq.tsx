const faqs = [
  {
    q: "What's actually included?",
    a: "Auth (Clerk), payments (Stripe), database (Drizzle + Postgres), email (Resend), an MDX blog, dark mode, analytics (PostHog), and a polished landing page with hero, features, pricing, and FAQ.",
  },
  {
    q: "Do I have to use Clerk and Stripe?",
    a: "No. Each integration is wrapped behind a thin lib module — swap Clerk for Auth.js, or Stripe for Lemon Squeezy, by replacing the corresponding lib file and a couple of routes.",
  },
  {
    q: "Will it run without env vars?",
    a: "Yes. Every third-party integration gracefully no-ops when its API key is missing, so you can boot the dev server immediately and wire up services as you need them.",
  },
  {
    q: "Where do I host the database?",
    a: "Anywhere that speaks Postgres. We recommend Neon for serverless or Supabase if you also want their auth and storage. Just paste your connection string into DATABASE_URL.",
  },
  {
    q: "Can I use this for a client project?",
    a: "Yes. The starter is MIT licensed — fork it, brand it, ship it.",
  },
];

export function FAQ() {
  return (
    <section className="py-20 md:py-28">
      <div className="container max-w-3xl">
        <div className="text-center">
          <h2 className="text-3xl font-bold tracking-tight md:text-4xl">
            Frequently asked questions
          </h2>
          <p className="mt-4 text-muted-foreground">
            Have another question?{" "}
            <a className="underline" href="mailto:hello@example.com">
              Email us
            </a>
            .
          </p>
        </div>
        <div className="mt-10 divide-y rounded-xl border bg-background">
          {faqs.map((item) => (
            <details
              key={item.q}
              className="group p-6 [&_summary::-webkit-details-marker]:hidden"
            >
              <summary className="flex cursor-pointer items-center justify-between gap-4 font-medium">
                {item.q}
                <span className="text-muted-foreground transition-transform group-open:rotate-45">
                  +
                </span>
              </summary>
              <p className="mt-3 text-sm text-muted-foreground">{item.a}</p>
            </details>
          ))}
        </div>
      </div>
    </section>
  );
}
