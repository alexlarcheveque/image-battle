import type { Metadata } from "next";

import { Navbar } from "@/components/marketing/navbar";
import { Footer } from "@/components/marketing/footer";
import { siteConfig } from "@/lib/site-config";

export const metadata: Metadata = { title: "Terms of Service" };

export default function TermsPage() {
  return (
    <>
      <Navbar />
      <main className="container max-w-3xl py-16 md:py-24">
        <article className="prose prose-neutral max-w-none dark:prose-invert">
          <h1>Terms of Service</h1>
          <p className="text-muted-foreground">
            Last updated: {new Date().toLocaleDateString()}
          </p>
          <p>
            <strong>This is a placeholder.</strong> Replace it with terms
            reviewed by an attorney before going live. {siteConfig.name} is not
            responsible for terms drafted from this stub.
          </p>
          <h2>1. Use of the service</h2>
          <p>
            By accessing {siteConfig.name}, you agree to use it in accordance
            with applicable laws and these terms.
          </p>
          <h2>2. Accounts</h2>
          <p>
            You are responsible for safeguarding your account credentials and
            for any activity that occurs under your account.
          </p>
          <h2>3. Subscriptions</h2>
          <p>
            Paid plans renew automatically. You can cancel any time from your
            billing portal; cancellation takes effect at the end of the current
            billing period.
          </p>
          <h2>4. Termination</h2>
          <p>
            We may suspend or terminate accounts that violate these terms or
            applicable law.
          </p>
          <h2>5. Contact</h2>
          <p>
            Questions about these terms? Email{" "}
            <a href="mailto:hello@example.com">hello@example.com</a>.
          </p>
        </article>
      </main>
      <Footer />
    </>
  );
}
