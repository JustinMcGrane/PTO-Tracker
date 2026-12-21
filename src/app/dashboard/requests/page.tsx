import { requireActiveSubscription } from "@/lib/auth";
import { bucketToAccrualConfig, getMembership, getOrCreateBucket, listPolicies, listRequestsForMember } from "@/lib/pto/queries";
import {
  calculateVacationPlan,
  minutesToDays,
  minutesToHours,
  projectBalanceWithVacations,
} from "@/lib/pto/calculations";
import { formatDate } from "@/lib/pto/format";
import { cancelTimeOffRequest } from "@/app/dashboard/actions";
import { Card } from "@/components/ui/Card";
import { RequestForm } from "@/components/dashboard/RequestForm";
import { redirect } from "next/navigation";

const STATUS_LABELS: Record<string, string> = {
  PENDING: "Pending approval",
  APPROVED: "Approved",
  DENIED: "Denied",
  CANCELLED: "Cancelled",
};

export default async function RequestsPage() {
  const user = await requireActiveSubscription();
  const membership = await getMembership(user.id);
  if (!membership) return null;

  const policies = await listPolicies(membership.organizationId);
  if (policies.length === 0) {
    redirect("/dashboard/onboarding");
  }

  const requests = await listRequestsForMember(membership.id);
  const now = new Date();

  const balancesByPolicy = await Promise.all(
    policies.map(async (policy) => {
      const bucket = await getOrCreateBucket(policy.id, membership.id);
      const config = bucketToAccrualConfig(bucket, policy);
      const approvedOthers = requests
        .filter((r) => r.bucketId === bucket.id && r.status === "APPROVED")
        .map((r) => ({ startDate: r.startDate, hoursRequiredMinutes: r.hoursRequiredMinutes }));
      const balanceMinutes = projectBalanceWithVacations(config, now, approvedOthers);
      return { policyId: policy.id, name: policy.name, balanceMinutes };
    })
  );

  const plans = requests.map((request) => {
    const policy = request.bucket.policy;
    const config = bucketToAccrualConfig(request.bucket, policy);
    // Only other APPROVED requests against the same leave type are already
    // "spoken for" against that balance — pending ones don't reserve hours
    // until approved, and a different leave type has its own balance.
    const approvedOthers = requests
      .filter((r) => r.id !== request.id && r.bucketId === request.bucketId && r.status === "APPROVED")
      .map((r) => ({ startDate: r.startDate, hoursRequiredMinutes: r.hoursRequiredMinutes }));
    const result = calculateVacationPlan(
      config,
      { startDate: request.startDate, hoursRequiredMinutes: request.hoursRequiredMinutes },
      approvedOthers
    );
    return { request, result, policyName: policy.name, hoursPerDayMinutes: policy.hoursPerDayMinutes };
  });

  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-2xl">Time off requests</h1>
        <p className="mt-1 text-ink-600">
          See your projected PTO balance before and after each request, accounting for what
          you&apos;ll earn between now and then. Balance isn&apos;t deducted until a request is
          approved.
        </p>
      </div>

      {policies.length > 1 && (
        <Card>
          <h2 className="mb-3 text-lg text-ink-900">Your balances</h2>
          <div className="grid gap-3 sm:grid-cols-3">
            {balancesByPolicy.map((b) => (
              <div key={b.policyId} className="rounded-lg bg-ink-50 p-4">
                <p className="text-sm text-ink-500">{b.name}</p>
                <p className="mt-1 font-medium text-ink-900">{minutesToHours(b.balanceMinutes).toFixed(1)} hrs</p>
              </div>
            ))}
          </div>
        </Card>
      )}

      <Card>
        <h2 className="mb-4 text-lg text-ink-900">Request time off</h2>
        <RequestForm
          policies={policies.map((p) => ({
            id: p.id,
            name: p.name,
            hoursPerDayMinutes: p.hoursPerDayMinutes,
            excludeUsHolidays: p.excludeUsHolidays,
          }))}
        />
      </Card>

      <div className="space-y-4">
        {plans.length === 0 && <p className="text-sm text-ink-500">No requests yet.</p>}
        {plans.map(({ request, result, policyName, hoursPerDayMinutes }) => {
          const shortfall = result.balanceAfterMinutes < 0;
          return (
            <Card key={request.id}>
              <div className="flex items-start justify-between gap-4">
                <div>
                  <h3 className="text-base text-ink-900">{request.name}</h3>
                  <p className="text-sm text-ink-600">
                    {formatDate(request.startDate)} – {formatDate(request.endDate)} ·{" "}
                    <span className="font-medium">{STATUS_LABELS[request.status]}</span>
                    {policies.length > 1 && <> · {policyName}</>}
                  </p>
                </div>
                {request.status === "PENDING" && (
                  <form action={cancelTimeOffRequest.bind(null, request.id)}>
                    <button type="submit" className="text-sm text-ink-400 hover:text-red-600">
                      Cancel
                    </button>
                  </form>
                )}
              </div>

              <div className="mt-4 grid gap-3 rounded-lg bg-ink-50 p-4 text-sm sm:grid-cols-3">
                <div>
                  <p className="text-ink-500">Projected before</p>
                  <p className="font-medium text-ink-900">
                    {minutesToHours(result.balanceBeforeMinutes).toFixed(1)} hrs
                  </p>
                </div>
                <div>
                  <p className="text-ink-500">Request needs</p>
                  <p className="font-medium text-ink-900">
                    {minutesToHours(result.hoursRequiredMinutes).toFixed(1)} hrs
                  </p>
                </div>
                <div>
                  <p className="text-ink-500">Projected after</p>
                  <p className={`font-medium ${shortfall ? "text-red-600" : "text-ink-900"}`}>
                    {minutesToHours(result.balanceAfterMinutes).toFixed(1)} hrs
                  </p>
                </div>
              </div>

              <p className="mt-3 text-sm text-ink-600">
                You&apos;re projected to have {minutesToHours(result.balanceBeforeMinutes).toFixed(1)} hours
                available. This request needs {minutesToHours(result.hoursRequiredMinutes).toFixed(1)} hours.
                {shortfall ? (
                  <> You&apos;re projected to be short by {minutesToHours(-result.balanceAfterMinutes).toFixed(1)} hours.</>
                ) : (
                  <>
                    {" "}
                    You&apos;ll have approximately {minutesToHours(result.balanceAfterMinutes).toFixed(1)} hours (
                    {minutesToDays(result.balanceAfterMinutes, hoursPerDayMinutes).toFixed(1)} days) remaining.
                  </>
                )}
              </p>
            </Card>
          );
        })}
      </div>
    </div>
  );
}
