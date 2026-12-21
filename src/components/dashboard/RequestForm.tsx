"use client";

import { useActionState, useMemo, useState } from "react";
import { createTimeOffRequest, type ActionState } from "@/app/dashboard/actions";
import { minutesToHours } from "@/lib/pto/calculations";
import { countWorkingDays } from "@/lib/working-days";
import { Button } from "@/components/ui/Button";
import { FieldGroup, HelpText, Input, Label, Select } from "@/components/ui/Field";

const initialState: ActionState = { error: null };

export interface RequestFormPolicy {
  id: string;
  name: string;
  hoursPerDayMinutes: number;
  excludeUsHolidays: boolean;
}

export function RequestForm({ policies }: { policies: RequestFormPolicy[] }) {
  const [state, formAction, isPending] = useActionState(createTimeOffRequest, initialState);
  const [policyId, setPolicyId] = useState(policies[0]?.id ?? "");
  const [startDate, setStartDate] = useState("");
  const [endDate, setEndDate] = useState("");
  const [hoursRequired, setHoursRequired] = useState("");
  const [hoursTouched, setHoursTouched] = useState(false);

  const selectedPolicy = policies.find((p) => p.id === policyId) ?? policies[0];

  const suggestedHours = useMemo(() => {
    if (!selectedPolicy || !startDate || !endDate) return null;
    const { workingDays } = countWorkingDays(startDate, endDate, selectedPolicy.excludeUsHolidays);
    if (workingDays <= 0) return null;
    return Math.round(workingDays * minutesToHours(selectedPolicy.hoursPerDayMinutes) * 100) / 100;
  }, [selectedPolicy, startDate, endDate]);

  const displayedHours = hoursTouched ? hoursRequired : (suggestedHours?.toString() ?? hoursRequired);

  return (
    <form action={formAction} className="space-y-1">
      {policies.length > 1 ? (
        <FieldGroup>
          <Label htmlFor="r-policy">Leave type</Label>
          <Select
            id="r-policy"
            name="policyId"
            value={policyId}
            onChange={(e) => setPolicyId(e.target.value)}
            required
          >
            {policies.map((policy) => (
              <option key={policy.id} value={policy.id}>
                {policy.name}
              </option>
            ))}
          </Select>
        </FieldGroup>
      ) : (
        <input type="hidden" name="policyId" value={policies[0]?.id} />
      )}
      <FieldGroup>
        <Label htmlFor="r-name">Request name</Label>
        <Input id="r-name" name="name" placeholder="Summer trip to Portugal" required />
      </FieldGroup>
      <div className="grid gap-4 sm:grid-cols-3">
        <FieldGroup>
          <Label htmlFor="r-start">Start date</Label>
          <Input
            id="r-start"
            name="startDate"
            type="date"
            value={startDate}
            onChange={(e) => setStartDate(e.target.value)}
            required
          />
        </FieldGroup>
        <FieldGroup>
          <Label htmlFor="r-end">End date</Label>
          <Input
            id="r-end"
            name="endDate"
            type="date"
            value={endDate}
            onChange={(e) => setEndDate(e.target.value)}
            required
          />
        </FieldGroup>
        <FieldGroup>
          <Label htmlFor="r-hours">PTO hours needed</Label>
          <Input
            id="r-hours"
            name="hoursRequired"
            type="number"
            inputMode="decimal"
            min={0.5}
            step={0.5}
            value={displayedHours}
            onChange={(e) => {
              setHoursTouched(true);
              setHoursRequired(e.target.value);
            }}
            required
          />
          {suggestedHours !== null && !hoursTouched && (
            <HelpText>
              Suggested based on working days{selectedPolicy?.excludeUsHolidays ? " (excluding US holidays)" : ""}.
            </HelpText>
          )}
        </FieldGroup>
      </div>

      {state.error && <p className="mb-4 text-sm text-red-600">{state.error}</p>}

      <Button type="submit" disabled={isPending}>
        {isPending ? "Submitting…" : "Submit request"}
      </Button>
    </form>
  );
}
