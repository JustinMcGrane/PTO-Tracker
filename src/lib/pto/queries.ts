import "server-only";
import { redirect } from "next/navigation";
import { prisma } from "@/lib/prisma";
import type { AccrualConfig } from "@/lib/pto/types";
import type { OrganizationMember, Organization, PtoBucket, PtoPolicy } from "@prisma/client";

export function bucketToAccrualConfig(bucket: PtoBucket, policy: PtoPolicy): AccrualConfig {
  return {
    startingBalanceMinutes: bucket.startingBalanceMinutes,
    asOfDate: bucket.balanceAsOfDate,
    annualAccrualMinutes: policy.accrualAmountMinutes,
    frequency: policy.accrualFrequency,
    maxBalanceMinutes: policy.maxBalanceMinutes,
    hoursPerDayMinutes: policy.hoursPerDayMinutes,
    hoursWorkedPerWeek: policy.hoursWorkedPerWeek,
  };
}

/** The user's membership in their organization, or null if they haven't
 * created/joined one yet. Scoped to the given userId only. A user can
 * structurally belong to more than one org; the MVP UI assumes the first. */
export async function getMembership(
  userId: string
): Promise<(OrganizationMember & { organization: Organization }) | null> {
  return prisma.organizationMember.findFirst({
    where: { userId },
    orderBy: { createdAt: "asc" },
    include: { organization: true },
  });
}

/** For dashboard pages that need an org membership to function; redirects
 * to onboarding if the user hasn't created/joined one yet. */
export async function requireMembership(
  userId: string
): Promise<OrganizationMember & { organization: Organization }> {
  const membership = await getMembership(userId);
  if (!membership) {
    redirect("/dashboard/onboarding");
  }
  return membership;
}

export async function getDefaultPolicy(organizationId: string): Promise<PtoPolicy | null> {
  return prisma.ptoPolicy.findFirst({
    where: { organizationId },
    orderBy: { createdAt: "asc" },
  });
}

export async function listPolicies(organizationId: string): Promise<PtoPolicy[]> {
  return prisma.ptoPolicy.findMany({
    where: { organizationId },
    orderBy: { createdAt: "asc" },
  });
}

/** The member's own balance bucket for a policy, creating an empty one on
 * first access (e.g. a policy added after the member already joined). */
export async function getOrCreateBucket(policyId: string, memberId: string): Promise<PtoBucket> {
  const existing = await prisma.ptoBucket.findUnique({
    where: { policyId_memberId: { policyId, memberId } },
  });
  if (existing) return existing;

  return prisma.ptoBucket.create({
    data: { policyId, memberId, startingBalanceMinutes: 0, balanceAsOfDate: new Date() },
  });
}

/** For dashboard pages that need the member's default policy/bucket to
 * function; redirects to onboarding if the org hasn't set one up yet. */
export async function requireDefaultPolicyAndBucket(
  membership: OrganizationMember
): Promise<{ policy: PtoPolicy; bucket: PtoBucket }> {
  const policy = await getDefaultPolicy(membership.organizationId);
  if (!policy) {
    redirect("/dashboard/onboarding");
  }
  const bucket = await getOrCreateBucket(policy.id, membership.id);
  return { policy, bucket };
}

export async function getSubscription(organizationId: string) {
  return prisma.subscription.findUnique({ where: { organizationId } });
}

export async function listOrgMembers(organizationId: string) {
  return prisma.organizationMember.findMany({
    where: { organizationId },
    include: { user: true },
    orderBy: { createdAt: "asc" },
  });
}

export async function listPendingInvites(organizationId: string) {
  return prisma.invite.findMany({
    where: { organizationId, status: "PENDING" },
    orderBy: { createdAt: "desc" },
  });
}

export async function listRequestsForMember(memberId: string) {
  return prisma.timeOffRequest.findMany({
    where: { memberId },
    orderBy: { startDate: "asc" },
  });
}

export async function listPendingRequestsForOrg(organizationId: string) {
  return prisma.timeOffRequest.findMany({
    where: { organizationId, status: "PENDING" },
    include: { member: { include: { user: true } } },
    orderBy: { startDate: "asc" },
  });
}

export async function listTransactions(bucketId: string, limit = 25) {
  return prisma.ptoTransaction.findMany({
    where: { bucketId },
    orderBy: { occurredOn: "desc" },
    take: limit,
  });
}
