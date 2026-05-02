import Link from "next/link";
import { ArrowRight } from "lucide-react";

import { Button } from "@/components/ui/button";

export function CTA() {
  return (
    <section className="py-20 md:py-24">
      <div className="container">
        <div className="rounded-2xl border bg-gradient-to-br from-primary/10 via-background to-background p-10 text-center md:p-16">
          <h2 className="text-balance text-3xl font-bold tracking-tight md:text-4xl">
            Stop configuring. Start shipping.
          </h2>
          <p className="mx-auto mt-4 max-w-xl text-balance text-muted-foreground">
            Clone the repo, drop in your env vars, and go from idea to live
            product in a single weekend.
          </p>
          <div className="mt-8 flex justify-center">
            <Button asChild size="xl">
              <Link href="/sign-up">
                Get the starter
                <ArrowRight className="size-4" />
              </Link>
            </Button>
          </div>
        </div>
      </div>
    </section>
  );
}
