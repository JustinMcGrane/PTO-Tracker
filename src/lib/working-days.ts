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

/** US federal holidays for a given year, as fixed or nth-weekday rules. */
export function usFederalHolidays(year: number): Date[] {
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

  return [
    new Date(Date.UTC(year, 0, 1)), // New Year's Day
    nthWeekdayOfMonth(0, 1, 3), // MLK Day: 3rd Monday of January
    nthWeekdayOfMonth(1, 1, 3), // Washington's Birthday: 3rd Monday of February
    lastWeekdayOfMonth(4, 1), // Memorial Day: last Monday of May
    new Date(Date.UTC(year, 5, 19)), // Juneteenth
    new Date(Date.UTC(year, 6, 4)), // Independence Day
    nthWeekdayOfMonth(8, 1, 1), // Labor Day: 1st Monday of September
    nthWeekdayOfMonth(9, 1, 2), // Columbus Day: 2nd Monday of October
    new Date(Date.UTC(year, 10, 11)), // Veterans Day
    nthWeekdayOfMonth(10, 4, 4), // Thanksgiving: 4th Thursday of November
    new Date(Date.UTC(year, 11, 25)), // Christmas Day
  ];
}

function holidaySetForRange(fromYear: number, toYear: number): Set<number> {
  const set = new Set<number>();
  for (let y = fromYear; y <= toYear; y += 1) {
    for (const h of usFederalHolidays(y)) set.add(h.getTime());
  }
  return set;
}

export interface WorkingDaysResult {
  totalDays: number;
  weekendDays: number;
  holidayDays: number;
  workingDays: number;
}

/** Counts working days in [start, end], inclusive of both endpoints. */
export function countWorkingDays(
  start: Date | string,
  end: Date | string,
  excludeUsHolidays = false
): WorkingDaysResult {
  const from = toUTCDate(start);
  const to = toUTCDate(end);
  if (to.getTime() < from.getTime()) {
    return { totalDays: 0, weekendDays: 0, holidayDays: 0, workingDays: 0 };
  }

  const totalDays = Math.round((to.getTime() - from.getTime()) / MS_PER_DAY) + 1;
  const holidays = excludeUsHolidays
    ? holidaySetForRange(from.getUTCFullYear(), to.getUTCFullYear())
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
export function countWorkingDaysInYear(year: number, excludeUsHolidays = false): WorkingDaysResult {
  return countWorkingDays(
    new Date(Date.UTC(year, 0, 1)),
    new Date(Date.UTC(year, 11, 31)),
    excludeUsHolidays
  );
}
