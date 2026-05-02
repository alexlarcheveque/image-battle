import Link from "next/link";
import { ArrowRight, BookOpen, CreditCard, Settings } from "lucide-react";
import { currentUser } from "@clerk/nextjs/server";

import { Topbar } from "@/components/app/topbar";
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import { featureFlags } from "@/lib/env";

const quickLinks = [
  {
    href: "/dashboard/billing",
    title: "Billing",
    description: "Manage your subscription and invoices.",
    icon: CreditCard,
  },
  {
    href: "/dashboard/settings",
    title: "Settings",
    description: "Update your profile and preferences.",
    icon: Settings,
  },
  {
    href: "/blog",
    title: "Read the docs",
    description: "Recipes, patterns, and changelog.",
    icon: BookOpen,
  },
];

export default async function DashboardPage() {
  let firstName: string | null = null;
  if (featureFlags.clerkEnabled) {
    const user = await currentUser();
    firstName = user?.firstName ?? user?.username ?? null;
  }

  return (
    <>
      <Topbar title="Dashboard" />
      <main className="container max-w-5xl py-10">
        <div className="mb-8">
          <h2 className="text-2xl font-semibold">
            Welcome{firstName ? `, ${firstName}` : ""} 👋
          </h2>
          <p className="mt-1 text-muted-foreground">
            This is your starter dashboard. Replace it with the actual product.
          </p>
        </div>
        <div className="grid gap-4 md:grid-cols-3">
          {quickLinks.map((link) => (
            <Link key={link.href} href={link.href} className="group">
              <Card className="h-full transition-colors group-hover:border-primary">
                <CardHeader>
                  <link.icon className="size-5 text-primary" />
                  <CardTitle className="mt-3 text-base">{link.title}</CardTitle>
                  <CardDescription>{link.description}</CardDescription>
                </CardHeader>
                <CardContent className="flex justify-end pt-0 text-sm text-muted-foreground">
                  <ArrowRight className="size-4 transition-transform group-hover:translate-x-1" />
                </CardContent>
              </Card>
            </Link>
          ))}
        </div>
      </main>
    </>
  );
}
