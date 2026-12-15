import { NextResponse } from "next/server";
import { getCurrentUser } from "@/lib/auth";
import { getDefaultPolicy, getMembership, getOrCreateBucket, getSubscription } from "@/lib/pto/queries";
import { minutesToHours } from "@/lib/pto/calculations";
import { hasActiveSubscription } from "@/lib/plan";
import { prisma } from "@/lib/prisma";

export async function GET() {
  const user = await getCurrentUser();
  if (!user) {
    return NextResponse.json({ error: "Not signed in." }, { status: 401 });
  }

  const membership = await getMembership(user.id);
  if (!membership) {
    return NextResponse.json({ error: "No organization found." }, { status: 404 });
  }

  const subscription = await getSubscription(membership.organizationId);
  if (!hasActiveSubscription(subscription)) {
    return NextResponse.json({ error: "An active subscription is required." }, { status: 403 });
  }

  const policy = await getDefaultPolicy(membership.organizationId);
  if (!policy) {
    return NextResponse.json({ error: "No PTO policy found." }, { status: 404 });
  }
  const bucket = await getOrCreateBucket(policy.id, membership.id);

  const transactions = await prisma.ptoTransaction.findMany({
    where: { bucketId: bucket.id },
    orderBy: { occurredOn: "desc" },
  });

  const header = "date,type,hours,note\n";
  const rows = transactions
    .map((t) =>
      [
        t.occurredOn.toISOString().slice(0, 10),
        t.type,
        minutesToHours(t.amountMinutes).toFixed(2),
        csvEscape(t.note ?? ""),
      ].join(",")
    )
    .join("\n");

  return new NextResponse(header + rows, {
    headers: {
      "Content-Type": "text/csv",
      "Content-Disposition": 'attachment; filename="pto-history.csv"',
    },
  });
}

function csvEscape(value: string): string {
  if (value.includes(",") || value.includes('"') || value.includes("\n")) {
    return `"${value.replace(/"/g, '""')}"`;
  }
  return value;
}
