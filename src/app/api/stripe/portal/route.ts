import { NextResponse } from "next/server";
import { auth } from "@clerk/nextjs/server";
import { eq } from "drizzle-orm";

import { requireStripe } from "@/lib/stripe";
import { db, schema } from "@/lib/db";
import { absoluteUrl } from "@/lib/utils";

export async function POST() {
  const { userId } = await auth();
  if (!userId)
    return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
  if (!db)
    return NextResponse.json(
      { error: "Database not configured" },
      { status: 503 },
    );

  const [sub] = await db
    .select()
    .from(schema.subscriptions)
    .where(eq(schema.subscriptions.userClerkId, userId))
    .limit(1);
  if (!sub?.stripeCustomerId) {
    return NextResponse.json(
      { error: "No active subscription" },
      { status: 404 },
    );
  }

  let stripe: ReturnType<typeof requireStripe>;
  try {
    stripe = requireStripe();
  } catch (e) {
    return NextResponse.json({ error: (e as Error).message }, { status: 503 });
  }

  const portal = await stripe.billingPortal.sessions.create({
    customer: sub.stripeCustomerId,
    return_url: absoluteUrl("/dashboard/billing"),
  });

  return NextResponse.json({ url: portal.url });
}
