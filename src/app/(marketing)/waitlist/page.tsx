import type { Metadata } from "next";

import { Navbar } from "@/components/marketing/navbar";
import { Footer } from "@/components/marketing/footer";
import { WaitlistForm } from "@/components/marketing/waitlist-form";
import { siteConfig } from "@/lib/site-config";

export const metadata: Metadata = {
  title: "Join the waitlist",
  description: `Be the first to ship with ${siteConfig.name}.`,
};

export default function WaitlistPage() {
  return (
    <>
      <Navbar />
      <main className="container flex min-h-[70vh] max-w-2xl flex-col items-center justify-center gap-6 py-20 text-center">
        <h1 className="text-balance text-4xl font-bold tracking-tight md:text-5xl">
          Be first in line.
        </h1>
        <p className="text-balance text-muted-foreground">
          We&apos;re polishing the final pieces of {siteConfig.name}. Drop your
          email and we&apos;ll send you a launch invite.
        </p>
        <WaitlistForm />
        <p className="text-xs text-muted-foreground">
          No spam. Unsubscribe with one click.
        </p>
      </main>
      <Footer />
    </>
  );
}
