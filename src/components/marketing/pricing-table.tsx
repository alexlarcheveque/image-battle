"use client";

import { useState } from "react";
import Link from "next/link";
import { Check } from "lucide-react";
import { toast } from "sonner";

import { Button } from "@/components/ui/button";
import { Tabs, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { cn, formatCurrency } from "@/lib/utils";
import { pricingTiers, type PricingTier } from "@/lib/site-config";

export function PricingTable({ authed = false }: { authed?: boolean }) {
  const [interval, setInterval] = useState<"monthly" | "yearly">("monthly");

  return (
    <div className="flex flex-col items-center gap-10">
      <Tabs
        value={interval}
        onValueChange={(v) => setInterval(v as "monthly" | "yearly")}
      >
        <TabsList>
          <TabsTrigger value="monthly">Monthly</TabsTrigger>
          <TabsTrigger value="yearly">
            Yearly <span className="ml-1 text-xs text-emerald-500">−2 mo</span>
          </TabsTrigger>
        </TabsList>
      </Tabs>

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
  const price = interval === "monthly" ? tier.monthlyPrice : tier.yearlyPrice;
  const isFree = tier.id === "hobby";

  async function handleSubscribe() {
    const priceId = tier.stripePriceIds[interval];
    if (!priceId) {
      toast.error(
        "Stripe price ID not configured. Add it to your env to enable checkout.",
      );
      return;
    }
    if (!authed) {
      window.location.href = `/sign-in?redirect_url=/pricing`;
      return;
    }
    try {
      const res = await fetch("/api/stripe/checkout", {
        method: "POST",
        headers: { "content-type": "application/json" },
        body: JSON.stringify({ priceId }),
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
        "flex flex-col rounded-2xl border bg-background p-6 shadow-sm",
        tier.highlighted && "border-primary shadow-lg ring-1 ring-primary",
      )}
    >
      <div className="mb-4 flex items-baseline justify-between">
        <h3 className="text-lg font-semibold">{tier.name}</h3>
        {tier.highlighted && (
          <span className="rounded-full bg-primary/10 px-2 py-0.5 text-xs font-medium text-primary">
            Most popular
          </span>
        )}
      </div>
      <p className="text-sm text-muted-foreground">{tier.description}</p>
      <div className="my-6">
        <span className="text-4xl font-bold tracking-tight">
          {isFree ? "$0" : formatCurrency(price)}
        </span>
        <span className="ml-1 text-sm text-muted-foreground">
          /{interval === "monthly" ? "mo" : "yr"}
        </span>
      </div>
      <ul className="mb-6 flex-1 space-y-2 text-sm">
        {tier.features.map((f) => (
          <li key={f} className="flex items-start gap-2">
            <Check className="mt-0.5 size-4 shrink-0 text-emerald-500" />
            <span>{f}</span>
          </li>
        ))}
      </ul>
      {isFree ? (
        <Button asChild variant="outline" className="w-full">
          <Link href="/sign-up">{tier.cta}</Link>
        </Button>
      ) : (
        <Button
          onClick={handleSubscribe}
          variant={tier.highlighted ? "default" : "outline"}
          className="w-full"
        >
          {tier.cta}
        </Button>
      )}
    </div>
  );
}
