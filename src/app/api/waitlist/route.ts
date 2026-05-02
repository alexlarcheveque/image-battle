import { NextResponse, type NextRequest } from "next/server";
import { z } from "zod";

import { db, schema } from "@/lib/db";
import { sendEmail } from "@/lib/email";
import WaitlistConfirmationEmail from "@/emails/waitlist-confirmation";
import { siteConfig } from "@/lib/site-config";

const bodySchema = z.object({
  email: z.string().email(),
  source: z.string().max(64).optional(),
});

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
        .insert(schema.waitlist)
        .values({ email: parsed.email, source: parsed.source ?? "waitlist" })
        .onConflictDoNothing();
    } catch (err) {
      console.error("Waitlist insert failed", err);
    }
  } else {
    console.warn(
      `[waitlist] DATABASE_URL missing — would persist ${parsed.email}`,
    );
  }

  await sendEmail({
    to: parsed.email,
    subject: `You're on the ${siteConfig.name} waitlist`,
    react: WaitlistConfirmationEmail({ appName: siteConfig.name }),
  });

  return NextResponse.json({ ok: true });
}
