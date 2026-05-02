const testimonials = [
  {
    quote:
      "Shipped my first paying customer in 4 days. The Stripe webhook just worked.",
    name: "Maya Chen",
    role: "Founder, Lattice",
  },
  {
    quote:
      "Replaces three weekends of yak-shaving. The pricing page alone saved me a day.",
    name: "Devon Patel",
    role: "Indie hacker",
  },
  {
    quote:
      "Clean code, sensible defaults, no magic. Exactly what a starter should be.",
    name: "Ana Souza",
    role: "Staff engineer, Ribbon",
  },
];

export function Testimonials() {
  return (
    <section className="border-t py-20 md:py-28">
      <div className="container">
        <div className="mx-auto max-w-2xl text-center">
          <h2 className="text-3xl font-bold tracking-tight md:text-4xl">
            Founders are shipping faster
          </h2>
        </div>
        <div className="mt-10 grid gap-6 md:grid-cols-3">
          {testimonials.map((t) => (
            <figure
              key={t.name}
              className="rounded-xl border bg-background p-6"
            >
              <blockquote className="text-sm leading-relaxed">
                &ldquo;{t.quote}&rdquo;
              </blockquote>
              <figcaption className="mt-4 text-sm">
                <div className="font-medium">{t.name}</div>
                <div className="text-muted-foreground">{t.role}</div>
              </figcaption>
            </figure>
          ))}
        </div>
      </div>
    </section>
  );
}
