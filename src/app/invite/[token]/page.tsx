import { redirect } from "next/navigation";
import type { Metadata } from "next";
import { getSupabaseUser } from "@/lib/auth";
import { acceptInvite } from "@/app/dashboard/actions";
import { prisma } from "@/lib/prisma";
import { Card } from "@/components/ui/Card";
import { Container } from "@/components/ui/Container";
import { ButtonLink } from "@/components/ui/Button";

export const metadata: Metadata = {
  title: "Join your team",
  robots: { index: false },
};

export default async function InvitePage({ params }: { params: Promise<{ token: string }> }) {
  const { token } = await params;
  const user = await getSupabaseUser();

  if (user) {
    const result = await acceptInvite(token);
    if (!result.error) {
      redirect("/dashboard");
    }
    return (
      <Container className="flex min-h-[60vh] items-center justify-center py-16">
        <Card className="max-w-sm text-center">
          <p className="text-ink-700">{result.error}</p>
        </Card>
      </Container>
    );
  }

  const invite = await prisma.invite.findUnique({
    where: { token },
    include: { organization: true },
  });

  if (!invite || invite.status !== "PENDING") {
    return (
      <Container className="flex min-h-[60vh] items-center justify-center py-16">
        <Card className="max-w-sm text-center">
          <p className="text-ink-700">This invite link is no longer valid.</p>
        </Card>
      </Container>
    );
  }

  const next = `/invite/${token}`;

  return (
    <Container className="flex min-h-[60vh] items-center justify-center py-16">
      <Card className="max-w-sm text-center">
        <h1 className="text-xl text-ink-900">You&apos;re invited to {invite.organization.name}</h1>
        <p className="mt-2 text-sm text-ink-600">
          Create an account or log in to join and see your PTO balance.
        </p>
        <div className="mt-6 flex flex-col gap-3">
          <ButtonLink href={`/signup?next=${encodeURIComponent(next)}`}>Create account</ButtonLink>
          <ButtonLink href={`/login?next=${encodeURIComponent(next)}`} variant="secondary">
            Log in
          </ButtonLink>
        </div>
      </Card>
    </Container>
  );
}
