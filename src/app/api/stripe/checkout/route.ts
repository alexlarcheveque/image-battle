import { NextResponse, type NextRequest } from "next/server";
import { auth, currentUser } from "@clerk/nextjs/server";
import { eq } from "drizzle-orm";
import type Stripe from "stripe";

import { requireStripe } from "@/lib/stripe";
import { db, schema } from "@/lib/db";
import { absoluteUrl } from "@/lib/utils";
import { billingModel } from "@/lib/site-config";

export async function POST(req: NextRequest) {
  const { userId } = await auth();
  const user = await currentUser();
  if (!userId || !user) {
    return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
  }

  let priceId: string | undefined;
  let mode: Stripe.Checkout.SessionCreateParams.Mode | undefined;
  try {
    const body = await req.json();
    priceId = body.priceId;
    mode = body.mode;
  } catch {
    return NextResponse.json({ error: "Invalid body" }, { status: 400 });
  }
  if (!priceId)
    return NextResponse.json({ error: "Missing priceId" }, { status: 400 });

  const checkoutMode: Stripe.Checkout.SessionCreateParams.Mode =
    mode ?? (billingModel === "subscription" ? "subscription" : "payment");

  let stripe: ReturnType<typeof requireStripe>;
  try {
    stripe = requireStripe();
  } catch (e) {
    return NextResponse.json({ error: (e as Error).message }, { status: 503 });
  }

  let customerId: string | undefined;
  if (db) {
    const existing = await db
      .select()
      .from(schema.subscriptions)
      .where(eq(schema.subscriptions.userClerkId, userId))
      .limit(1);
    customerId = existing[0]?.stripeCustomerId;
  }

  const email = user.emailAddresses[0]?.emailAddress;

  const params: Stripe.Checkout.SessionCreateParams = {
    mode: checkoutMode,
    line_items: [{ price: priceId, quantity: 1 }],
    customer: customerId,
    customer_email: customerId ? undefined : email,
    client_reference_id: userId,
    success_url: absoluteUrl("/dashboard/billing?success=1"),
    cancel_url: absoluteUrl("/#pricing?canceled=1"),
    allow_promotion_codes: true,
  };

  if (checkoutMode === "subscription") {
    params.subscription_data = { metadata: { clerkUserId: userId } };
  } else {
    params.payment_intent_data = { metadata: { clerkUserId: userId } };
    params.metadata = { clerkUserId: userId };
  }

  const session = await stripe.checkout.sessions.create(params);

  return NextResponse.json({ url: session.url });
}
