"use server";

import { randomBytes } from "node:crypto";
import { revalidatePath } from "next/cache";
import { z } from "zod";
import { requireActiveSubscription, requireAdminMembership, requireUser } from "@/lib/auth";
import { prisma } from "@/lib/prisma";
import { hoursToMinutes, projectBalanceMinutes } from "@/lib/pto/calculations";
import {
  bucketToAccrualConfig,
  getDefaultPolicy,
  getMembership,
  getOrCreateBucket,
  listAdminEmails,
  requireDefaultPolicyAndBucket,
  requireMembership,
} from "@/lib/pto/queries";
import { formatDate } from "@/lib/pto/format";
import { adjustSeatCount } from "@/lib/billing-actions";
import { track } from "@/lib/analytics";
import { sendEmail } from "@/lib/email";
import { notifyChat } from "@/lib/chat-notify";

export type ActionState = { error: string | null; success?: boolean };

const orgSchema = z.object({
  organizationName: z.string().trim().min(1, "Give your company a name.").max(100),
  hoursPerDay: z.coerce.number().min(1).max(24),
  annualAccrualHours: z.coerce.number().min(0),
  accrualFrequency: z.enum(["WEEKLY", "BIWEEKLY", "SEMIMONTHLY", "MONTHLY", "ANNUALLY", "PER_HOUR_WORKED"]),
  hoursWorkedPerWeek: z.coerce.number().min(1).max(80).default(40),
  maxBalanceHours: z.string().optional(),
  excludeUsHolidays: z.coerce.boolean().default(false),
});

/** Creates the organization, the owner's membership, and the default
 * Vacation policy. Only runs once per user — onboarding redirects away if
 * a membership already exists. */
export async function createOrganization(_prevState: ActionState, formData: FormData): Promise<ActionState> {
  const user = await requireUser();

  const existing = await getMembership(user.id);
  if (existing) return { error: "You're already part of an organization." };

  const parsed = orgSchema.safeParse(Object.fromEntries(formData));
  if (!parsed.success) {
    return { error: parsed.error.issues[0]?.message ?? "Invalid input." };
  }
  const data = parsed.data;
  const maxBalanceMinutes = data.maxBalanceHours ? hoursToMinutes(Number(data.maxBalanceHours)) : null;

  await prisma.organization.create({
    data: {
      name: data.organizationName,
      members: {
        create: { userId: user.id, role: "OWNER" },
      },
      policies: {
        create: {
          type: "VACATION",
          name: "Vacation",
          isDefault: true,
          hoursPerDayMinutes: hoursToMinutes(data.hoursPerDay),
          accrualAmountMinutes: hoursToMinutes(data.annualAccrualHours),
          accrualFrequency: data.accrualFrequency,
          hoursWorkedPerWeek: Math.round(data.hoursWorkedPerWeek),
          maxBalanceMinutes,
          excludeUsHolidays: data.excludeUsHolidays,
        },
      },
    },
  });

  revalidatePath("/dashboard");
  return { error: null, success: true };
}

const policySchema = orgSchema.omit({ organizationName: true });

/** Updates the org's default policy rules. Admin/owner only. */
export async function updatePolicy(_prevState: ActionState, formData: FormData): Promise<ActionState> {
  const { membership } = await requireAdminMembership();

  const parsed = policySchema.safeParse(Object.fromEntries(formData));
  if (!parsed.success) {
    return { error: parsed.error.issues[0]?.message ?? "Invalid input." };
  }
  const data = parsed.data;
  const maxBalanceMinutes = data.maxBalanceHours ? hoursToMinutes(Number(data.maxBalanceHours)) : null;

  const policy = await getDefaultPolicy(membership.organizationId);
  if (!policy) return { error: "No policy found." };

  await prisma.ptoPolicy.update({
    where: { id: policy.id },
    data: {
      hoursPerDayMinutes: hoursToMinutes(data.hoursPerDay),
      accrualAmountMinutes: hoursToMinutes(data.annualAccrualHours),
      accrualFrequency: data.accrualFrequency,
      hoursWorkedPerWeek: Math.round(data.hoursWorkedPerWeek),
      maxBalanceMinutes,
      excludeUsHolidays: data.excludeUsHolidays,
    },
  });

  revalidatePath("/dashboard");
  revalidatePath("/dashboard/settings");
  return { error: null, success: true };
}

