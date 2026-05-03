import { Star } from "lucide-react";

import { FadeUp, Stagger, StaggerItem } from "@/components/motion-primitives";

type Testimonial = {
  quote: string;
  name: string;
  role: string;
  initials: string;
  gradient: string;
};

const testimonials: Testimonial[] = [
  {
    quote:
      "Shipped my first paying customer in 4 days. The Stripe webhook just worked.",
    name: "Maya Chen",
    role: "Founder, Lattice",
    initials: "MC",
    gradient: "from-violet-500 to-fuchsia-500",
  },
  {
    quote:
      "Replaces three weekends of yak-shaving. The pricing page alone saved me a day.",
    name: "Devon Patel",
    role: "Indie hacker",
    initials: "DP",
    gradient: "from-cyan-500 to-blue-500",
  },
  {
    quote:
      "Clean code, sensible defaults, no magic. Exactly what a starter should be.",
    name: "Ana Souza",
    role: "Staff engineer, Ribbon",
    initials: "AS",
    gradient: "from-emerald-500 to-teal-500",
  },
];

export function Testimonials() {
  return (
    <section className="border-t py-20 md:py-28">
      <div className="container">
        <FadeUp className="mx-auto max-w-2xl text-center">
          <p className="text-sm font-medium uppercase tracking-[0.18em] text-primary">
            Loved by founders
          </p>
          <h2 className="mt-3 text-balance text-3xl font-semibold tracking-tight md:text-5xl">
            Founders are shipping faster
          </h2>
        </FadeUp>

        <Stagger className="mt-12 grid gap-5 md:grid-cols-3">
          {testimonials.map((t) => (
            <StaggerItem key={t.name}>
              <figure className="flex h-full flex-col rounded-2xl border bg-card p-6 transition-shadow hover:shadow-md">
                <div className="mb-4 flex gap-0.5 text-amber-400">
                  {[0, 1, 2, 3, 4].map((i) => (
                    <Star key={i} className="size-4 fill-amber-400" />
                  ))}
                </div>
                <blockquote className="flex-1 text-sm leading-relaxed text-foreground/90">
                  &ldquo;{t.quote}&rdquo;
                </blockquote>
                <figcaption className="mt-6 flex items-center gap-3">
                  <div
                    className={`grid size-9 place-items-center rounded-full bg-gradient-to-br ${t.gradient} text-xs font-semibold text-white`}
                  >
                    {t.initials}
                  </div>
                  <div className="text-sm">
                    <div className="font-medium">{t.name}</div>
                    <div className="text-xs text-muted-foreground">
                      {t.role}
                    </div>
                  </div>
                </figcaption>
              </figure>
            </StaggerItem>
          ))}
        </Stagger>
      </div>
    </section>
  );
}
