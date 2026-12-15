import { requireActiveSubscription } from "@/lib/auth";
import { getMembership, requireDefaultPolicyAndBucket } from "@/lib/pto/queries";
import { minutesToHours } from "@/lib/pto/calculations";
import { Card } from "@/components/ui/Card";
import { OrganizationForm } from "@/components/dashboard/OrganizationForm";
import { MyBucketForm } from "@/components/dashboard/MyBucketForm";

function toDateInputValue(date: Date | null): string {
  if (!date) return "";
  return date.toISOString().slice(0, 10);
}

export default async function SettingsPage() {
  const user = await requireActiveSubscription();
  const membership = await getMembership(user.id);
  if (!membership) return null;
  const { policy, bucket } = await requireDefaultPolicyAndBucket(membership);
  const isAdmin = membership.role === "OWNER" || membership.role === "ADMIN";

  return (
    <div className="mx-auto max-w-2xl space-y-6">
      <div>
        <h1 className="text-2xl">Settings</h1>
        <p className="mt-2 text-ink-600">Your personal PTO info, plus the company-wide policy if you&apos;re an admin.</p>
      </div>

      <Card>
        <h2 className="mb-4 text-lg text-ink-900">Your PTO</h2>
        <MyBucketForm
          defaults={{
            startingBalanceHours: minutesToHours(bucket.startingBalanceMinutes),
            employmentStartDate: toDateInputValue(bucket.employmentStartDate),
          }}
        />
      </Card>

      {isAdmin && (
        <Card>
          <h2 className="mb-4 text-lg text-ink-900">Company policy</h2>
          <OrganizationForm
            mode="edit"
            submitLabel="Save changes"
            defaults={{
              hoursPerDay: minutesToHours(policy.hoursPerDayMinutes),
              annualAccrualHours: minutesToHours(policy.accrualAmountMinutes),
              accrualFrequency: policy.accrualFrequency,
              hoursWorkedPerWeek: policy.hoursWorkedPerWeek,
              maxBalanceHours: policy.maxBalanceMinutes != null ? String(minutesToHours(policy.maxBalanceMinutes)) : "",
            }}
          />
        </Card>
      )}
    </div>
  );
}
