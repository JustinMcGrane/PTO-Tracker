import type { Subscription } from "@prisma/client";

export const SEAT_PRICE = {
  monthly: 3,
  annual: 30,
};

export function hasActiveSubscription(subscription: Subscription | null): boolean {
  if (!subscription) return false;
  return subscription.status === "ACTIVE" || subscription.status === "TRIALING";
}
