import Link from "next/link";
import { auth } from "@clerk/nextjs/server";
import { eq } from "drizzle-orm";

import { Topbar } from "@/components/app/topbar";
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { db, schema } from "@/lib/db";
import { formatDate } from "@/lib/utils";
import { pricingTiers } from "@/lib/site-config";
import { ManagePortalButton } from "./portal-button";

export const metadata = { title: "Billing" };

export default async function BillingPage() {
  const { userId } = await auth();

  let sub: typeof schema.subscriptions.$inferSelect | null = null;
  if (userId && db) {
    const rows = await db
      .select()
      .from(schema.subscriptions)
      .where(eq(schema.subscriptions.userClerkId, userId))
      .limit(1);
    sub = rows[0] ?? null;
  }

  const planName = sub
    ? (pricingTiers.find((t) =>
        Object.values(t.stripePriceIds).includes(sub!.priceId),
      )?.name ?? "Subscription")
    : "Hobby (free)";

  return (
    <>
      <Topbar title="Billing" />
      <main className="container max-w-3xl py-10">
        <Card>
          <CardHeader>
            <div className="flex items-center justify-between">
              <div>
                <CardTitle>Current plan</CardTitle>
                <CardDescription>
                  Manage your subscription and invoices.
                </CardDescription>
              </div>
              <Badge variant={sub?.status === "active" ? "default" : "secondary"}>
                {sub?.status ?? "free"}
              </Badge>
            </div>
          </CardHeader>
          <CardContent className="space-y-3">
            <div className="flex items-center justify-between text-sm">
              <span className="text-muted-foreground">Plan</span>
              <span className="font-medium">{planName}</span>
            </div>
            {sub?.currentPeriodEnd && (
              <div className="flex items-center justify-between text-sm">
                <span className="text-muted-foreground">Renews</span>
                <span>{formatDate(sub.currentPeriodEnd)}</span>
              </div>
            )}
            <div className="flex justify-end gap-2 pt-2">
              {sub ? (
                <ManagePortalButton />
              ) : (
                <Button asChild>
                  <Link href="/pricing">Upgrade</Link>
                </Button>
              )}
            </div>
          </CardContent>
        </Card>
      </main>
    </>
  );
}
