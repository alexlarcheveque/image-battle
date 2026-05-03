import Link from "next/link";
import { ArrowRight, Github } from "lucide-react";

import { Button } from "@/components/ui/button";
import { siteConfig } from "@/lib/site-config";
import { FadeUp } from "@/components/motion-primitives";

export function CTA() {
  return (
    <section className="py-20 md:py-28">
      <div className="container">
        <FadeUp>
          <div className="relative overflow-hidden rounded-3xl border bg-card p-10 text-center md:p-16">
            <div
              aria-hidden
              className="pointer-events-none absolute inset-0 -z-10 gradient-mesh opacity-90"
            />
            <div
              aria-hidden
              className="pointer-events-none absolute inset-0 -z-10 grid-bg"
            />

            <div className="mx-auto inline-flex items-center gap-2 rounded-full border bg-background/60 px-3 py-1 text-xs font-medium text-muted-foreground backdrop-blur">
              <span className="size-1.5 rounded-full bg-emerald-500" />
              Available now · v1.0
            </div>

            <h2 className="mt-6 text-balance text-4xl font-semibold tracking-tight md:text-6xl">
              Stop configuring.{" "}
              <span className="gradient-text">Start shipping.</span>
            </h2>
            <p className="mx-auto mt-5 max-w-xl text-balance text-muted-foreground md:text-lg">
              Clone the repo, drop in your env vars, and go from idea to live
              product in a single weekend.
            </p>

            <div className="mt-8 flex flex-col items-center justify-center gap-3 sm:flex-row">
              <Button
                asChild
                size="xl"
                className="group shadow-lg shadow-primary/20"
              >
                <Link href="#pricing">
                  Get ShipKit
                  <ArrowRight className="size-4 transition-transform group-hover:translate-x-0.5" />
                </Link>
              </Button>
              <Button asChild size="xl" variant="outline">
                <Link
                  href={siteConfig.links.github}
                  target="_blank"
                  rel="noreferrer"
                >
                  <Github className="size-4" />
                  Star on GitHub
                </Link>
              </Button>
            </div>
          </div>
        </FadeUp>
      </div>
    </section>
  );
}