const newPolicySchema = policySchema.extend({
  type: z.enum(["VACATION", "SICK", "PERSONAL", "FLOATING_HOLIDAY", "CUSTOM"]),
  name: z.string().trim().min(1, "Give this leave type a name.").max(60),
});

/** Adds another leave category (e.g. "Sick Leave") alongside the org's
 * default policy, with its own accrual rules. Admin/owner only. */
export async function createPolicy(_prevState: ActionState, formData: FormData): Promise<ActionState> {
  const { membership } = await requireAdminMembership();

  const parsed = newPolicySchema.safeParse(Object.fromEntries(formData));
  if (!parsed.success) {
    return { error: parsed.error.issues[0]?.message ?? "Invalid input." };
  }
  const data = parsed.data;
  const maxBalanceMinutes = data.maxBalanceHours ? hoursToMinutes(Number(data.maxBalanceHours)) : null;

  await prisma.ptoPolicy.create({
    data: {
      organizationId: membership.organizationId,
      type: data.type,
      name: data.name,
      isDefault: false,
      hoursPerDayMinutes: hoursToMinutes(data.hoursPerDay),
      accrualAmountMinutes: hoursToMinutes(data.annualAccrualHours),
      accrualFrequency: data.accrualFrequency,
      hoursWorkedPerWeek: Math.round(data.hoursWorkedPerWeek),
      maxBalanceMinutes,
      excludeUsHolidays: data.excludeUsHolidays,
    },
  });

  revalidatePath("/dashboard/settings");
  revalidatePath("/dashboard/requests");
  return { error: null, success: true };
}

const inviteSchema = z.object({
  email: z.string().trim().email("Enter a valid email address."),
  role: z.enum(["ADMIN", "EMPLOYEE"]),
});

export async function createInvite(_prevState: ActionState, formData: FormData): Promise<ActionState> {
  const { membership } = await requireAdminMembership();

  const parsed = inviteSchema.safeParse(Object.fromEntries(formData));
  if (!parsed.success) {
    return { error: parsed.error.issues[0]?.message ?? "Invalid input." };
  }

  await prisma.invite.create({
    data: {
      organizationId: membership.organizationId,
      email: parsed.data.email,
      role: parsed.data.role,
      token: randomBytes(24).toString("base64url"),
      expiresAt: new Date(Date.now() + 14 * 24 * 60 * 60 * 1000),
    },
  });

  revalidatePath("/dashboard/team");
  return { error: null, success: true };
}

/** Rotates the org's calendar feed token, e.g. if the link leaked. Any
 * calendar app already subscribed to the old URL stops receiving updates. */
export async function regenerateCalendarToken() {
  const { membership } = await requireAdminMembership();
  await prisma.organization.update({
    where: { id: membership.organizationId },
    data: { calendarToken: randomBytes(16).toString("hex") },
  });
  revalidatePath("/dashboard/settings");
}

const integrationsSchema = z.object({
  slackWebhookUrl: z.string().trim().url("Enter a valid URL.").optional().or(z.literal("")),
  teamsWebhookUrl: z.string().trim().url("Enter a valid URL.").optional().or(z.literal("")),
});

/** Admin-pasted Slack/Teams "Incoming Webhook" URLs for chat notifications
 * — no app install or OAuth needed on either side. */
export async function updateIntegrations(_prevState: ActionState, formData: FormData): Promise<ActionState> {
  const { membership } = await requireAdminMembership();

  const parsed = integrationsSchema.safeParse(Object.fromEntries(formData));
  if (!parsed.success) {
    return { error: parsed.error.issues[0]?.message ?? "Invalid input." };
  }
  const data = parsed.data;

  await prisma.organization.update({
    where: { id: membership.organizationId },
    data: {
      slackWebhookUrl: data.slackWebhookUrl || null,
      teamsWebhookUrl: data.teamsWebhookUrl || null,
    },
  });

  revalidatePath("/dashboard/settings");
  return { error: null, success: true };
}

export async function revokeInvite(inviteId: string) {
  const { membership } = await requireAdminMembership();
  await prisma.invite.updateMany({
    where: { id: inviteId, organizationId: membership.organizationId, status: "PENDING" },
    data: { status: "REVOKED" },
  });
  revalidatePath("/dashboard/team");
}

/** Joins the current user to the organization behind an invite token,
 * creating their membership and a bucket for every existing policy, and
 * bumps the org's Stripe seat count by one. */
