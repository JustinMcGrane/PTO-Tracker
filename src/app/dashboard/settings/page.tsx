import { requireActiveSubscription } from "@/lib/auth";
import { getMembership, listPolicies, requireDefaultPolicyAndBucket } from "@/lib/pto/queries";
import { minutesToHours } from "@/lib/pto/calculations";
import { ACCRUAL_FREQUENCY_LABELS } from "@/lib/pto/types";
import { Card } from "@/components/ui/Card";
import { OrganizationForm } from "@/components/dashboard/OrganizationForm";
import { MyBucketForm } from "@/components/dashboard/MyBucketForm";
import { PolicyForm } from "@/components/dashboard/PolicyForm";
import { CopyLinkButton } from "@/components/dashboard/CopyLinkButton";
import { IntegrationsForm } from "@/components/dashboard/IntegrationsForm";
import { regenerateCalendarToken } from "@/app/dashboard/actions";

const siteUrl = process.env.NEXT_PUBLIC_SITE_URL ?? "";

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
  const policies = isAdmin ? await listPolicies(membership.organizationId) : [];
  const additionalPolicies = policies.filter((p) => !p.isDefault);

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
              excludeUsHolidays: policy.excludeUsHolidays,
            }}
          />
        </Card>
      )}

      {isAdmin && (
        <Card>
          <h2 className="mb-4 text-lg text-ink-900">Leave types</h2>
          {additionalPolicies.length > 0 && (
            <div className="mb-6 overflow-hidden rounded-lg border border-ink-200">
              {additionalPolicies.map((p, i) => (
                <div
                  key={p.id}
                  className={`flex items-center justify-between px-4 py-3 text-sm ${i > 0 ? "border-t border-ink-200" : ""}`}
                >
                  <p className="font-medium text-ink-900">{p.name}</p>
                  <p className="text-ink-500">
                    {minutesToHours(p.accrualAmountMinutes)} hrs {ACCRUAL_FREQUENCY_LABELS[p.accrualFrequency].toLowerCase()}
                  </p>
                </div>
              ))}
            </div>
          )}
          <p className="mb-4 text-sm text-ink-600">
            Add another leave category — sick leave, personal days, floating holidays — with its
            own accrual rules. Every employee gets their own balance for it automatically.
          </p>
          <PolicyForm />
        </Card>
      )}

      {isAdmin && (
        <Card>
          <h2 className="mb-1 text-lg text-ink-900">Calendar sync</h2>
          <p className="mb-4 text-sm text-ink-600">
            Subscribe to this link in Google Calendar, Outlook, or Apple Calendar to see
            everyone&apos;s approved time off alongside the rest of your team&apos;s calendar. Anyone
            with this link can see it, so keep it private and regenerate it if it ever leaks.
          </p>
          <div className="flex items-center justify-between gap-3 rounded-lg bg-ink-50 p-4">
            <code className="truncate text-sm text-ink-700">
              {siteUrl}/api/calendar/{membership.organization.calendarToken}
            </code>
            <CopyLinkButton link={`${siteUrl}/api/calendar/${membership.organization.calendarToken}`} />
          </div>
          <form action={regenerateCalendarToken} className="mt-3">
            <button type="submit" className="text-sm text-ink-400 hover:text-red-600">
              Regenerate link
            </button>
          </form>
        </Card>
      )}

      {isAdmin && (
        <Card>
          <h2 className="mb-1 text-lg text-ink-900">Chat notifications</h2>
          <p className="mb-4 text-sm text-ink-600">
            Post a message to Slack or Microsoft Teams whenever someone requests time off, or an
            admin approves or denies a request.
          </p>
          <IntegrationsForm
            defaults={{
              slackWebhookUrl: membership.organization.slackWebhookUrl ?? "",
              teamsWebhookUrl: membership.organization.teamsWebhookUrl ?? "",
            }}
          />
        </Card>
      )}
    </div>
  );
}
