import { acceptsEvent, canSync } from "@/lib/billing-guard";
import { NextResponse } from "next/server";
import type Stripe from "stripe";
import { prisma } from "@/lib/prisma";
import { getStripe, STRIPE_PRICE_IDS } from "@/lib/stripe";
import { track } from "@/lib/analytics";

const STATUS_MAP: Record<Stripe.Subscription.Status, "ACTIVE" | "TRIALING" | "PAST_DUE" | "CANCELED" | "INCOMPLETE" | "UNPAID"> = {
  active: "ACTIVE",
  trialing: "TRIALING",
  past_due: "PAST_DUE",
  canceled: "CANCELED",
  incomplete: "INCOMPLETE",
  incomplete_expired: "CANCELED",
  unpaid: "UNPAID",
  paused: "CANCELED",
};

export async function POST(request: Request) {
  const signature = request.headers.get("stripe-signature");
  const body = await request.text();

  if (!signature) {
    return NextResponse.json({ error: "Missing signature" }, { status: 400 });
  }

  let event: Stripe.Event;
  try {
    event = getStripe().webhooks.constructEvent(body, signature, process.env.STRIPE_WEBHOOK_SECRET!);
    if (!acceptsEvent(event.livemode)) throw new Error("Wrong Stripe environment.");
  } catch {
    return NextResponse.json({ error: "Invalid signature" }, { status: 400 });
  }

  switch (event.type) {
    case "checkout.session.completed": {
      const session = event.data.object as Stripe.Checkout.Session;
      const organizationId = session.metadata?.organizationId ?? session.client_reference_id;
      const subscriptionId =
        typeof session.subscription === "string" ? session.subscription : session.subscription?.id;
      if (organizationId && subscriptionId) {
        const priceId = await syncSubscription(organizationId, subscriptionId);
        if (priceId) track({ name: "subscription_created", plan: priceId === STRIPE_PRICE_IDS.annual ? "annual" : "monthly" });
      }
      break;
    }
    case "customer.subscription.updated":
    case "customer.subscription.deleted": {
      const stripeSub = event.data.object as Stripe.Subscription;
      const organizationId = stripeSub.metadata?.organizationId;
      const existing = organizationId
        ? null
        : await prisma.subscription.findFirst({ where: { stripeCustomerId: stripeSub.customer as string } });
      const resolvedOrgId = organizationId ?? existing?.organizationId;
      if (resolvedOrgId) {
        await syncSubscription(resolvedOrgId, stripeSub.id);
      }
      break;
    }
    default:
      break;
  }

  return NextResponse.json({ received: true });
}

async function syncSubscription(
  organizationId: string,
  stripeSubscriptionId: string
): Promise<string | undefined> {
  const stripeSub = await getStripe().subscriptions.retrieve(stripeSubscriptionId);
  const current = await prisma.subscription.findUnique({ where: { organizationId } });
  if (!canSync(current?.stripeSubscriptionId, current?.status, stripeSub.id, stripeSub.status)) return;
  if (current?.stripeCustomerId && current.stripeCustomerId !== stripeSub.customer) return;
  const status = STATUS_MAP[stripeSub.status];
  const item = stripeSub.items.data[0];
  const priceId = item?.price.id;
  const currentPeriodEnd = item?.current_period_end ? new Date(item.current_period_end * 1000) : null;

  await prisma.subscription.upsert({
    where: { organizationId },
    update: {
      status,
      stripeCustomerId: stripeSub.customer as string,
      stripeSubscriptionId: stripeSub.id,
      stripePriceId: priceId,
      seatCount: item?.quantity ?? 1,
      currentPeriodEnd,
      cancelAtPeriodEnd: stripeSub.cancel_at_period_end,
    },
    create: {
      organizationId,
      status,
      stripeCustomerId: stripeSub.customer as string,
      stripeSubscriptionId: stripeSub.id,
      stripePriceId: priceId,
      seatCount: item?.quantity ?? 1,
      currentPeriodEnd,
      cancelAtPeriodEnd: stripeSub.cancel_at_period_end,
    },
  });

  return priceId;
}
