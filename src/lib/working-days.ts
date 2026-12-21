/**
 * Pure calendar-math utilities for counting working (Mon-Fri) days,
 * independent of the PTO calculation engine. Dates are treated as
 * date-only values and compared in UTC, same convention as src/lib/pto.
 */

const MS_PER_DAY = 86_400_000;

function toUTCDate(input: Date | string): Date {
  const d = typeof input === "string" ? new Date(input) : input;
  return new Date(Date.UTC(d.getUTCFullYear(), d.getUTCMonth(), d.getUTCDate()));
}

function isWeekday(date: Date): boolean {
  const day = date.getUTCDay();
  return day !== 0 && day !== 6;
}

export interface FederalHoliday {
  name: string;
  /** The holiday's calendar date. */
  date: Date;
  /**
   * The day off for federal employees (5 U.S.C. 6103(b), as applied by OPM):
   * a Saturday holiday is observed the Friday before, a Sunday holiday the
   * Monday after. New Year's Day on a Saturday is observed on Dec 31 of the
   * previous year.
   */
  observed: Date;
}

/** Saturday → previous Friday, Sunday → following Monday, otherwise unchanged. */
export function observedDate(date: Date): Date {
  const day = date.getUTCDay();
  if (day === 6) return new Date(date.getTime() - MS_PER_DAY);
  if (day === 0) return new Date(date.getTime() + MS_PER_DAY);
  return date;
}

/** The 11 US federal holidays for a year (5 U.S.C. 6103), with names and observed dates. */
export function usFederalHolidayList(year: number): FederalHoliday[] {
  const nthWeekdayOfMonth = (month: number, weekday: number, n: number): Date => {
    const first = new Date(Date.UTC(year, month, 1));
    const offset = (weekday - first.getUTCDay() + 7) % 7;
    return new Date(Date.UTC(year, month, 1 + offset + (n - 1) * 7));
  };
  const lastWeekdayOfMonth = (month: number, weekday: number): Date => {
    const last = new Date(Date.UTC(year, month + 1, 0));
    const offset = (last.getUTCDay() - weekday + 7) % 7;
    return new Date(Date.UTC(year, month, last.getUTCDate() - offset));
  };

  const holidays: Array<[string, Date]> = [
    ["New Year's Day", new Date(Date.UTC(year, 0, 1))],
    ["Birthday of Martin Luther King, Jr.", nthWeekdayOfMonth(0, 1, 3)], // 3rd Monday of January
    ["Washington's Birthday", nthWeekdayOfMonth(1, 1, 3)], // 3rd Monday of February
    ["Memorial Day", lastWeekdayOfMonth(4, 1)], // last Monday of May
    ["Juneteenth National Independence Day", new Date(Date.UTC(year, 5, 19))],
    ["Independence Day", new Date(Date.UTC(year, 6, 4))],
    ["Labor Day", nthWeekdayOfMonth(8, 1, 1)], // 1st Monday of September
    ["Columbus Day", nthWeekdayOfMonth(9, 1, 2)], // 2nd Monday of October
    ["Veterans Day", new Date(Date.UTC(year, 10, 11))],
    ["Thanksgiving Day", nthWeekdayOfMonth(10, 4, 4)], // 4th Thursday of November
    ["Christmas Day", new Date(Date.UTC(year, 11, 25))],
  ];
  return holidays.map(([name, date]) => ({ name, date, observed: observedDate(date) }));
}

/** US federal holidays for a given year, on their calendar (not observed) dates. */
export function usFederalHolidays(year: number): Date[] {
  return usFederalHolidayList(year).map((h) => h.date);
}

/** Observed days off for the holidays of a given year (may include Dec 31 of the year before). */
export function usFederalHolidaysObserved(year: number): Date[] {
  return usFederalHolidayList(year).map((h) => h.observed);
}

function holidaySetForRange(fromYear: number, toYear: number, observed: boolean): Set<number> {
  const set = new Set<number>();
  if (!observed) {
    // Original rule (used by the dashboard request form): calendar dates only.
    for (let y = fromYear; y <= toYear; y += 1) {
      for (const h of usFederalHolidays(y)) set.add(h.getTime());
    }
    return set;
  }
  // toYear + 1: a Saturday New Year's Day is observed on Dec 31 of toYear.
  for (let y = fromYear; y <= toYear + 1; y += 1) {
    for (const h of usFederalHolidaysObserved(y)) set.add(h.getTime());
  }
  return set;
}

export interface WorkingDaysResult {
  totalDays: number;
  weekendDays: number;
  holidayDays: number;
  workingDays: number;
}

/**
 * Counts working days in [start, end], inclusive of both endpoints. When
 * `excludeUsHolidays` is on, US federal holidays are removed: on their calendar
 * date by default (what the dashboard request form has always used), or, when
 * `observedHolidays` is on (public calculator pages), on their
 * observed weekday (Saturday holidays on Friday, Sunday holidays on Monday).
 */
export function countWorkingDays(
  start: Date | string,
  end: Date | string,
  excludeUsHolidays = false,
  observedHolidays = false
): WorkingDaysResult {
  const from = toUTCDate(start);
  const to = toUTCDate(end);
  if (to.getTime() < from.getTime()) {
    return { totalDays: 0, weekendDays: 0, holidayDays: 0, workingDays: 0 };
  }

  const totalDays = Math.round((to.getTime() - from.getTime()) / MS_PER_DAY) + 1;
  const holidays = excludeUsHolidays
    ? holidaySetForRange(from.getUTCFullYear(), to.getUTCFullYear(), observedHolidays)
    : new Set<number>();

  let weekendDays = 0;
  let holidayDays = 0;
  let workingDays = 0;

  for (let t = from.getTime(); t <= to.getTime(); t += MS_PER_DAY) {
    const current = new Date(t);
    if (!isWeekday(current)) {
      weekendDays += 1;
    } else if (holidays.has(t)) {
      holidayDays += 1;
    } else {
      workingDays += 1;
    }
  }

  return { totalDays, weekendDays, holidayDays, workingDays };
}

/** Counts working days in a full calendar year. */
export function countWorkingDaysInYear(year: number, excludeUsHolidays = false, observedHolidays = false): WorkingDaysResult {
  return countWorkingDays(
    new Date(Date.UTC(year, 0, 1)),
    new Date(Date.UTC(year, 11, 31)),
    excludeUsHolidays,
    observedHolidays
  );
}
