import { PrismaClient } from "@prisma/client";

const prisma = new PrismaClient();

const DEMO_OWNER_ID = "00000000-0000-0000-0000-000000000001";
const DEMO_EMPLOYEE_ID = "00000000-0000-0000-0000-000000000002";

async function main() {
  const owner = await prisma.user.upsert({
    where: { id: DEMO_OWNER_ID },
    update: {},
    create: { id: DEMO_OWNER_ID, email: "owner@pto-tracker.app" },
  });

  const employee = await prisma.user.upsert({
    where: { id: DEMO_EMPLOYEE_ID },
    update: {},
    create: { id: DEMO_EMPLOYEE_ID, email: "employee@pto-tracker.app" },
  });

  const org = await prisma.organization.upsert({
    where: { id: "demo-org" },
    update: {},
    create: { id: "demo-org", name: "Acme Co" },
  });

  const ownerMember = await prisma.organizationMember.upsert({
    where: { organizationId_userId: { organizationId: org.id, userId: owner.id } },
    update: {},
    create: { organizationId: org.id, userId: owner.id, role: "OWNER" },
  });

  const employeeMember = await prisma.organizationMember.upsert({
    where: { organizationId_userId: { organizationId: org.id, userId: employee.id } },
    update: {},
    create: { organizationId: org.id, userId: employee.id, role: "EMPLOYEE" },
  });

  const policy = await prisma.ptoPolicy.upsert({
    where: { id: "demo-policy-vacation" },
    update: {},
    create: {
      id: "demo-policy-vacation",
      organizationId: org.id,
      type: "VACATION",
      name: "Vacation",
      isDefault: true,
      hoursPerDayMinutes: 480,
      accrualAmountMinutes: 60 * 120, // 120 hours/year
      accrualFrequency: "BIWEEKLY",
      maxBalanceMinutes: 60 * 200,
    },
  });

  const ownerBucket = await prisma.ptoBucket.upsert({
    where: { policyId_memberId: { policyId: policy.id, memberId: ownerMember.id } },
    update: {},
    create: {
      policyId: policy.id,
      memberId: ownerMember.id,
      startingBalanceMinutes: 60 * 90,
      balanceAsOfDate: new Date(),
    },
  });

  await prisma.ptoBucket.upsert({
    where: { policyId_memberId: { policyId: policy.id, memberId: employeeMember.id } },
    update: {},
    create: {
      policyId: policy.id,
      memberId: employeeMember.id,
      startingBalanceMinutes: 60 * 48,
      balanceAsOfDate: new Date(),
    },
  });

  await prisma.ptoTransaction.createMany({
    data: [
      {
        bucketId: ownerBucket.id,
        type: "EARNED",
        amountMinutes: Math.round(60 * 4.6),
        occurredOn: new Date(Date.now() - 14 * 86_400_000),
        note: "Biweekly accrual",
      },
      {
        bucketId: ownerBucket.id,
        type: "USED",
        amountMinutes: -60 * 16,
        occurredOn: new Date(Date.now() - 45 * 86_400_000),
        note: "Long weekend",
      },
    ],
    skipDuplicates: true,
  });

  await prisma.timeOffRequest.upsert({
    where: { id: "demo-request-1" },
    update: {},
    create: {
      id: "demo-request-1",
      organizationId: org.id,
      bucketId: ownerBucket.id,
      memberId: ownerMember.id,
      name: "Summer trip to Portugal",
      startDate: new Date(Date.now() + 60 * 86_400_000),
      endDate: new Date(Date.now() + 67 * 86_400_000),
      hoursRequiredMinutes: 60 * 40,
      status: "PENDING",
    },
  });

  await prisma.subscription.upsert({
    where: { organizationId: org.id },
    update: {},
    create: { organizationId: org.id, status: "ACTIVE", seatCount: 2 },
  });

  console.log("Seed complete. Demo org:", org.name, "owner:", owner.email, "employee:", employee.email);
}

main()
  .catch((err) => {
    console.error(err);
    process.exit(1);
  })
  .finally(async () => {
    await prisma.$disconnect();
  });
