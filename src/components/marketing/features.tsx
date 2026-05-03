import {
  Check,
  CreditCard,
  Database,
  Lock,
  Mail,
  Moon,
  PenLine,
  Sparkles,
  Sun,
} from "lucide-react";

import { cn } from "@/lib/utils";
import { FadeUp } from "@/components/motion-primitives";

export function Features() {
  return (
    <section id="features" className="relative border-t py-20 md:py-28">
      <div className="container">
        <FadeUp className="mx-auto max-w-2xl text-center">
          <p className="text-sm font-medium uppercase tracking-[0.18em] text-primary">
            What&apos;s included
          </p>
          <h2 className="mt-3 text-balance text-3xl font-semibold tracking-tight md:text-5xl">
            Everything you need.{" "}
            <span className="text-muted-foreground">Nothing you don&apos;t.</span>
          </h2>
          <p className="mx-auto mt-4 max-w-xl text-balance text-muted-foreground">
            Six weekends of yak-shaving, condensed into one repo. Replace any
            piece — every integration is one file.
          </p>
        </FadeUp>

        <div className="mt-14 grid gap-4 md:grid-cols-6 md:grid-rows-2 md:[&>*]:min-h-[260px]">
          <BentoCard className="md:col-span-3 md:row-span-2">
            <BentoHeader
              icon={Lock}
              eyebrow="Auth"
              title="Sign-in, sign-up, sessions"
              description="Clerk wired with OAuth, magic links, protected routes, and a webhook that syncs every user to your DB."
            />
            <AuthVisual />
          </BentoCard>

          <BentoCard className="md:col-span-3">
            <BentoHeader
              icon={CreditCard}
              eyebrow="Payments"
              title="Stripe Checkout & portal"
              description="One-time or subscription, configurable in site-config. Webhook updates state. Customer portal included."
            />
            <PaymentsVisual />
          </BentoCard>

          <BentoCard className="md:col-span-2">
            <BentoHeader
              icon={Database}
              eyebrow="Database"
              title="Drizzle + Postgres"
            />
            <pre className="mt-3 overflow-hidden rounded-lg border bg-muted/40 p-3 font-mono text-[11px] leading-relaxed text-foreground/90">
              <span className="text-primary">export const</span> users ={" "}
              <span className="text-primary">pgTable</span>(
              <span className="text-emerald-600 dark:text-emerald-400">
                &quot;users&quot;
              </span>
              , {"{"}
              {"\n  "}id: serial().primaryKey(),
              {"\n  "}email: text().notNull(),
              {"\n  "}clerkId: text().unique(),
              {"\n"}
              {"}"});
            </pre>
          </BentoCard>

          <BentoCard className="md:col-span-2">
            <BentoHeader
              icon={Mail}
              eyebrow="Email"
              title="Resend + React Email"
            />
            <div className="mt-3 space-y-2">
              {[
                "Welcome email",
                "Waitlist confirmation",
                "Stripe receipt",
              ].map((t) => (
                <div
                  key={t}
                  className="flex items-center gap-2 rounded-md border bg-background/60 px-3 py-2 text-xs"
                >
                  <Check className="size-3.5 text-emerald-500" />
                  {t}
                </div>
              ))}
            </div>
          </BentoCard>

          <BentoCard className="md:col-span-2">
            <BentoHeader
              icon={Sparkles}
              eyebrow="Polish"
              title="Dark mode + analytics"
            />
            <DarkModeVisual />
          </BentoCard>
        </div>

        <FadeUp delay={0.1} className="mt-10 grid gap-4 sm:grid-cols-3">
          <MiniFeature icon={PenLine}>
            MDX blog with sitemap, robots.txt, and OG image
          </MiniFeature>
          <MiniFeature icon={Mail}>
            Waitlist + newsletter capture, persisted to DB
          </MiniFeature>
          <MiniFeature icon={Check}>
            Terms + Privacy stubs and legal-friendly defaults
          </MiniFeature>
        </FadeUp>
      </div>
    </section>
  );
}

function BentoCard({
  className,
  children,
}: {
  className?: string;
  children: React.ReactNode;
}) {
  return (
    <FadeUp
      className={cn(
        "group relative flex flex-col overflow-hidden rounded-2xl border bg-card p-6 transition-all hover:border-primary/40 hover:shadow-lg hover:shadow-primary/5",
        className,
      )}
    >
      <div
        aria-hidden
        className="pointer-events-none absolute inset-x-0 -top-px h-px bg-gradient-to-r from-transparent via-primary/40 to-transparent opacity-0 transition-opacity group-hover:opacity-100"
      />
      {children}
    </FadeUp>
  );
}

