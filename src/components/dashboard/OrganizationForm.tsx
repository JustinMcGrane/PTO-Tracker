"use client";

import { useActionState, useEffect } from "react";
import { useRouter } from "next/navigation";
import { createOrganization, updatePolicy, type ActionState } from "@/app/dashboard/actions";
import { ACCRUAL_FREQUENCY_LABELS } from "@/lib/pto/types";
import type { AccrualFrequency } from "@/lib/pto/types";
import { Button } from "@/components/ui/Button";
import { CheckboxField, FieldGroup, HelpText, Input, Label, Select } from "@/components/ui/Field";

const initialState: ActionState = { error: null };

export interface OrgFormDefaults {
  organizationName?: string;
  hoursPerDay: number;
  annualAccrualHours: number;
  accrualFrequency: AccrualFrequency;
  hoursWorkedPerWeek: number;
  maxBalanceHours: string;
  excludeUsHolidays?: boolean;
}

const EMPTY_DEFAULTS: OrgFormDefaults = {
  organizationName: "",
  hoursPerDay: 8,
  annualAccrualHours: 120,
  accrualFrequency: "BIWEEKLY",
  hoursWorkedPerWeek: 40,
  maxBalanceHours: "",
  excludeUsHolidays: false,
};

/** Used both for first-time org creation (onboarding, includes the
 * organization name field) and for an admin editing the policy rules
 * afterward (name is fixed once created, so the field is omitted). */
export function OrganizationForm({
  defaults = EMPTY_DEFAULTS,
  mode = "create",
  submitLabel = "Save and continue",
  redirectOnSuccess,
}: {
  defaults?: OrgFormDefaults;
  mode?: "create" | "edit";
  submitLabel?: string;
  redirectOnSuccess?: string;
}) {
  const action = mode === "create" ? createOrganization : updatePolicy;
  const [state, formAction, isPending] = useActionState(action, initialState);
  const router = useRouter();

  useEffect(() => {
    if (state.success && redirectOnSuccess) {
      router.push(redirectOnSuccess);
    }
  }, [state.success, redirectOnSuccess, router]);

  return (
    <form action={formAction} className="space-y-1">
      {mode === "create" && (
        <FieldGroup>
          <Label htmlFor="organizationName">Company name</Label>
          <Input
            id="organizationName"
            name="organizationName"
            defaultValue={defaults.organizationName}
            required
          />
        </FieldGroup>
      )}

      <div className="grid gap-6 sm:grid-cols-2">
        <FieldGroup>
          <Label htmlFor="annualAccrualHours">Annual PTO allowance (hours)</Label>
          <Input
            id="annualAccrualHours"
            name="annualAccrualHours"
            type="number"
            inputMode="decimal"
            min={0}
            defaultValue={defaults.annualAccrualHours}
            required
          />
        </FieldGroup>

        <FieldGroup>
          <Label htmlFor="accrualFrequency">Accrual frequency</Label>
          <Select id="accrualFrequency" name="accrualFrequency" defaultValue={defaults.accrualFrequency}>
            {Object.entries(ACCRUAL_FREQUENCY_LABELS).map(([value, label]) => (
              <option key={value} value={value}>
                {label}
              </option>
            ))}
          </Select>
        </FieldGroup>

        <FieldGroup>
          <Label htmlFor="hoursWorkedPerWeek">Hours worked per week</Label>
          <Input
            id="hoursWorkedPerWeek"
            name="hoursWorkedPerWeek"
            type="number"
            inputMode="decimal"
            min={1}
            max={80}
            defaultValue={defaults.hoursWorkedPerWeek}
          />
          <HelpText>Only used for &quot;per hour worked&quot; accrual.</HelpText>
        </FieldGroup>

        <FieldGroup>
          <Label htmlFor="hoursPerDay">Hours in a workday</Label>
          <Input
            id="hoursPerDay"
            name="hoursPerDay"
            type="number"
            inputMode="decimal"
            min={1}
            max={24}
            defaultValue={defaults.hoursPerDay}
            required
          />
        </FieldGroup>

        <FieldGroup>
          <Label htmlFor="maxBalanceHours">Maximum PTO balance (hours, optional)</Label>
          <Input
            id="maxBalanceHours"
            name="maxBalanceHours"
            type="number"
            inputMode="decimal"
            min={0}
            placeholder="No cap"
            defaultValue={defaults.maxBalanceHours}
          />
        </FieldGroup>
      </div>

      <FieldGroup>
        <CheckboxField
          id="excludeUsHolidays"
          name="excludeUsHolidays"
          defaultChecked={defaults.excludeUsHolidays}
        >
          Skip US federal holidays when suggesting hours
        </CheckboxField>
        <HelpText>
          When checked, the request form won&apos;t count US federal holidays as time off when
          suggesting hours for a date range.
        </HelpText>
      </FieldGroup>

      {state.error && <p className="mb-4 text-sm text-red-600">{state.error}</p>}
      {state.success && !redirectOnSuccess && <p className="mb-4 text-sm text-brand-700">Saved.</p>}

      <Button type="submit" disabled={isPending}>
        {isPending ? "Saving…" : submitLabel}
      </Button>
    </form>
  );
}
