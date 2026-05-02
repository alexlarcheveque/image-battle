import type { Metadata } from "next";

import { Navbar } from "@/components/marketing/navbar";
import { Footer } from "@/components/marketing/footer";
import { siteConfig } from "@/lib/site-config";

export const metadata: Metadata = { title: "Privacy Policy" };

export default function PrivacyPage() {
  return (
    <>
      <Navbar />
      <main className="container max-w-3xl py-16 md:py-24">
        <article className="prose prose-neutral max-w-none dark:prose-invert">
          <h1>Privacy Policy</h1>
          <p className="text-muted-foreground">
            Last updated: {new Date().toLocaleDateString()}
          </p>
          <p>
            <strong>This is a placeholder.</strong> Replace it with a privacy
            policy reviewed by an attorney before going live.
          </p>
          <h2>What we collect</h2>
          <p>
            Account info (name, email), usage analytics, and billing details
            processed by Stripe.
          </p>
          <h2>How we use it</h2>
          <p>
            To operate {siteConfig.name}, send transactional email, and improve
            the product. We do not sell personal data.
          </p>
          <h2>Subprocessors</h2>
          <ul>
            <li>Clerk — authentication</li>
            <li>Stripe — payments</li>
            <li>Resend — transactional email</li>
            <li>PostHog — product analytics</li>
            <li>Vercel — hosting</li>
          </ul>
          <h2>Your rights</h2>
          <p>
            You can request deletion or export of your data at any time by
            emailing{" "}
            <a href="mailto:privacy@example.com">privacy@example.com</a>.
          </p>
        </article>
      </main>
      <Footer />
    </>
  );
}
