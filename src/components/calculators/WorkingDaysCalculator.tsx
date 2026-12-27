"use client";

import { useEffect, useMemo, useState } from "react";
import { countWorkingDays } from "@/lib/working-days";
import { CalculatorNext } from "@/components/marketing/NextStep";
import { track } from "@/lib/analytics";
import { Card } from "@/components/ui/Card";
import { FieldGroup, HelpText, Input, Label } from "@/components/ui/Field";
import { clsx } from "@/lib/clsx";

type Mode = "range" | "year";

function todayISO(): string {
  return new Date().toISOString().slice(0, 10);
}

function endOfYearISO(year: number): string {
  return `${year}-12-31`;
}

export function WorkingDaysCalculator() {
  const [mode, setMode] = useState<Mode>("year");
  const [year, setYear] = useState(String(new Date().getUTCFullYear()));
  const [startDate, setStartDate] = useState(todayISO());
  const [endDate, setEndDate] = useState(endOfYearISO(new Date().getUTCFullYear()));
  const [excludeHolidays, setExcludeHolidays] = useState(true);
  const [hasInteracted, setHasInteracted] = useState(false);

  useEffect(() => {
    track({ name: "calculator_viewed", calculator: "working-days" });
  }, []);

  const range = useMemo(() => {
    if (mode === "year") {
      const y = Number(year) || new Date().getUTCFullYear();
      return { start: `${y}-01-01`, end: `${y}-12-31` };
    }
    return { start: startDate, end: endDate };
  }, [mode, year, startDate, endDate]);

  const result = countWorkingDays(range.start, range.end, excludeHolidays, true);

  function markCompleted() {
    if (!hasInteracted) {
      setHasInteracted(true);
      track({ name: "calculator_completed", calculator: "working-days" });
    }
  }

  return (
    <Card>
      <div className="mb-6 inline-flex rounded-full border border-ink-200 p-1 text-sm">
        <ModeButton active={mode === "year"} onClick={() => setMode("year")}>
          A full year
        </ModeButton>
        <ModeButton active={mode === "range"} onClick={() => setMode("range")}>
          Between two dates
        </ModeButton>
      </div>

      {mode === "year" ? (
        <FieldGroup>
          <Label htmlFor="year">Year</Label>
          <Input
            id="year"
            type="number"
            inputMode="numeric"
            min={1900}
            max={2100}
            value={year}
            onChange={(e) => {
              setYear(e.target.value);
              markCompleted();
            }}
            className="max-w-xs"
          />
        </FieldGroup>
      ) : (
        <div className="grid gap-4 sm:grid-cols-2">
          <FieldGroup>
            <Label htmlFor="start">Start date</Label>
            <Input
              id="start"
              type="date"
              value={startDate}
              onChange={(e) => {
                setStartDate(e.target.value);
                markCompleted();
              }}
            />
          </FieldGroup>
          <FieldGroup>
            <Label htmlFor="end">End date</Label>
            <Input
              id="end"
              type="date"
              value={endDate}
              onChange={(e) => {
                setEndDate(e.target.value);
                markCompleted();
              }}
            />
          </FieldGroup>
        </div>
      )}

      <label className="flex items-center gap-2 text-sm text-ink-700">
        <input
          type="checkbox"
          checked={excludeHolidays}
          onChange={(e) => {
            setExcludeHolidays(e.target.checked);
            markCompleted();
          }}
          className="h-4 w-4 rounded border-ink-300"
        />
        Exclude US federal holidays
      </label>
      <HelpText>
        Weekends are always excluded. Holidays use the 11 US federal holidays on their observed
        days off: a Saturday holiday counts on Friday, a Sunday holiday on Monday.
      </HelpText>

      <div className="mt-4 rounded-xl bg-brand-50 p-6 text-center">
        <p className="text-sm font-medium text-brand-800">Working days</p>
        <p className="mt-1 text-4xl font-semibold text-brand-900">{result.workingDays}</p>
        <p className="mt-1 text-brand-700">
          out of {result.totalDays} total days ({result.weekendDays} weekend
          {excludeHolidays ? `, ${result.holidayDays} holiday` : ""}
          {result.weekendDays === 1 ? "" : "s"})
        </p>
      </div>
      <CalculatorNext source="working-days" summary={`${result.workingDays} working days from ${range.start} to ${range.end} · Federal holidays ${excludeHolidays ? "excluded" : "included"}`} />
    </Card>
  );
}

function ModeButton({
  active,
  onClick,
  children,
}: {
  active: boolean;
  onClick: () => void;
  children: React.ReactNode;
}) {
  return (
    <button
      type="button"
      onClick={onClick}
      className={clsx(
        "rounded-full px-4 py-1.5 font-medium transition-colors",
        active ? "bg-brand-600 text-white" : "text-ink-600 hover:text-ink-900"
      )}
    >
      {children}
    </button>
  );
}
