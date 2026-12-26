import { redirect } from "next/navigation";
import { requireUser } from "@/lib/auth";
import { getDefaultPolicy, getMembership, getSubscription } from "@/lib/pto/queries";
import { hasActiveSubscription, SEAT_PRICE } from "@/lib/plan";
import { startCheckout, openBillingPortal } from "@/lib/billing-actions";
import { formatDate } from "@/lib/pto/format";
import { Card } from "@/components/ui/Card";
import { Button, ButtonLink } from "@/components/ui/Button";

const FEATURES = [
  "Unlimited time-off requests and approvals",
  "Unlimited PTO projections for every employee",
  "Full PTO history and CSV export",
];

export default async function BillingPage({ searchParams }: {
  searchParams: Promise<{ checkout?: string }>;
}) {
  const unavailable = (await searchParams).checkout === "unavailable";
  const user = await requireUser();
  const membership = await getMembership(user.id);
  if (!membership) redirect("/dashboard/onboarding");

  const [subscription, policy] = await Promise.all([
    getSubscription(membership.organizationId),
    getDefaultPolicy(membership.organizationId),
  ]);
  const subscribed = hasActiveSubscription(subscription);
  const trialing = subscription?.status === "TRIALING";
  const isAdmin = membership.role === "OWNER" || membership.role === "ADMIN";

  return (
    <div className="mx-auto max-w-2xl space-y-6">
      <div>
        <h1 className="text-2xl">Subscription</h1>
        <p className="mt-1 text-ink-600">
          {trialing
            ? "You're on a free trial — thanks for trying Easy Time Off."
            : subscribed
              ? "You're subscribed — thanks for using Easy Time Off."
              : `Start with a 14-day free trial, then $${SEAT_PRICE.monthly}/seat/month or $${SEAT_PRICE.annual}/seat/year, billed per employee.`}
        </p>
      </div>

      {unavailable && isAdmin && !subscribed && (
        <p role="alert" className="text-sm text-red-700">
          We couldn’t start checkout. Please try again later or contact support.
        </p>
      )}
      {subscribed ? (
        <Card>
          <h2 className="text-lg text-ink-900">Your subscription</h2>
          <p className="mt-1 text-sm text-ink-600">{subscription?.seatCount ?? 1} seat(s)</p>
          {trialing && subscription?.currentPeriodEnd && (
            <p className="mt-1 text-sm text-brand-700">
              Free trial ends {formatDate(subscription.currentPeriodEnd)} — you&apos;ll then be
              charged automatically unless you cancel.
            </p>
          )}
          {!trialing && subscription?.currentPeriodEnd && (
            <p className="mt-1 text-sm text-ink-600">
              {subscription.cancelAtPeriodEnd ? "Ends" : "Renews"} on{" "}
              {formatDate(subscription.currentPeriodEnd)}
            </p>
          )}
          <div className="mt-4 flex flex-wrap gap-3">
            {!policy && (
              <ButtonLink href="/dashboard/onboarding" size="sm">
                Set up your company
              </ButtonLink>
            )}
            {isAdmin && (
              <form action={openBillingPortal}>
                <Button type="submit" variant="secondary" size="sm">
                  Manage billing
                </Button>
              </form>
            )}
          </div>
        </Card>
      ) : !isAdmin ? (
        <Card>
          <p className="text-sm text-ink-600">
            Your company doesn&apos;t have an active subscription. Ask an owner or admin to start one.
          </p>
        </Card>
      ) : (
        <div className="grid gap-4 sm:grid-cols-2">
          <Card>
            <p className="text-sm font-medium text-ink-500">Monthly</p>
            <p className="mt-1 text-3xl font-semibold text-ink-900">
              ${SEAT_PRICE.monthly}
              <span className="text-base font-normal text-ink-500">/seat/mo</span>
            </p>
            <form action={startCheckout.bind(null, "monthly")} className="mt-4">
              <Button type="submit" className="w-full">
                Start free trial
              </Button>
            </form>
          </Card>
          <Card className="border-brand-300">
            <p className="text-sm font-medium text-brand-700">Annual · Save ~17%</p>
            <p className="mt-1 text-3xl font-semibold text-ink-900">
              ${SEAT_PRICE.annual}
              <span className="text-base font-normal text-ink-500">/seat/yr</span>
            </p>
            <form action={startCheckout.bind(null, "annual")} className="mt-4">
              <Button type="submit" className="w-full">
                Start free trial
              </Button>
            </form>
          </Card>
        </div>
      )}
      {!subscribed && (
        <p className="text-center text-sm text-ink-500">
          14-day free trial, card required. Cancel anytime before it ends and you won&apos;t be
          charged.
        </p>
      )}

      <Card>
        <h2 className="text-lg text-ink-900">What&apos;s included</h2>
        <ul className="mt-3 space-y-2 text-sm text-ink-600">
          {FEATURES.map((feature) => (
            <li key={feature} className="flex gap-2">
              <span className="text-brand-600">✓</span> {feature}
            </li>
          ))}
        </ul>
      </Card>
    </div>
  );
}
