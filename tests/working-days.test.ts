import { describe, expect, it } from "vitest";
import {
  countWorkingDays,
  countWorkingDaysInYear,
  observedDate,
  usFederalHolidayList,
  usFederalHolidays,
  usFederalHolidaysObserved,
} from "@/lib/working-days";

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

const iso = (d: Date) => d.toISOString().slice(0, 10);

describe("observed federal holidays (OPM rule)", () => {
  it("moves Saturday holidays to Friday and Sunday holidays to Monday", () => {
    expect(iso(observedDate(new Date(Date.UTC(2026, 6, 4))))).toBe("2026-07-03"); // Sat → Fri
    expect(iso(observedDate(new Date(Date.UTC(2027, 6, 4))))).toBe("2027-07-05"); // Sun → Mon
    expect(iso(observedDate(new Date(Date.UTC(2027, 0, 1))))).toBe("2027-01-01"); // Fri stays
  });

  it("lists 2027's observed days off, including Jun 18, Jul 5 and Dec 24", () => {
    expect(usFederalHolidaysObserved(2027).map(iso)).toEqual([
      "2027-01-01",
      "2027-01-18",
      "2027-02-15",
      "2027-05-31",
      "2027-06-18",
      "2027-07-05",
      "2027-09-06",
      "2027-10-11",
      "2027-11-11",
      "2027-11-25",
      "2027-12-24",
    ]);
    // Calendar dates are unchanged.
    expect(usFederalHolidays(2027).map(iso)).toContain("2027-06-19");
    expect(usFederalHolidayList(2027)[10].name).toBe("Christmas Day");
  });

  it("observes a Saturday New Year's Day on Dec 31 of the previous year", () => {
    expect(iso(usFederalHolidaysObserved(2028)[0])).toBe("2027-12-31");
    // Dec 31, 2027 is a holiday when counting 2027, and Jan 1-2, 2028 is just a weekend.
    expect(countWorkingDays("2027-12-31", "2027-12-31", true, true).holidayDays).toBe(1);
    expect(countWorkingDays("2028-01-01", "2028-01-02", true, true)).toEqual({ totalDays: 2, weekendDays: 2, holidayDays: 0, workingDays: 0 });
  });

  it("counts a Saturday July 4 on Friday July 3 in 2026", () => {
    expect(countWorkingDays("2026-07-03", "2026-07-03", true, true)).toEqual({ totalDays: 1, weekendDays: 0, holidayDays: 1, workingDays: 0 });
  });
});

describe("working days per year with US federal holidays", () => {
  it.each([
    [2025, 261, 250],
    [2026, 261, 250],
    [2027, 261, 249],
    [2028, 260, 250],
    [2029, 261, 250],
    [2030, 261, 250],
  ])("%i has %i weekdays and %i working days", (year, weekdays, working) => {
    expect(countWorkingDaysInYear(year, false).workingDays).toBe(weekdays);
    expect(countWorkingDaysInYear(year, true, true).workingDays).toBe(working);
  });

  it("2027 loses 12 weekdays to holidays: the 11 of 2027 plus New Year 2028 observed on Dec 31", () => {
    expect(countWorkingDaysInYear(2027, true, true).holidayDays).toBe(12);
    expect(countWorkingDaysInYear(2028, true, true).holidayDays).toBe(10);
  });
});

describe("default holiday rule (dashboard request form) is unchanged", () => {
  it("still counts holidays on their calendar date unless observed holidays are asked for", () => {
    // Sat Jul 4, 2026: the default rule leaves Fri Jul 3 as a working day, as before.
    expect(countWorkingDays("2026-07-03", "2026-07-03", true)).toEqual({ totalDays: 1, weekendDays: 0, holidayDays: 0, workingDays: 1 });
    // Default yearly count matches the original behaviour (2026: 251, 2027: 253).
    expect(countWorkingDaysInYear(2026, true).workingDays).toBe(251);
    expect(countWorkingDaysInYear(2027, true).workingDays).toBe(253);
  });
});
