"use client";

import { useActionState } from "react";
import { signUp, type AuthActionState } from "@/lib/auth-actions";
import { Button } from "@/components/ui/Button";
import { FieldGroup, HelpText, Input, Label } from "@/components/ui/Field";

const initialState: AuthActionState = { error: null };

export function SignupForm({ next }: { next?: string }) {
  const [state, formAction, isPending] = useActionState(signUp, initialState);
  const isInvite = Boolean(next);

  if (state.needsConfirmation) {
    return (
      <p className="text-sm text-ink-700">
        Check your email for a confirmation link.{" "}
        {isInvite
          ? "Once you confirm, you'll join your team automatically."
          : "Once you confirm, you'll continue straight to payment to activate your account."}
      </p>
    );
  }

  return (
    <form action={formAction} className="space-y-1">
      {next && <input type="hidden" name="next" value={next} />}
      <FieldGroup>
        <Label htmlFor="email">Email</Label>
        <Input id="email" name="email" type="email" autoComplete="email" required />
      </FieldGroup>
      <FieldGroup>
        <Label htmlFor="password">Password</Label>
        <Input id="password" name="password" type="password" autoComplete="new-password" required minLength={8} />
        <HelpText>At least 8 characters.</HelpText>
      </FieldGroup>

      {state.error && <p className="mb-4 text-sm text-red-600">{state.error}</p>}

      <Button type="submit" className="w-full" disabled={isPending}>
        {isPending ? "Creating account…" : isInvite ? "Create account & join team" : "Create account & continue to payment"}
      </Button>
    </form>
  );
}
