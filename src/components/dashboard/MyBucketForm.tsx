"use client";

import { useActionState } from "react";
import { updateMyBucket, type ActionState } from "@/app/dashboard/actions";
import { Button } from "@/components/ui/Button";
import { FieldGroup, Input, Label } from "@/components/ui/Field";

const initialState: ActionState = { error: null };

export interface MyBucketDefaults {
  startingBalanceHours: number;
  employmentStartDate: string;
}

export function MyBucketForm({ defaults }: { defaults: MyBucketDefaults }) {
  const [state, formAction, isPending] = useActionState(updateMyBucket, initialState);

  return (
    <form action={formAction} className="space-y-1">
      <div className="grid gap-6 sm:grid-cols-2">
        <FieldGroup>
          <Label htmlFor="startingBalanceHours">Your current PTO balance (hours)</Label>
          <Input
            id="startingBalanceHours"
            name="startingBalanceHours"
            type="number"
            inputMode="decimal"
            min={0}
            defaultValue={defaults.startingBalanceHours}
            required
          />
        </FieldGroup>

        <FieldGroup>
          <Label htmlFor="employmentStartDate">Your employment start date (optional)</Label>
          <Input
            id="employmentStartDate"
            name="employmentStartDate"
            type="date"
            defaultValue={defaults.employmentStartDate}
          />
        </FieldGroup>
      </div>

      {state.error && <p className="mb-4 text-sm text-red-600">{state.error}</p>}
      {state.success && <p className="mb-4 text-sm text-brand-700">Saved.</p>}

      <Button type="submit" disabled={isPending}>
        {isPending ? "Saving…" : "Save"}
      </Button>
    </form>
  );
}
