"use client";

import { useActionState } from "react";
import { createTimeOffRequest, type ActionState } from "@/app/dashboard/actions";
import { Button } from "@/components/ui/Button";
import { FieldGroup, Input, Label } from "@/components/ui/Field";

const initialState: ActionState = { error: null };

export function RequestForm() {
  const [state, formAction, isPending] = useActionState(createTimeOffRequest, initialState);

  return (
    <form action={formAction} className="space-y-1">
      <FieldGroup>
        <Label htmlFor="r-name">Request name</Label>
        <Input id="r-name" name="name" placeholder="Summer trip to Portugal" required />
      </FieldGroup>
      <div className="grid gap-4 sm:grid-cols-3">
        <FieldGroup>
          <Label htmlFor="r-start">Start date</Label>
          <Input id="r-start" name="startDate" type="date" required />
        </FieldGroup>
        <FieldGroup>
          <Label htmlFor="r-end">End date</Label>
          <Input id="r-end" name="endDate" type="date" required />
        </FieldGroup>
        <FieldGroup>
          <Label htmlFor="r-hours">PTO hours needed</Label>
          <Input id="r-hours" name="hoursRequired" type="number" inputMode="decimal" min={0.5} step={0.5} required />
        </FieldGroup>
      </div>

      {state.error && <p className="mb-4 text-sm text-red-600">{state.error}</p>}

      <Button type="submit" disabled={isPending}>
        {isPending ? "Submitting…" : "Submit request"}
      </Button>
    </form>
  );
}