export async function acceptInvite(token: string): Promise<{ error: string | null }> {
  const user = await requireUser();

  const invite = await prisma.invite.findUnique({ where: { token } });
  if (!invite || invite.status !== "PENDING") {
    return { error: "This invite link is no longer valid." };
  }
  if (invite.expiresAt && invite.expiresAt < new Date()) {
    return { error: "This invite link has expired. Ask an admin to send a new one." };
  }
  if (invite.email.toLowerCase() !== user.email.toLowerCase()) {
    return { error: "This invite was sent to a different email address. Log in with that address to accept it." };
  }

  const alreadyMember = await prisma.organizationMember.findUnique({
    where: { organizationId_userId: { organizationId: invite.organizationId, userId: user.id } },
  });
  if (alreadyMember) {
    return { error: null };
  }

  const member = await prisma.organizationMember.create({
    data: { organizationId: invite.organizationId, userId: user.id, role: invite.role },
  });

  const policies = await prisma.ptoPolicy.findMany({ where: { organizationId: invite.organizationId } });
  for (const policy of policies) {
    await getOrCreateBucket(policy.id, member.id);
  }

  await prisma.invite.update({ where: { id: invite.id }, data: { status: "ACCEPTED" } });
  await adjustSeatCount(invite.organizationId, 1);

  revalidatePath("/dashboard");
  return { error: null };
}

const myBucketSchema = z.object({
  startingBalanceHours: z.coerce.number().min(0),
  employmentStartDate: z.string().optional().nullable(),
});

/** Lets a member set their own starting balance and employment start
 * date — personal info the org-wide policy doesn't carry. */
export async function updateMyBucket(_prevState: ActionState, formData: FormData): Promise<ActionState> {
  const user = await requireActiveSubscription();
  const membership = await requireMembership(user.id);
  const { bucket } = await requireDefaultPolicyAndBucket(membership);

  const parsed = myBucketSchema.safeParse(Object.fromEntries(formData));
  if (!parsed.success) {
    return { error: parsed.error.issues[0]?.message ?? "Invalid input." };
  }
  const data = parsed.data;
  const employmentStartDate = data.employmentStartDate
    ? new Date(`${data.employmentStartDate}T00:00:00.000Z`)
    : null;

  await prisma.ptoBucket.update({
    where: { id: bucket.id },
    data: {
      startingBalanceMinutes: hoursToMinutes(data.startingBalanceHours),
      balanceAsOfDate: new Date(),
      employmentStartDate,
    },
  });

  revalidatePath("/dashboard");
  revalidatePath("/dashboard/settings");
  return { error: null, success: true };
}

const requestSchema = z
  .object({
    policyId: z.string().min(1, "Select a leave type."),
    name: z.string().trim().min(1, "Give your request a name.").max(100),
    startDate: z.string().min(1, "Start date is required."),
    endDate: z.string().min(1, "End date is required."),
    hoursRequired: z.coerce.number().min(0.5, "Enter how many PTO hours the request needs."),
  })
  .refine((data) => data.endDate >= data.startDate, {
    message: "End date must be on or after the start date.",
    path: ["endDate"],
  });

export async function createTimeOffRequest(_prevState: ActionState, formData: FormData): Promise<ActionState> {
  const user = await requireActiveSubscription();
  const membership = await requireMembership(user.id);

  const parsed = requestSchema.safeParse(Object.fromEntries(formData));
  if (!parsed.success) {
    return { error: parsed.error.issues[0]?.message ?? "Invalid input." };
  }
  const data = parsed.data;

  const policy = await prisma.ptoPolicy.findFirst({
    where: { id: data.policyId, organizationId: membership.organizationId },
  });
  if (!policy) return { error: "Leave type not found." };
  const bucket = await getOrCreateBucket(policy.id, membership.id);

  await prisma.timeOffRequest.create({
    data: {
      organizationId: membership.organizationId,
      bucketId: bucket.id,
      memberId: membership.id,
      name: data.name,
      startDate: new Date(`${data.startDate}T00:00:00.000Z`),
      endDate: new Date(`${data.endDate}T00:00:00.000Z`),
      hoursRequiredMinutes: hoursToMinutes(data.hoursRequired),
    },
  });

  track({ name: "vacation_created", hoursRequired: data.hoursRequired });
  revalidatePath("/dashboard/requests");
  revalidatePath("/dashboard");

  const adminEmails = await listAdminEmails(membership.organizationId);
  if (adminEmails.length > 0) {
    await sendEmail(
      adminEmails,
      `New time-off request from ${user.email}`,
      `${user.email} requested "${data.name}" (${policy.name}) from ${data.startDate} to ${data.endDate}. Review it at ${process.env.NEXT_PUBLIC_SITE_URL ?? ""}/dashboard/team`
    );
  }
  await notifyChat(
    membership.organization,
    `📝 *${user.email}* requested time off: "${data.name}" (${policy.name}), ${data.startDate} to ${data.endDate}.`
  );

  return { error: null, success: true };
}

