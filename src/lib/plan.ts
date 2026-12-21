import type { Subscription } from "@prisma/client";

export const SEAT_PRICE = {
  monthly: 3,
  annual: 30,
};

/** Shown next to trial CTAs. Matches the homepage FAQ card requirement. */
export const TRIAL_CARD_DISCLOSURE =
  "A card is required to start the 14-day trial. You won't be charged until the trial ends — cancel anytime before then to avoid any charge.";

export function hasActiveSubscription(subscription: Subscription | null): boolean {
  if (!subscription) return false;
  return subscription.status === "ACTIVE" || subscription.status === "TRIALING";
}
