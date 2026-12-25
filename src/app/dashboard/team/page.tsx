import { approvedForBucket } from "@/lib/pto/approved";
import { requireAdminMembership } from "@/lib/auth";
import {
  bucketToAccrualConfig,
  getDefaultPolicy,
  getOrCreateBucket,
  listOrgMembers,
  listPendingInvites,
  listPendingRequestsForOrg,
} from "@/lib/pto/queries";
import { minutesToHours, projectBalanceWithVacations } from "@/lib/pto/calculations";
import { formatDate } from "@/lib/pto/format";
import { revokeInvite, reviewTimeOffRequest } from "@/app/dashboard/actions";
import { Card } from "@/components/ui/Card";
import { Button } from "@/components/ui/Button";
import { InviteForm } from "@/components/dashboard/InviteForm";
import { CopyLinkButton } from "@/components/dashboard/CopyLinkButton";

const ROLE_LABELS: Record<string, string> = {
  OWNER: "Owner",
  ADMIN: "Admin",
  EMPLOYEE: "Employee",
};

const siteUrl = process.env.NEXT_PUBLIC_SITE_URL ?? "";

export default async function TeamPage() {
  const { membership } = await requireAdminMembership();
  const organizationId = membership.organizationId;

  const [members, invites, pendingRequests, policy] = await Promise.all([
    listOrgMembers(organizationId),
    listPendingInvites(organizationId),
    listPendingRequestsForOrg(organizationId),
    getDefaultPolicy(organizationId),
  ]);

  const now = new Date();
  const rosterBalances = policy
    ? await Promise.all(
        members.map(async (member) => {
          const bucket = await getOrCreateBucket(policy.id, member.id);
          const config = bucketToAccrualConfig(bucket, policy);
          const balanceMinutes = projectBalanceWithVacations(config, now, approvedForBucket(member.requests, bucket.id));
          return { memberId: member.id, hours: minutesToHours(balanceMinutes) };
        })
      )
    : [];
  const balanceByMember = new Map(rosterBalances.map((b) => [b.memberId, b.hours]));

  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-2xl">Team</h1>
        <p className="mt-1 text-ink-600">Invite employees and review their time-off requests.</p>
      </div>

      {pendingRequests.length > 0 && (
        <Card>
          <h2 className="mb-4 text-lg text-ink-900">Pending requests</h2>
          <div className="space-y-3">
            {pendingRequests.map((request) => (
              <div
                key={request.id}
                className="flex flex-wrap items-center justify-between gap-3 rounded-lg border border-ink-200 p-4"
              >
                <div>
                  <p className="font-medium text-ink-900">
                    {request.member.user.email} · {request.name} · {request.bucket.policy.name}
                  </p>
                  <p className="text-sm text-ink-600">
                    {formatDate(request.startDate)} – {formatDate(request.endDate)} ·{" "}
                    {minutesToHours(request.hoursRequiredMinutes).toFixed(1)} hrs
                  </p>
                </div>
                <div className="flex gap-2">
                  <form action={reviewTimeOffRequest.bind(null, request.id, "APPROVED")}>
                    <Button type="submit" size="sm">
                      Approve
                    </Button>
                  </form>
                  <form action={reviewTimeOffRequest.bind(null, request.id, "DENIED")}>
                    <Button type="submit" variant="secondary" size="sm">
                      Deny
                    </Button>
                  </form>
                </div>
              </div>
            ))}
          </div>
        </Card>
      )}

      <Card>
        <h2 className="mb-4 text-lg text-ink-900">Roster</h2>
        <div className="overflow-hidden rounded-lg border border-ink-200">
          {members.map((member, i) => (
            <div
              key={member.id}
              className={`flex items-center justify-between px-4 py-3 text-sm ${i > 0 ? "border-t border-ink-200" : ""}`}
            >
              <div>
                <p className="font-medium text-ink-900">{member.user.email}</p>
                <p className="text-ink-500">{ROLE_LABELS[member.role]}</p>
              </div>
              <p className="font-medium text-ink-900">
                {(balanceByMember.get(member.id) ?? 0).toFixed(1)} hrs
              </p>
            </div>
          ))}
        </div>
      </Card>

      <Card>
        <h2 className="mb-4 text-lg text-ink-900">Invite someone</h2>
        <InviteForm />
      </Card>

      {invites.length > 0 && (
        <Card>
          <h2 className="mb-4 text-lg text-ink-900">Pending invites</h2>
          <div className="space-y-3">
            {invites.map((invite) => (
              <div
                key={invite.id}
                className="flex flex-wrap items-center justify-between gap-3 rounded-lg border border-ink-200 p-4"
              >
                <div>
                  <p className="font-medium text-ink-900">
                    {invite.email} · {ROLE_LABELS[invite.role]}
                  </p>
                </div>
                <div className="flex items-center gap-4">
                  <CopyLinkButton link={`${siteUrl}/invite/${invite.token}`} />
                  <form action={revokeInvite.bind(null, invite.id)}>
                    <button type="submit" className="text-sm text-ink-400 hover:text-red-600">
                      Revoke
                    </button>
                  </form>
                </div>
              </div>
            ))}
          </div>
        </Card>
      )}
    </div>
  );
}
