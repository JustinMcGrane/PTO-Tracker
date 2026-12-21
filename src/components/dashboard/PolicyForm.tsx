"use client";

import { useActionState } from "react";
import { createPolicy, type ActionState } from "@/app/dashboard/actions";
import { ACCRUAL_FREQUENCY_LABELS, PTO_BUCKET_TYPE_LABELS } from "@/lib/pto/types";
import { Button } from "@/components/ui/Button";
import { CheckboxField, FieldGroup, HelpText, Input, Label, Select } from "@/components/ui/Field";

const initialState: ActionState = { error: null };

export function PolicyForm() {
  const [state, formAction, isPending] = useActionState(createPolicy, initialState);

  return (
    <form action={formAction} className="space-y-1">
      <div className="grid gap-6 sm:grid-cols-2">
        <FieldGroup>
          <Label htmlFor="p-name">Name</Label>
          <Input id="p-name" name="name" placeholder="Sick Leave" required />
        </FieldGroup>

        <FieldGroup>
          <Label htmlFor="p-type">Category</Label>
          <Select id="p-type" name="type" defaultValue="SICK">
            {Object.entries(PTO_BUCKET_TYPE_LABELS)
              .filter(([value]) => value !== "VACATION")
              .map(([value, label]) => (
                <option key={value} value={value}>
                  {label}
                </option>
              ))}
          </Select>
        </FieldGroup>

        <FieldGroup>
          <Label htmlFor="p-annual">Annual allowance (hours)</Label>
          <Input id="p-annual" name="annualAccrualHours" type="number" inputMode="decimal" min={0} defaultValue={40} required />
        </FieldGroup>

        <FieldGroup>
          <Label htmlFor="p-frequency">Accrual frequency</Label>
          <Select id="p-frequency" name="accrualFrequency" defaultValue="ANNUALLY">
            {Object.entries(ACCRUAL_FREQUENCY_LABELS).map(([value, label]) => (
              <option key={value} value={value}>
                {label}
              </option>
            ))}
          </Select>
        </FieldGroup>

        <FieldGroup>
          <Label htmlFor="p-hours-worked">Hours worked per week</Label>
          <Input id="p-hours-worked" name="hoursWorkedPerWeek" type="number" inputMode="decimal" min={1} max={80} defaultValue={40} />
          <HelpText>Only used for &quot;per hour worked&quot; accrual.</HelpText>
        </FieldGroup>

        <FieldGroup>
          <Label htmlFor="p-hours-per-day">Hours in a workday</Label>
          <Input id="p-hours-per-day" name="hoursPerDay" type="number" inputMode="decimal" min={1} max={24} defaultValue={8} required />
        </FieldGroup>

        <FieldGroup>
          <Label htmlFor="p-max-balance">Maximum balance (hours, optional)</Label>
          <Input id="p-max-balance" name="maxBalanceHours" type="number" inputMode="decimal" min={0} placeholder="No cap" />
        </FieldGroup>
      </div>

      <FieldGroup>
        <CheckboxField id="p-exclude-holidays" name="excludeUsHolidays">
          Skip US federal holidays when suggesting hours
        </CheckboxField>
      </FieldGroup>

      {state.error && <p className="mb-4 text-sm text-red-600">{state.error}</p>}
      {state.success && <p className="mb-4 text-sm text-brand-700">Leave type added.</p>}

      <Button type="submit" disabled={isPending}>
        {isPending ? "Adding…" : "Add leave type"}
      </Button>
    </form>
  );
}
