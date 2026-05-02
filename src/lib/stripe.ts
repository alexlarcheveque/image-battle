import Stripe from "stripe";

import { env, featureFlags } from "@/lib/env";

let _stripe: Stripe | null = null;

export function getStripe() {
  if (_stripe) return _stripe;
  if (!featureFlags.stripeEnabled || !env.STRIPE_SECRET_KEY) return null;
  _stripe = new Stripe(env.STRIPE_SECRET_KEY, { apiVersion: "2025-02-24.acacia" });
  return _stripe;
}

export function requireStripe() {
  const s = getStripe();
  if (!s) throw new Error("Stripe is not configured. Set STRIPE_SECRET_KEY.");
  return s;
}
