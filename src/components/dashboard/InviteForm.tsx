"use client";

import { useActionState } from "react";
import { createInvite, type ActionState } from "@/app/dashboard/actions";
import { Button } from "@/components/ui/Button";
import { FieldGroup, Input, Label, Select } from "@/components/ui/Field";

const initialState: ActionState = { error: null };

export function InviteForm() {
  const [state, formAction, isPending] = useActionState(createInvite, initialState);

  return (
    <form action={formAction} className="space-y-1">
      <div className="grid gap-4 sm:grid-cols-3">
        <FieldGroup>
          <Label htmlFor="i-email">Email</Label>
          <Input id="i-email" name="email" type="email" required />
        </FieldGroup>
        <FieldGroup>
          <Label htmlFor="i-role">Role</Label>
          <Select id="i-role" name="role" defaultValue="EMPLOYEE">
            <option value="EMPLOYEE">Employee</option>
            <option value="ADMIN">Admin</option>
          </Select>
        </FieldGroup>
      </div>

      {state.error && <p className="mb-4 text-sm text-red-600">{state.error}</p>}
      {state.success && (
        <p className="mb-4 text-sm text-brand-700">
          Invite created — copy its link from the list below to send it.
        </p>
      )}

      <Button type="submit" disabled={isPending}>
        {isPending ? "Creating…" : "Create invite link"}
      </Button>
    </form>
  );
}
