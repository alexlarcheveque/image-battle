import Link from "next/link";
import { ArrowRight, Github } from "lucide-react";

import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { siteConfig } from "@/lib/site-config";

export function Hero() {
  return (
    <section className="relative overflow-hidden">
      <div className="container flex flex-col items-center gap-6 py-24 text-center md:py-32">
        <Badge variant="secondary" className="rounded-full px-4 py-1">
          ✦ Built for indie hackers
        </Badge>
        <h1 className="max-w-4xl text-balance text-4xl font-bold tracking-tight md:text-6xl lg:text-7xl">
          {siteConfig.tagline}
        </h1>
        <p className="max-w-2xl text-balance text-base text-muted-foreground md:text-lg">
          {siteConfig.description}
        </p>
        <div className="mt-2 flex flex-col gap-3 sm:flex-row">
          <Button asChild size="xl">
            <Link href="/sign-up">
              Start shipping
              <ArrowRight className="size-4" />
            </Link>
          </Button>
          <Button asChild size="xl" variant="outline">
            <Link href={siteConfig.links.github} target="_blank" rel="noreferrer">
              <Github className="size-4" />
              Star on GitHub
            </Link>
          </Button>
        </div>
        <p className="mt-2 text-xs text-muted-foreground">
          MIT licensed · Fork it, brand it, ship it.
        </p>
      </div>
      <div
        aria-hidden
        className="pointer-events-none absolute inset-x-0 top-0 -z-10 h-[600px] bg-[radial-gradient(ellipse_60%_60%_at_50%_0%,hsl(var(--primary)/0.15),transparent)]"
      />
    </section>
  );
}
