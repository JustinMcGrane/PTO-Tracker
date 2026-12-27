import { Estimate } from "@/components/marketing/NextStep";
import { source } from "@/lib/metrics";
import type { Metadata } from "next";
import Link from "next/link";
import { redirect } from "next/navigation";
import { getSupabaseUser } from "@/lib/auth";
import { SEAT_PRICE, TRIAL_CARD_DISCLOSURE } from "@/lib/plan";
import { Card } from "@/components/ui/Card";
import { Container } from "@/components/ui/Container";
import { SignupForm } from "@/components/marketing/SignupForm";

export const metadata: Metadata = {
  title: "Sign up",
  description: "Create an Easy Time Off account for your company, or join your team's existing account.",
  robots: { index: false },
};

export default async function SignupPage({
  searchParams,
}: {
  searchParams: Promise<{ next?: string; from?: string }>;
}) {
  const { next, from } = await searchParams;
  const origin = next ? "direct" : source.safeParse(from).data ?? "direct";
  const user = await getSupabaseUser();
  if (user) redirect(next ?? "/dashboard");

  return (
    <Container className="flex min-h-[70vh] items-center justify-center py-16">
      <div className="w-full max-w-sm">
        <h1 className="mb-2 text-center text-2xl">{next ? "Join your team" : "Set up your company"}</h1>
        <p className="mb-6 text-center text-sm text-ink-600">
          {next
            ? "Create your account to accept the invite and see your PTO balance."
            : `14-day free trial, then $${SEAT_PRICE.monthly}/seat/month or $${SEAT_PRICE.annual}/seat/year. Cancel anytime. ${TRIAL_CARD_DISCLOSURE}`}
        </p>
        {!next && <Estimate source={origin} />}
        <Card>
          <SignupForm source={origin} next={next} />
        </Card>
        <p className="mt-6 text-center text-sm text-ink-600">
          Already have an account?{" "}
          <Link
            href={next ? `/login?next=${encodeURIComponent(next)}` : "/login"}
            className="font-medium text-brand-700 hover:text-brand-800"
          >
            Log in
          </Link>
        </p>
      </div>
    </Container>
  );
}
