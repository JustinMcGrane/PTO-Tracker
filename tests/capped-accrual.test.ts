import { expect, it } from "vitest";
import {
  projectBalanceWithVacations as project,
  projectBalanceSeries,
  balanceAfterLeave,
  calculateVacationPlan,
} from "@/lib/pto/calculations";

const at = (day: string) => new Date(day + "T00:00:00Z");
const policy = {
  startingBalanceMinutes: 1440,
  asOfDate: at("2026-01-01"),
  annualAccrualMinutes: 7200,
  frequency: "MONTHLY" as const,
  maxBalanceMinutes: 1440,
};
const leave = (day: string, hours = 8) => ({
  startDate: at(day),
  hoursRequiredMinutes: hours * 60,
});

it("refills a capped balance on the original monthly schedule", () => {
  const trip = leave("2026-01-15");
  expect(project(policy, at("2026-01-31"), [trip])).toBe(960);
  expect(project(policy, at("2026-02-01"), [trip])).toBe(1440);
  expect(projectBalanceSeries(policy, policy.asOfDate, at("2026-02-01"), 15, [trip])
    .map(point => point.balanceMinutes)).toEqual([1440, 960, 960, 1440]);
});

it("caps before same-day deductions and never banks discarded accrual", () => {
  const trips = [leave("2026-03-01"), leave("2026-02-01", 12), leave("2026-02-01", 4)];
  expect(project(policy, at("2026-02-01"), trips)).toBe(480);
  expect(project(policy, at("2026-03-01"), trips)).toBe(600);
  expect(trips[0].startDate).toEqual(at("2026-03-01"));
  expect(calculateVacationPlan(policy, leave("2026-03-02", 12), trips).balanceAfterMinutes).toBe(-120);
});

it("preserves month-end dates, even after leave in February", () => {
  const config = { ...policy, asOfDate: at("2026-01-31") };
  const trips = [leave("2026-02-15"), leave("2026-03-01")];
  expect(project(config, at("2026-03-30"), trips)).toBe(960);
  expect(project(config, at("2026-03-31"), trips)).toBe(1440);
});

it("keeps uncapped accrual rounding and shortfalls unchanged", () => {
  const config = { ...policy, annualAccrualMinutes: 7217, maxBalanceMinutes: null };
  const trips = [leave("2026-01-02", 32), leave("2026-02-02")];
  expect(project(config, at("2026-01-03"), trips)).toBe(-480);
  expect(project(config, at("2026-03-01"), trips)).toBe(243);
});

it.each(["WEEKLY", "BIWEEKLY", "SEMIMONTHLY", "PER_HOUR_WORKED", "ANNUALLY"] as const)(
  "matches the single deduction calculation for %s", frequency => {
    const config = { ...policy, frequency };
    const trip = leave("2026-01-06");
    const end = at("2027-01-01");
    expect(project(config, end, [trip])).toBe(balanceAfterLeave(config, trip.startDate, 480, end));
  }
);
