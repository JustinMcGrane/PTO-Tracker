import type Stripe from "stripe";

// Preview currently shares credentials with production in some installations.
// Enable only after provisioning an isolated database and sandbox webhook.
export function billingKey(): string {
  const key = process.env.STRIPE_SECRET_KEY;
  if (!key) throw new Error("Billing is unavailable.");
  if (process.env.VERCEL_ENV === "preview" &&
      (!key.startsWith("sk_test_") || process.env.ISOLATED_BILLING_SANDBOX !== "true" ||
        !process.env.STRIPE_WEBHOOK_SECRET)) {
    throw new Error("Preview billing requires an isolated sandbox.");
  }
  return key;
}

export function acceptsEvent(live: boolean): boolean {
  if (process.env.VERCEL_ENV === "production") return live === true;
  if (process.env.VERCEL_ENV !== "preview") return true;
  try {
    billingKey();
    return live === false;
  } catch {
    return false;
  }
}

export function billingOrigin(configured?: string): string {
  if (process.env.VERCEL_ENV === "preview") {
    const host = process.env.VERCEL_URL;
    if (!host || !/^[a-z0-9-]+\.vercel\.app$/i.test(host)) throw new Error("Missing preview hostname.");
    return `https://${host}`;
  }
  if (!configured) throw new Error("Missing billing return URL.");
  return configured.replace(/\/+$/, "");
}

export function blocksCheckout(status?: string | null): boolean {
  return ["active", "trialing", "past_due", "unpaid", "paused"].includes(status?.toLowerCase() ?? "");
}

// An unfinished checkout is never an entitlement. Only a confirmed new
// subscription can replace an ended one, never a delayed cancellation.
export function canSync(storedId: string | null | undefined, storedStatus: string | null | undefined,
  incomingId: string, status: string): boolean {
  if (status === "incomplete" || status === "incomplete_expired") return false;
  if (!storedId || storedId === incomingId) return true;
  return !blocksCheckout(storedStatus) && (status === "active" || status === "trialing");
}

const app = "PTO-Tracker";

// Only for authenticated subscription purchases. Never reuse a checkout URL
// across accounts, products, seat counts, or deployment origins.
export async function subscriptionCheckout(
  stripe: Stripe, owner: string, params: Stripe.Checkout.SessionCreateParams,
) {
  const item = params.line_items?.[0];
  if (!owner || !item?.price || params.mode !== "subscription") throw new Error("Invalid subscription.");
  const customer = params.customer || (await stripe.customers.create(
    { email: params.customer_email, metadata: { app, owner } },
    { idempotencyKey: `${app}:customer:${owner}` },
  )).id;
  const history = await stripe.checkout.sessions.list({ customer, limit: 100 });
  const subscriptions = await stripe.subscriptions.list({ customer, status: "all", limit: 100 });
  if (history.has_more || subscriptions.has_more ||
      subscriptions.data.some(s => blocksCheckout(s.status))) {
    return null;
  }
  const selection = `${item.price}:${item.quantity ?? 1}`;
  const pending = history.data.filter(s => s.status === "open" && s.mode === "subscription");
  // Multiple open links require reconciliation. Do not retire or issue more.
  if (pending.length > 1) return null;
  for (const open of pending) {
    if (open.metadata?.billing_app !== app || open.client_reference_id !== owner) return null;
    if (open.metadata.selection === selection && open.success_url === params.success_url &&
        open.cancel_url === params.cancel_url && open.url) return open;
    // Retire the previous choice before issuing a different checkout link.
    await stripe.checkout.sessions.expire(open.id);
  }
  const request = { ...params, customer, client_reference_id: owner,
    metadata: { ...params.metadata, billing_app: app, selection } };
  delete request.customer_email;
  // Concurrent submissions against the same customer history share a key.
  return stripe.checkout.sessions.create(request, {
    idempotencyKey: `${app}:checkout:${owner}:${history.data[0]?.id ?? "first"}`,
  });
}
