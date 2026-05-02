import type { Metadata } from "next";

import { auth } from "@clerk/nextjs/server";
import { Navbar } from "@/components/marketing/navbar";
import { Footer } from "@/components/marketing/footer";
import { PricingTable } from "@/components/marketing/pricing-table";
import { FAQ } from "@/components/marketing/faq";
import { featureFlags } from "@/lib/env";

export const metadata: Metadata = {
  title: "Pricing",
  description: "Simple, transparent pricing. Start free.",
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
            <h1 className="text-4xl font-bold tracking-tight md:text-5xl">
              Pricing
            </h1>
            <p className="mt-4 text-muted-foreground">
              Start free. Upgrade when you have customers.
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