export async function cancelTimeOffRequest(requestId: string) {
  const user = await requireActiveSubscription();
  const membership = await requireMembership(user.id);
  await prisma.timeOffRequest.updateMany({
    where: { id: requestId, memberId: membership.id, status: "PENDING" },
    data: { status: "CANCELLED" },
  });
  revalidatePath("/dashboard/requests");
  revalidatePath("/dashboard");
}

export async function reviewTimeOffRequest(requestId: string, decision: "APPROVED" | "DENIED") {
  const { membership } = await requireAdminMembership();

  const request = await prisma.timeOffRequest.findFirst({
    where: { id: requestId, organizationId: membership.organizationId, status: "PENDING" },
    include: { member: { include: { user: true } } },
  });
  if (!request) return;

  // Conditional update: only flips a request that is still PENDING in this
  // org, so a double-click or two admins deciding at once (or a cancel in
  // between) can't decide it twice or send duplicate/contradicting notices.
  const { count } = await prisma.timeOffRequest.updateMany({
    where: { id: request.id, organizationId: membership.organizationId, status: "PENDING" },
    data: { status: decision, reviewedByMemberId: membership.id, reviewedAt: new Date() },
  });

  revalidatePath("/dashboard/team");
  revalidatePath("/dashboard/requests");

  if (count !== 1) return;

  const verb = decision === "APPROVED" ? "approved" : "denied";
  await sendEmail(
    request.member.user.email,
    `Your time-off request was ${verb}`,
    `Your request "${request.name}" (${formatDate(request.startDate)} – ${formatDate(request.endDate)}) was ${verb}.`
  );
  const emoji = decision === "APPROVED" ? "✅" : "❌";
  await notifyChat(
    membership.organization,
    `${emoji} *${request.member.user.email}*'s request "${request.name}" was ${verb}.`
  );
}

const transactionSchema = z.object({
  type: z.enum(["EARNED", "USED", "ADJUSTMENT"]),
  direction: z.enum(["increase", "decrease"]).default("increase"),
  amountHours: z.coerce.number().positive("Enter an amount greater than 0."),
  occurredOn: z.string().min(1, "Date is required."),
  note: z.string().trim().max(280).optional(),
});

export async function createTransaction(_prevState: ActionState, formData: FormData): Promise<ActionState> {
  const user = await requireActiveSubscription();
  const membership = await requireMembership(user.id);
  const { policy, bucket } = await requireDefaultPolicyAndBucket(membership);

  const parsed = transactionSchema.safeParse(Object.fromEntries(formData));
  if (!parsed.success) {
    return { error: parsed.error.issues[0]?.message ?? "Invalid input." };
  }
  const data = parsed.data;

  const magnitudeMinutes = hoursToMinutes(data.amountHours);
  const isNegative = data.type === "USED" || (data.type === "ADJUSTMENT" && data.direction === "decrease");
  const signedMinutes = isNegative ? -magnitudeMinutes : magnitudeMinutes;

  await prisma.ptoTransaction.create({
    data: {
      bucketId: bucket.id,
      type: data.type,
      amountMinutes: signedMinutes,
      occurredOn: new Date(`${data.occurredOn}T00:00:00.000Z`),
      note: data.note || null,
    },
  });

  // Rebase the bucket's baseline so the computed balance reflects this
  // entry going forward, keeping the accrual formula the single source of
  // truth for projections.
  const config = bucketToAccrualConfig(bucket, policy);
  const now = new Date();
  const newBalance = projectBalanceMinutes(config, now) + signedMinutes;

  await prisma.ptoBucket.update({
    where: { id: bucket.id },
    data: { startingBalanceMinutes: newBalance, balanceAsOfDate: now },
  });

  revalidatePath("/dashboard/activity");
  revalidatePath("/dashboard");
  return { error: null, success: true };
}
