import { describe, expect, it } from "vitest";
import { countWorkingDays, countWorkingDaysInYear, usFederalHolidays } from "@/lib/working-days";

describe("countWorkingDays", () => {
  it("counts a full Mon-Sun week as 5 working days, 2 weekend days", () => {
    const result = countWorkingDays("2026-01-05", "2026-01-11");
    expect(result.totalDays).toBe(7);
    expect(result.weekendDays).toBe(2);
    expect(result.workingDays).toBe(5);
    expect(result.holidayDays).toBe(0);
  });

  it("returns zero counts when the end date is before the start date", () => {
    const result = countWorkingDays("2026-02-01", "2026-01-01");
    expect(result).toEqual({ totalDays: 0, weekendDays: 0, holidayDays: 0, workingDays: 0 });
  });

  it("treats a single weekday as both total and working when holidays are excluded", () => {
    const result = countWorkingDays("2026-01-06", "2026-01-06");
    expect(result).toEqual({ totalDays: 1, weekendDays: 0, holidayDays: 0, workingDays: 1 });
  });

  it("counts a US federal holiday separately from an ordinary working day when enabled", () => {
    // Jan 19, 2026 is MLK Day (3rd Monday of January) and a weekday.
    const withoutHolidays = countWorkingDays("2026-01-19", "2026-01-19", false);
    expect(withoutHolidays).toEqual({ totalDays: 1, weekendDays: 0, holidayDays: 0, workingDays: 1 });

    const withHolidays = countWorkingDays("2026-01-19", "2026-01-19", true);
    expect(withHolidays).toEqual({ totalDays: 1, weekendDays: 0, holidayDays: 1, workingDays: 0 });
  });
});

describe("countWorkingDaysInYear", () => {
  it("accounts for every day of a non-leap year exactly once", () => {
    const result = countWorkingDaysInYear(2026);
    expect(result.totalDays).toBe(365);
    expect(result.weekendDays + result.workingDays + result.holidayDays).toBe(365);
  });

  it("accounts for every day of a leap year exactly once", () => {
    const result = countWorkingDaysInYear(2028);
    expect(result.totalDays).toBe(366);
    expect(result.weekendDays + result.workingDays + result.holidayDays).toBe(366);
  });

  it("reduces working days when US holidays are excluded", () => {
    const withoutHolidays = countWorkingDaysInYear(2026, false);
    const withHolidays = countWorkingDaysInYear(2026, true);
    expect(withHolidays.workingDays).toBeLessThan(withoutHolidays.workingDays);
    expect(withHolidays.holidayDays).toBeGreaterThan(0);
  });
});

describe("usFederalHolidays", () => {
  it("returns 11 holidays for a given year", () => {
    expect(usFederalHolidays(2026)).toHaveLength(11);
  });

  it("places MLK Day on the 3rd Monday of January", () => {
    const mlk = usFederalHolidays(2026)[1];
    expect(mlk.toISOString().slice(0, 10)).toBe("2026-01-19");
  });

  it("places Thanksgiving on the 4th Thursday of November", () => {
    const thanksgiving = usFederalHolidays(2026)[9];
    expect(thanksgiving.getUTCDay()).toBe(4);
    expect(thanksgiving.getUTCMonth()).toBe(10);
  });
});
