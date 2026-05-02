import { NextResponse, type NextRequest } from "next/server";
import { auth, currentUser } from "@clerk/nextjs/server";
import { eq } from "drizzle-orm";

import { requireStripe } from "@/lib/stripe";
import { db, schema } from "@/lib/db";
import { absoluteUrl } from "@/lib/utils";

export async function POST(req: NextRequest) {
  const { userId } = await auth();
  const user = await currentUser();
  if (!userId || !user) {
    return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
  }

  let priceId: string | undefined;
  try {
    const body = await req.json();
    priceId = body.priceId;
  } catch {
    return NextResponse.json({ error: "Invalid body" }, { status: 400 });
  }
  if (!priceId)
    return NextResponse.json({ error: "Missing priceId" }, { status: 400 });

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

  const session = await stripe.checkout.sessions.create({
    mode: "subscription",
    line_items: [{ price: priceId, quantity: 1 }],
    customer: customerId,
    customer_email: customerId ? undefined : email,
    client_reference_id: userId,
    subscription_data: { metadata: { clerkUserId: userId } },
    success_url: absoluteUrl("/dashboard/billing?success=1"),
    cancel_url: absoluteUrl("/pricing?canceled=1"),
    allow_promotion_codes: true,
  });

  return NextResponse.json({ url: session.url });
}
