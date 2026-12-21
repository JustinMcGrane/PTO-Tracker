import Link from "next/link";
import { requireActiveSubscription } from "@/lib/auth";
import { getMembership, listApprovedRequestsInRange } from "@/lib/pto/queries";
import { daysInMonth } from "@/lib/pto/date-utils";
import { Card } from "@/components/ui/Card";

const WEEKDAY_LABELS = ["Sun", "Mon", "Tue", "Wed", "Thu", "Fri", "Sat"];
const MONTH_LABELS = [
  "January", "February", "March", "April", "May", "June",
  "July", "August", "September", "October", "November", "December",
];

function parseMonthParam(month: string | undefined): { year: number; monthIndex0: number } {
  if (month) {
    const match = /^(\d{4})-(\d{2})$/.exec(month);
    if (match) {
      return { year: Number(match[1]), monthIndex0: Number(match[2]) - 1 };
    }
  }
  const now = new Date();
  return { year: now.getUTCFullYear(), monthIndex0: now.getUTCMonth() };
}

function monthParam(year: number, monthIndex0: number): string {
  const normalizedMonth = ((monthIndex0 % 12) + 12) % 12;
  const normalizedYear = year + Math.floor(monthIndex0 / 12);
  return `${normalizedYear}-${String(normalizedMonth + 1).padStart(2, "0")}`;
}

function displayName(email: string): string {
  return email.split("@")[0];
}

export default async function CalendarPage({
  searchParams,
}: {
  searchParams: Promise<{ month?: string }>;
}) {
  const { month } = await searchParams;
  const user = await requireActiveSubscription();
  const membership = await getMembership(user.id);
  if (!membership) return null;

  const { year, monthIndex0 } = parseMonthParam(month);
  const totalDays = daysInMonth(year, monthIndex0);
  const monthStart = new Date(Date.UTC(year, monthIndex0, 1));
  const monthEnd = new Date(Date.UTC(year, monthIndex0, totalDays));

  const requests = await listApprovedRequestsInRange(membership.organizationId, monthStart, monthEnd);

  const namesByDay = new Map<number, Set<string>>();
  for (const request of requests) {
    const clampedStart = Math.max(request.startDate.getTime(), monthStart.getTime());
    const clampedEnd = Math.min(request.endDate.getTime(), monthEnd.getTime());
    for (let t = clampedStart; t <= clampedEnd; t += 86_400_000) {
      const day = new Date(t).getUTCDate();
      const set = namesByDay.get(day) ?? new Set<string>();
      set.add(displayName(request.member.user.email));
      namesByDay.set(day, set);
    }
  }

  const leadingBlanks = monthStart.getUTCDay();
  const cells: (number | null)[] = [
    ...Array.from({ length: leadingBlanks }, () => null),
    ...Array.from({ length: totalDays }, (_, i) => i + 1),
  ];

  return (
    <div className="space-y-6">
      <div className="flex flex-wrap items-center justify-between gap-3">
        <div>
          <h1 className="text-2xl">Calendar</h1>
          <p className="mt-1 text-ink-600">Who&apos;s approved as out, at a glance.</p>
        </div>
        <div className="flex items-center gap-3 text-sm font-medium">
          <Link
            href={`/dashboard/calendar?month=${monthParam(year, monthIndex0 - 1)}`}
            className="rounded-lg border border-ink-300 px-3 py-1.5 text-ink-700 hover:bg-ink-50"
          >
            ← Prev
          </Link>
          <span className="text-ink-900">
            {MONTH_LABELS[monthIndex0]} {year}
          </span>
          <Link
            href={`/dashboard/calendar?month=${monthParam(year, monthIndex0 + 1)}`}
            className="rounded-lg border border-ink-300 px-3 py-1.5 text-ink-700 hover:bg-ink-50"
          >
            Next →
          </Link>
        </div>
      </div>

      <Card>
        <div className="grid grid-cols-7 gap-px overflow-hidden rounded-lg bg-ink-200 text-xs font-medium text-ink-500">
          {WEEKDAY_LABELS.map((label) => (
            <div key={label} className="bg-ink-50 px-2 py-1.5 text-center">
              {label}
            </div>
          ))}
          {cells.map((day, i) => {
            const names = day ? Array.from(namesByDay.get(day) ?? []) : [];
            return (
              <div key={i} className="min-h-24 bg-white p-1.5 sm:min-h-28">
                {day && (
                  <>
                    <p className="text-xs text-ink-500">{day}</p>
                    <div className="mt-1 space-y-1">
                      {names.slice(0, 3).map((name) => (
                        <p
                          key={name}
                          className="truncate rounded bg-brand-50 px-1.5 py-0.5 text-xs font-medium text-brand-700"
                          title={name}
                        >
                          {name}
                        </p>
                      ))}
                      {names.length > 3 && (
                        <p className="text-xs text-ink-500">+{names.length - 3} more</p>
                      )}
                    </div>
                  </>
                )}
              </div>
            );
          })}
        </div>
      </Card>
    </div>
  );
}
