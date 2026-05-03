import { auth } from "@clerk/nextjs/server";

import { Navbar } from "@/components/marketing/navbar";
import { Hero } from "@/components/marketing/hero";
import { TrustBar } from "@/components/marketing/trust-bar";
import { Features } from "@/components/marketing/features";
import { CodePreview } from "@/components/marketing/code-preview";
import { Testimonials } from "@/components/marketing/testimonials";
import { PricingTable } from "@/components/marketing/pricing-table";
import { FAQ } from "@/components/marketing/faq";
import { CTA } from "@/components/marketing/cta";
import { Footer } from "@/components/marketing/footer";
import { FadeUp } from "@/components/motion-primitives";
import { billingModel } from "@/lib/site-config";
import { featureFlags } from "@/lib/env";

export default async function HomePage() {
  let authed = false;
  if (featureFlags.clerkEnabled) {
    const { userId } = await auth();
    authed = Boolean(userId);
  }

  return (
    <>
      <Navbar />
      <main>
        <Hero />
        <TrustBar />
        <Features />
        <CodePreview />

        <section id="pricing" className="border-t py-20 md:py-28">
          <div className="container">
            <FadeUp className="mx-auto mb-12 max-w-2xl text-center">
              <p className="text-sm font-medium uppercase tracking-[0.18em] text-primary">
                Pricing
              </p>
              <h2 className="mt-3 text-balance text-3xl font-semibold tracking-tight md:text-5xl">
                {billingModel === "one_time"
                  ? "Pay once. Ship forever."
                  : "Simple, predictable pricing."}
              </h2>
              <p className="mx-auto mt-4 max-w-xl text-balance text-muted-foreground">
                {billingModel === "one_time"
                  ? "One purchase, full source, lifetime updates within v1. Pick the tier that matches how you ship."
                  : "Start free. Upgrade when you have customers."}
              </p>
            </FadeUp>
            <PricingTable authed={authed} />
          </div>
        </section>

        <Testimonials />
        <FAQ />
        <CTA />
      </main>
      <Footer />
    </>
  );
}
