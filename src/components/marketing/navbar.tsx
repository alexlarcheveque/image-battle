"use client";

import Link from "next/link";
import { useState } from "react";
import { Menu, Rocket } from "lucide-react";

import { Button } from "@/components/ui/button";
import {
  Sheet,
  SheetContent,
  SheetTitle,
  SheetTrigger,
} from "@/components/ui/sheet";
import { ThemeToggle } from "@/components/theme-toggle";
import { siteConfig, marketingNav } from "@/lib/site-config";
import { featureFlags } from "@/lib/env";
import { AuthSlot } from "@/components/marketing/auth-slot";

export function Navbar() {
  const [open, setOpen] = useState(false);

  return (
    <header className="sticky top-0 z-40 w-full border-b border-border/40 bg-background/70 backdrop-blur-xl supports-[backdrop-filter]:bg-background/60">
      <div className="container flex h-14 items-center justify-between">
        <div className="flex items-center gap-8">
          <Link
            href="/"
            className="flex items-center gap-2 font-semibold tracking-tight"
          >
            <span className="grid size-7 place-items-center rounded-md bg-gradient-to-br from-primary to-secondary text-primary-foreground shadow-sm">
              <Rocket className="size-4" />
            </span>
            <span>{siteConfig.name}</span>
          </Link>
          <nav className="hidden items-center gap-6 text-sm md:flex">
            {marketingNav.map((item) => (
              <Link
                key={item.href}
                href={item.href}
                className="text-muted-foreground transition-colors hover:text-foreground"
              >
                {item.title}
              </Link>
            ))}
          </nav>
        </div>

        <div className="flex items-center gap-1.5">
          <div className="hidden items-center gap-1.5 md:flex">
            <ThemeToggle />
            {featureFlags.clerkEnabled ? (
              <AuthSlot />
            ) : (
              <Button asChild size="sm">
                <Link href="/dashboard">Dashboard</Link>
              </Button>
            )}
          </div>

          <Sheet open={open} onOpenChange={setOpen}>
            <SheetTrigger asChild>
              <Button
                variant="ghost"
                size="icon"
                aria-label="Open menu"
                className="md:hidden"
              >
                <Menu className="size-5" />
              </Button>
            </SheetTrigger>
            <SheetContent side="right">
              <SheetTitle className="sr-only">Menu</SheetTitle>
              <div className="mt-2 flex items-center gap-2 font-semibold">
                <span className="grid size-7 place-items-center rounded-md bg-gradient-to-br from-primary to-secondary text-primary-foreground">
                  <Rocket className="size-4" />
                </span>
                {siteConfig.name}
              </div>
              <nav className="mt-8 flex flex-col gap-1">
                {marketingNav.map((item) => (
                  <Link
                    key={item.href}
                    href={item.href}
                    onClick={() => setOpen(false)}
                    className="rounded-md px-3 py-2 text-base font-medium text-foreground/80 hover:bg-accent hover:text-foreground"
                  >
                    {item.title}
                  </Link>
                ))}
              </nav>
              <div className="mt-6 flex items-center justify-between border-t pt-6">
                <ThemeToggle />
                {featureFlags.clerkEnabled ? (
                  <div className="flex gap-2">
                    <AuthSlot />
                  </div>
                ) : (
                  <Button asChild size="sm">
                    <Link href="/dashboard" onClick={() => setOpen(false)}>
                      Dashboard
                    </Link>
                  </Button>
                )}
              </div>
            </SheetContent>
          </Sheet>
        </div>
      </div>
    </header>
  );
}
