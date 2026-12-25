import { approvedForBucket } from "@/lib/pto/approved";
import { requireActiveSubscription } from "@/lib/auth";
import {
  bucketToAccrualConfig,
  getMembership,
  listRequestsForMember,
  requireDefaultPolicyAndBucket,
} from "@/lib/pto/queries";
import { FutureCalculator } from "@/components/dashboard/FutureCalculator";

export default async function FuturePtoPage() {
  const user = await requireActiveSubscription();
  const membership = await getMembership(user.id);
  if (!membership) return null;
  const { policy, bucket } = await requireDefaultPolicyAndBucket(membership);
  const requests = await listRequestsForMember(membership.id);

  const config = bucketToAccrualConfig(bucket, policy);
  const approvedImpacts = approvedForBucket(requests, bucket.id);

  return (
    <div className="mx-auto max-w-xl space-y-6">
      <div>
        <h1 className="text-2xl">Future PTO calculator</h1>
        <p className="mt-1 text-ink-600">Pick any date and see exactly how much PTO you&apos;ll have.</p>
      </div>
      <FutureCalculator config={config} vacations={approvedImpacts} />
    </div>
  );
}
