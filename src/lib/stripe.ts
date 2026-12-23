import { billingKey } from "@/lib/billing-guard";
import Stripe from "stripe";

export function getStripe() {
  return new Stripe(billingKey(), {
    apiVersion: "2026-07-29.dahlia",
  });
}

export const STRIPE_PRICE_IDS = {
  monthly: process.env.STRIPE_PRICE_ID_MONTHLY!,
  annual: process.env.STRIPE_PRICE_ID_ANNUAL!,
};
