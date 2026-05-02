import { Resend } from "resend";
import type { ReactElement } from "react";

import { env, featureFlags } from "@/lib/env";

let _resend: Resend | null = null;

function getResend() {
  if (_resend) return _resend;
  if (!featureFlags.resendEnabled || !env.RESEND_API_KEY) return null;
  _resend = new Resend(env.RESEND_API_KEY);
  return _resend;
}

export async function sendEmail({
  to,
  subject,
  react,
}: {
  to: string;
  subject: string;
  react: ReactElement;
}) {
  const resend = getResend();
  if (!resend) {
    console.warn(
      `[email] RESEND_API_KEY missing — would send "${subject}" to ${to}`,
    );
    return { skipped: true as const };
  }
  return resend.emails.send({ from: env.EMAIL_FROM, to, subject, react });
}
