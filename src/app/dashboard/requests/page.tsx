import { requireActiveSubscription } from "@/lib/auth";
import {
  bucketToAccrualConfig,
  getMembership,
  listRequestsForMember,
  requireDefaultPolicyAndBucket,
} from "@/lib/pto/queries";
import { calculateVacationPlan, minutesToDays, minutesToHours } from "@/lib/pto/calculations";
import { formatDate } from "@/lib/pto/format";
import { cancelTimeOffRequest } from "@/app/dashboard/actions";
import { Card } from "@/components/ui/Card";
import { RequestForm } from "@/components/dashboard/RequestForm";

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
  const { policy, bucket } = await requireDefaultPolicyAndBucket(membership);
  const requests = await listRequestsForMember(membership.id);

  const config = bucketToAccrualConfig(bucket, policy);

  const plans = requests.map((request) => {
    // Only other APPROVED requests are already "spoken for" against the
    // balance — pending ones don't reserve hours until approved.
    const approvedOthers = requests
      .filter((r) => r.id !== request.id && r.status === "APPROVED")
      .map((r) => ({ startDate: r.startDate, hoursRequiredMinutes: r.hoursRequiredMinutes }));
    const result = calculateVacationPlan(
      config,
      { startDate: request.startDate, hoursRequiredMinutes: request.hoursRequiredMinutes },
      approvedOthers
    );
    return { request, result };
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

      <Card>
        <h2 className="mb-4 text-lg text-ink-900">Request time off</h2>
        <RequestForm />
      </Card>

      <div className="space-y-4">
        {plans.length === 0 && <p className="text-sm text-ink-500">No requests yet.</p>}
        {plans.map(({ request, result }) => {
          const shortfall = result.balanceAfterMinutes < 0;
          return (
            <Card key={request.id}>
              <div className="flex items-start justify-between gap-4">
                <div>
                  <h3 className="text-base text-ink-900">{request.name}</h3>
                  <p className="text-sm text-ink-600">
                    {formatDate(request.startDate)} – {formatDate(request.endDate)} ·{" "}
                    <span className="font-medium">{STATUS_LABELS[request.status]}</span>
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
                    {minutesToDays(result.balanceAfterMinutes, config.hoursPerDayMinutes).toFixed(1)} days) remaining.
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
