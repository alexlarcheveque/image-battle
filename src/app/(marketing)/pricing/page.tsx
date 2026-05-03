import type { Metadata } from "next";

import { auth } from "@clerk/nextjs/server";
import { Navbar } from "@/components/marketing/navbar";
import { Footer } from "@/components/marketing/footer";
import { PricingTable } from "@/components/marketing/pricing-table";
import { FAQ } from "@/components/marketing/faq";
import { featureFlags } from "@/lib/env";
import { billingModel } from "@/lib/site-config";

export const metadata: Metadata = {
  title: "Pricing",
  description: "Pay once. Ship forever.",
};

export default async function PricingPage() {
  let authed = false;
  if (featureFlags.clerkEnabled) {
    const { userId } = await auth();
    authed = Boolean(userId);
  }

  return (
    <>
      <Navbar />
      <main className="py-16 md:py-24">
        <div className="container max-w-5xl">
          <div className="mx-auto mb-12 max-w-2xl text-center">
            <p className="text-sm font-medium uppercase tracking-[0.18em] text-primary">
              Pricing
            </p>
            <h1 className="mt-3 text-balance text-4xl font-semibold tracking-tight md:text-6xl">
              {billingModel === "one_time"
                ? "Pay once. Ship forever."
                : "Simple, predictable pricing."}
            </h1>
            <p className="mx-auto mt-4 max-w-xl text-balance text-muted-foreground">
              {billingModel === "one_time"
                ? "One purchase, full source, lifetime updates within v1."
                : "Start free. Upgrade when you have customers."}
            </p>
          </div>
          <PricingTable authed={authed} />
        </div>
        <FAQ />
      </main>
      <Footer />
    </>
  );
}
