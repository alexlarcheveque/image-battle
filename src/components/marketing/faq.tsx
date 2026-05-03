"use client";

import * as Accordion from "@radix-ui/react-accordion";
import { Plus } from "lucide-react";

import { cn } from "@/lib/utils";
import { FadeUp } from "@/components/motion-primitives";

const faqs = [
  {
    q: "Is this a one-time purchase or a subscription?",
    a: "ShipKit is a one-time purchase. You get the full source, MIT-licensed, plus lifetime updates within v1. No recurring charges.",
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
    q: "What if I want subscription pricing for my SaaS?",
    a: "Flip `billingModel` in src/lib/site-config.ts from 'one_time' to 'subscription'. The pricing table, Stripe checkout route, and webhook handler all adapt — no other changes needed.",
  },
  {
    q: "Where do I host the database?",
    a: "Anywhere that speaks Postgres. We recommend Neon for serverless or Supabase if you also want their auth and storage. Just paste your connection string into DATABASE_URL.",
  },
  {
    q: "Can I use this for client work?",
    a: "Yes — on the Agency tier. Solo and Studio tiers cover your own products; Agency adds white-label rights and unlimited client projects.",
  },
];

export function FAQ() {
  return (
    <section className="border-t py-20 md:py-28">
      <div className="container max-w-3xl">
        <FadeUp className="text-center">
          <p className="text-sm font-medium uppercase tracking-[0.18em] text-primary">
            FAQ
          </p>
          <h2 className="mt-3 text-balance text-3xl font-semibold tracking-tight md:text-5xl">
            Frequently asked questions
          </h2>
          <p className="mt-4 text-muted-foreground">
            Have another question?{" "}
            <a className="underline underline-offset-4" href="mailto:hello@example.com">
              Email us
            </a>
            .
          </p>
        </FadeUp>

        <FadeUp delay={0.05} className="mt-10">
          <Accordion.Root
            type="single"
            collapsible
            className="rounded-2xl border bg-card divide-y"
          >
            {faqs.map((item, i) => (
              <Accordion.Item key={item.q} value={`item-${i}`}>
                <Accordion.Header>
                  <Accordion.Trigger
                    className={cn(
                      "group flex w-full items-center justify-between gap-4 p-6 text-left font-medium transition-colors hover:text-foreground",
                      "data-[state=open]:text-foreground",
                    )}
                  >
                    {item.q}
                    <Plus className="size-4 shrink-0 text-muted-foreground transition-transform duration-300 group-data-[state=open]:rotate-45" />
                  </Accordion.Trigger>
                </Accordion.Header>
                <Accordion.Content className="overflow-hidden text-sm text-muted-foreground data-[state=closed]:animate-accordion-up data-[state=open]:animate-accordion-down">
                  <p className="px-6 pb-6">{item.a}</p>
                </Accordion.Content>
              </Accordion.Item>
            ))}
          </Accordion.Root>
        </FadeUp>
      </div>
    </section>
  );
}
