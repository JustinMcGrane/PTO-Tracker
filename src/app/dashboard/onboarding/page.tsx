import { redirect } from "next/navigation";
import { requireUser } from "@/lib/auth";
import { getMembership } from "@/lib/pto/queries";
import { Card } from "@/components/ui/Card";
import { OrganizationForm } from "@/components/dashboard/OrganizationForm";

export default async function OnboardingPage() {
  const user = await requireUser();
  const existing = await getMembership(user.id);
  if (existing) redirect("/dashboard");

  return (
    <div className="mx-auto max-w-2xl">
      <h1 className="text-2xl">Set up your company</h1>
      <p className="mt-2 text-ink-600">
        Tell us how PTO works at your company and we&apos;ll keep everyone&apos;s balance and
        projections up to date automatically.
      </p>
      <Card className="mt-6">
        <OrganizationForm mode="create" redirectOnSuccess="/dashboard/billing" />
      </Card>
    </div>
  );
}
