"use client";

import { useState } from "react";
import { Check, Sparkles } from "lucide-react";
import { toast } from "sonner";

import { Button } from "@/components/ui/button";
import { Tabs, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { cn, formatCurrency } from "@/lib/utils";
import {
  billingModel,
  pricingTiers,
  type PricingTier,
} from "@/lib/site-config";

export function PricingTable({ authed = false }: { authed?: boolean }) {
  const [interval, setInterval] = useState<"monthly" | "yearly">("monthly");

  return (
    <div className="flex flex-col items-center gap-10">
      {billingModel === "subscription" && (
        <Tabs
          value={interval}
          onValueChange={(v) => setInterval(v as "monthly" | "yearly")}
        >
          <TabsList>
            <TabsTrigger value="monthly">Monthly</TabsTrigger>
            <TabsTrigger value="yearly">
              Yearly{" "}
              <span className="ml-1 text-xs text-emerald-500">−2 mo</span>
            </TabsTrigger>
          </TabsList>
        </Tabs>
      )}

      <div className="grid w-full gap-6 md:grid-cols-3">
        {pricingTiers.map((tier) => (
          <PricingCard
            key={tier.id}
            tier={tier}
            interval={interval}
            authed={authed}
          />
        ))}
      </div>

      <p className="max-w-md text-center text-xs text-muted-foreground">
        {billingModel === "one_time"
          ? "All plans include the full source. Pay once. Lifetime updates within v1."
          : "All plans cancel any time from your customer portal."}
      </p>
    </div>
  );
}

function PricingCard({
  tier,
  interval,
  authed,
}: {
  tier: PricingTier;
  interval: "monthly" | "yearly";
  authed: boolean;
}) {
  const isOneTime = billingModel === "one_time";
  const price = isOneTime
    ? tier.price
    : interval === "yearly" && tier.yearlyPrice
      ? tier.yearlyPrice
      : tier.price;

  const priceSuffix = isOneTime
    ? "once"
    : interval === "monthly"
      ? "/ mo"
      : "/ yr";

  const isFree = price === 0;

  async function handleSubscribe() {
    const priceId = tier.stripePriceIds.primary;
    if (!priceId) {
      toast.error(
        "Stripe price ID not configured. Add it to your env to enable checkout.",
      );
      return;
    }
    if (!authed && !isOneTime) {
      window.location.href = `/sign-in?redirect_url=/#pricing`;
      return;
    }
    try {
      const res = await fetch("/api/stripe/checkout", {
        method: "POST",
        headers: { "content-type": "application/json" },
        body: JSON.stringify({
          priceId,
          mode: isOneTime ? "payment" : "subscription",
        }),
      });
      const data = await res.json();
      if (data.url) window.location.href = data.url;
      else toast.error(data.error ?? "Could not start checkout.");
    } catch {
      toast.error("Something went wrong starting checkout.");
    }
  }

  return (
    <div
      className={cn(
        "relative flex flex-col rounded-2xl border bg-card p-6 transition-all",
        tier.highlighted
          ? "border-primary/60 shadow-xl shadow-primary/10 ring-1 ring-primary/40"
          : "hover:border-border hover:shadow-md",
      )}
    >
      {tier.highlighted && (
        <div className="absolute -top-3 left-1/2 inline-flex -translate-x-1/2 items-center gap-1 rounded-full border border-primary/40 bg-background px-3 py-1 text-[11px] font-medium text-primary shadow">
          <Sparkles className="size-3" />
          Most popular
        </div>
      )}

      <div className="mb-1 flex items-baseline justify-between">
        <h3 className="text-lg font-semibold">{tier.name}</h3>
      </div>
      <p className="text-sm text-muted-foreground">{tier.description}</p>

      <div className="my-6 flex items-baseline gap-1">
        <span className="text-5xl font-semibold tracking-tight">
          {isFree ? "$0" : formatCurrency(price)}
        </span>
        <span className="text-sm text-muted-foreground">{priceSuffix}</span>
      </div>

      <ul className="mb-6 flex-1 space-y-2.5 text-sm">
        {tier.features.map((f) => (
          <li key={f} className="flex items-start gap-2">
            <Check className="mt-0.5 size-4 shrink-0 text-emerald-500" />
            <span className="text-foreground/90">{f}</span>
          </li>
        ))}
      </ul>

      <Button
        onClick={handleSubscribe}
        size="lg"
        variant={tier.highlighted ? "default" : "outline"}
        className={cn(
          "w-full",
          tier.highlighted && "shadow-lg shadow-primary/20",
        )}
      >
        {tier.cta}
      </Button>
    </div>
  );
}