function BentoHeader({
  icon: Icon,
  eyebrow,
  title,
  description,
}: {
  icon: React.ComponentType<{ className?: string }>;
  eyebrow: string;
  title: string;
  description?: string;
}) {
  return (
    <div>
      <div className="flex items-center gap-2 text-xs font-medium uppercase tracking-[0.14em] text-primary">
        <Icon className="size-3.5" />
        {eyebrow}
      </div>
      <h3 className="mt-3 text-lg font-semibold tracking-tight md:text-xl">
        {title}
      </h3>
      {description && (
        <p className="mt-2 max-w-md text-sm text-muted-foreground">
          {description}
        </p>
      )}
    </div>
  );
}

function MiniFeature({
  icon: Icon,
  children,
}: {
  icon: React.ComponentType<{ className?: string }>;
  children: React.ReactNode;
}) {
  return (
    <div className="flex items-start gap-3 rounded-xl border bg-card p-4">
      <div className="grid size-8 shrink-0 place-items-center rounded-md bg-primary/10 text-primary">
        <Icon className="size-4" />
      </div>
      <p className="text-sm text-muted-foreground">{children}</p>
    </div>
  );
}

function AuthVisual() {
  return (
    <div className="relative mt-6 flex flex-1 items-center justify-center">
      <div className="absolute inset-0 -z-10 bg-[radial-gradient(circle_at_50%_50%,hsl(var(--primary)/0.15),transparent_60%)]" />
      <div className="w-full max-w-xs rounded-xl border bg-background/80 p-5 shadow-sm backdrop-blur">
        <div className="text-sm font-semibold">Welcome back</div>
        <div className="mt-1 text-xs text-muted-foreground">
          Sign in to your account
        </div>
        <div className="mt-4 space-y-2">
          {["Continue with Google", "Continue with GitHub"].map((t) => (
            <div
              key={t}
              className="rounded-md border bg-background px-3 py-2 text-xs font-medium"
            >
              {t}
            </div>
          ))}
        </div>
        <div className="my-3 flex items-center gap-2 text-[10px] text-muted-foreground">
          <span className="h-px flex-1 bg-border" />
          OR
          <span className="h-px flex-1 bg-border" />
        </div>
        <div className="rounded-md border bg-background px-3 py-2 text-xs text-muted-foreground">
          you@example.com
        </div>
        <div className="mt-2 rounded-md bg-primary px-3 py-2 text-center text-xs font-medium text-primary-foreground">
          Continue
        </div>
      </div>
    </div>
  );
}

function PaymentsVisual() {
  return (
    <div className="mt-5 grid grid-cols-2 gap-3">
      <div className="rounded-lg border bg-background/60 p-3 text-xs">
        <div className="text-muted-foreground">Plan</div>
        <div className="mt-1 font-semibold">Studio</div>
        <div className="mt-2 text-2xl font-semibold tracking-tight">
          $399
          <span className="ml-1 text-xs font-normal text-muted-foreground">
            once
          </span>
        </div>
      </div>
      <div className="space-y-2 rounded-lg border bg-background/60 p-3 text-xs">
        <div className="flex items-center justify-between">
          <span className="text-muted-foreground">Card</span>
          <span className="font-mono">•••• 4242</span>
        </div>
        <div className="flex items-center justify-between">
          <span className="text-muted-foreground">Status</span>
          <span className="inline-flex items-center gap-1 text-emerald-500">
            <span className="size-1.5 rounded-full bg-emerald-500" />
            Paid
          </span>
        </div>
        <div className="rounded-md bg-primary px-2 py-1.5 text-center text-xs font-medium text-primary-foreground">
          Pay $399
        </div>
      </div>
    </div>
  );
}

function DarkModeVisual() {
  return (
    <div className="mt-5 flex flex-1 items-center justify-center gap-3">
      <div className="rounded-lg border bg-white p-3 text-slate-900">
        <Sun className="size-4 text-amber-500" />
        <div className="mt-3 h-1.5 w-16 rounded-full bg-slate-200" />
        <div className="mt-1.5 h-1.5 w-12 rounded-full bg-slate-200" />
      </div>
      <div className="rounded-lg border border-white/10 bg-[#0c0c0e] p-3 text-white">
        <Moon className="size-4 text-violet-300" />
        <div className="mt-3 h-1.5 w-16 rounded-full bg-white/20" />
        <div className="mt-1.5 h-1.5 w-12 rounded-full bg-white/20" />
      </div>
    </div>
  );
}
