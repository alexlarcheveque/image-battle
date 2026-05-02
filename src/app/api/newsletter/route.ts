import { NextResponse, type NextRequest } from "next/server";
import { z } from "zod";

import { db, schema } from "@/lib/db";

const bodySchema = z.object({ email: z.string().email() });

export async function POST(req: NextRequest) {
  let parsed: z.infer<typeof bodySchema>;
  try {
    parsed = bodySchema.parse(await req.json());
  } catch {
    return NextResponse.json({ error: "Invalid email" }, { status: 400 });
  }

  if (db) {
    try {
      await db
        .insert(schema.newsletterSubscribers)
        .values({ email: parsed.email })
        .onConflictDoNothing();
    } catch (err) {
      console.error("Newsletter insert failed", err);
    }
  } else {
    console.warn(
      `[newsletter] DATABASE_URL missing — would persist ${parsed.email}`,
    );
  }

  return NextResponse.json({ ok: true });
}
