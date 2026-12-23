"use server";
import { siteOrigin } from "./runtime-urls";

import { redirect } from "next/navigation";
import { requireAdminMembership } from "@/lib/auth";
import { prisma } from "@/lib/prisma";
import { stripe, STRIPE_PRICE_IDS } from "@/lib/stripe";
import { track } from "@/lib/analytics";

/** Starts a per-seat subscription for the current user's organization,
 * quantity = current member count (at least 1, covering the owner's own
 * seat). A card is required to start, but the subscription includes a
 * 14-day free trial before the first charge — cancel anytime during the
 * trial to avoid being billed. Owner/admin only, like the rest of org
 * management. */
export async function startCheckout(plan: "monthly" | "annual") {
  const { user, membership } = await requireAdminMembership();

  const organizationId = membership.organizationId;
  const subscription = await prisma.subscription.findUnique({ where: { organizationId } });
  const memberCount = await prisma.organizationMember.count({ where: { organizationId } });

  let customerId = subscription?.stripeCustomerId ?? null;
  if (!customerId) {
    const customer = await stripe.customers.create({
      email: user.email,
      metadata: { organizationId },
    });
    customerId = customer.id;
    await prisma.subscription.upsert({
      where: { organizationId },
      update: { stripeCustomerId: customerId },
      // Not paid yet: only the Stripe webhook moves this to TRIALING/ACTIVE,
      // from Stripe's real subscription status.
      create: { organizationId, stripeCustomerId: customerId, status: "INCOMPLETE" },
    });
  }

  const siteUrl = siteOrigin(process.env.VERCEL_ENV, process.env.NEXT_PUBLIC_SITE_URL);
  const session = await stripe.checkout.sessions.create({
    mode: "subscription",
    customer: customerId,
    line_items: [{ price: STRIPE_PRICE_IDS[plan], quantity: Math.max(memberCount, 1) }],
    subscription_data: { trial_period_days: 14, metadata: { organizationId } },
    success_url: `${siteUrl}/dashboard/billing?checkout=success`,
    cancel_url: `${siteUrl}/dashboard/billing?checkout=cancelled`,
    client_reference_id: organizationId,
    metadata: { organizationId },
  });

  track({ name: "premium_checkout_started", plan });

  if (!session.url) throw new Error("Stripe did not return a checkout URL.");
  redirect(session.url);
}

/** Owner/admin only — the portal can cancel the plan or change the card. */
export async function openBillingPortal() {
  const { membership } = await requireAdminMembership();

  const subscription = await prisma.subscription.findUnique({
    where: { organizationId: membership.organizationId },
  });
  if (!subscription?.stripeCustomerId) {
    redirect("/dashboard/billing");
  }

  const siteUrl = siteOrigin(process.env.VERCEL_ENV, process.env.NEXT_PUBLIC_SITE_URL);
  const portalSession = await stripe.billingPortal.sessions.create({
    customer: subscription.stripeCustomerId,
    return_url: `${siteUrl}/dashboard/billing`,
  });
  redirect(portalSession.url);
}

/** Adjusts the organization's Stripe subscription seat count by `delta`
 * (e.g. +1 when an invite is accepted, -1 when a member is removed), with
 * Stripe prorating automatically. No-op if the org has no active Stripe
 * subscription yet (e.g. still mid-onboarding). */
export async function adjustSeatCount(organizationId: string, delta: number) {
  const subscription = await prisma.subscription.findUnique({ where: { organizationId } });
  if (!subscription?.stripeSubscriptionId) return;

  const stripeSub = await stripe.subscriptions.retrieve(subscription.stripeSubscriptionId);
  const item = stripeSub.items.data[0];
  if (!item) return;

  const newQuantity = Math.max((item.quantity ?? 1) + delta, 1);
  await stripe.subscriptionItems.update(item.id, {
    quantity: newQuantity,
    proration_behavior: "create_prorations",
  });

  await prisma.subscription.update({
    where: { organizationId },
    data: { seatCount: newQuantity },
  });
}
