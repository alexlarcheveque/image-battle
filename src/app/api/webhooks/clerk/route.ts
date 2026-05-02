import { NextResponse, type NextRequest } from "next/server";
import { Webhook } from "svix";
import { eq } from "drizzle-orm";

import { db, schema } from "@/lib/db";
import { env } from "@/lib/env";

type ClerkUserEvent = {
  type: "user.created" | "user.updated" | "user.deleted";
  data: {
    id: string;
    email_addresses?: Array<{ email_address: string; id: string }>;
    primary_email_address_id?: string;
    first_name?: string | null;
    last_name?: string | null;
  };
};

export async function POST(req: NextRequest) {
  if (!env.CLERK_WEBHOOK_SECRET) {
    return NextResponse.json(
      { error: "CLERK_WEBHOOK_SECRET not configured" },
      { status: 503 },
    );
  }
  if (!db) {
    return NextResponse.json(
      { error: "Database not configured" },
      { status: 503 },
    );
  }

  const svixId = req.headers.get("svix-id");
  const svixTimestamp = req.headers.get("svix-timestamp");
  const svixSignature = req.headers.get("svix-signature");

  if (!svixId || !svixTimestamp || !svixSignature) {
    return NextResponse.json({ error: "Missing svix headers" }, { status: 400 });
  }

  const body = await req.text();
  const wh = new Webhook(env.CLERK_WEBHOOK_SECRET);

  let evt: ClerkUserEvent;
  try {
    evt = wh.verify(body, {
      "svix-id": svixId,
      "svix-timestamp": svixTimestamp,
      "svix-signature": svixSignature,
    }) as ClerkUserEvent;
  } catch (err) {
    console.error("Clerk webhook verification failed", err);
    return NextResponse.json({ error: "Invalid signature" }, { status: 400 });
  }

  const { type, data } = evt;
  const primaryEmail =
    data.email_addresses?.find((e) => e.id === data.primary_email_address_id)
      ?.email_address ?? data.email_addresses?.[0]?.email_address;
  const name = [data.first_name, data.last_name].filter(Boolean).join(" ") || null;

  try {
    if (type === "user.created" || type === "user.updated") {
      if (!primaryEmail) {
        return NextResponse.json({ error: "No email" }, { status: 400 });
      }
      await db
        .insert(schema.users)
        .values({ clerkId: data.id, email: primaryEmail, name })
        .onConflictDoUpdate({
          target: schema.users.clerkId,
          set: { email: primaryEmail, name, updatedAt: new Date() },
        });
    } else if (type === "user.deleted") {
      await db.delete(schema.users).where(eq(schema.users.clerkId, data.id));
    }
  } catch (err) {
    console.error("Clerk webhook handler error", err);
    return NextResponse.json({ error: "Handler error" }, { status: 500 });
  }

  return NextResponse.json({ received: true });
}
