import type { Metadata } from "next";
import Link from "next/link";
import { ArticleLayout } from "@/components/marketing/ArticleLayout";
import { FaqJsonLd } from "@/components/seo/FaqJsonLd";
import { countWorkingDaysInYear, usFederalHolidayList } from "@/lib/working-days";

const YEAR = 2027;

const title = "Public Holidays 2027 (US): Federal Holiday & Observed Dates";
const description =
  "All 11 US federal holidays in 2027 with dates, weekdays and observed days off (Jun 18, Jul 5, Dec 24), plus how many working days 2027 has.";

export const metadata: Metadata = {
  title: { absolute: title },
  description,
  alternates: { canonical: "/public-holidays-2027" },
  openGraph: { title, description, url: "/public-holidays-2027" },
};

const FAQS = [
  {
    question: "How many federal holidays are there in 2027?",
    answer:
      "There are 11 US federal holidays in 2027. Because New Year's Day 2028 falls on a Saturday, federal employees also get Friday, December 31, 2027 off, so 12 weekdays in calendar year 2027 are federal holiday days off.",
  },
  {
    question: "When is Juneteenth observed in 2027?",
    answer:
      "Juneteenth is Saturday, June 19, 2027, so the federal day off is Friday, June 18, 2027.",
  },
  {
    question: "Why are some holidays observed on a different day?",
    answer:
      "Under the federal rule for full-time employees, a holiday that falls on a Saturday is observed on the Friday before, and one that falls on a Sunday is observed on the Monday after. In 2027 that moves Juneteenth to June 18, Independence Day to July 5 and Christmas to December 24.",
  },
  {
    question: "Do private employers have to give these days off?",
    answer:
      "No. Federal holidays apply to federal employees, and federal law does not require private employers to give paid holidays. Many do as a benefit, and some states have their own holidays, so check your company's holiday calendar.",
  },
];

const linkClass = "font-medium text-brand-700 hover:text-brand-800";

function fmt(date: Date, opts: Intl.DateTimeFormatOptions): string {
  return date.toLocaleDateString("en-US", { timeZone: "UTC", ...opts });
}

export default function PublicHolidays2027Page() {
  const holidays = usFederalHolidayList(YEAR);
  const nextNewYear = usFederalHolidayList(YEAR + 1)[0];
  const moved = holidays.filter((h) => h.observed.getTime() !== h.date.getTime());
  const longWeekends = holidays.filter((h) => {
    const day = h.observed.getUTCDay();
    return day === 1 || day === 5;
  });
  const year = countWorkingDaysInYear(YEAR, true, true);
  const weekdays = countWorkingDaysInYear(YEAR, false).workingDays;

  return (
    <ArticleLayout>
      <FaqJsonLd faqs={FAQS} />
      <h1 className="text-3xl sm:text-4xl">US Public Holidays 2027</h1>
      <p className="mt-3 text-lg text-ink-600">
        The 11 US federal holidays for {YEAR}, with the date each one falls on and the day federal
        employees on a standard Monday–Friday schedule generally observe. {moved.length} of them land on a weekend in {YEAR}, so the day
        off moves to the nearest Friday or Monday.
      </p>

      <section className="mt-10">
        <h2 className="text-xl">US federal holiday dates for {YEAR}</h2>
          <p className="mt-3 text-ink-600">Check the <a className="font-medium text-brand-700 underline underline-offset-2" href="https://www.opm.gov/policy-data-oversight/pay-leave/federal-holidays/">U.S. Office of Personnel Management holiday calendar</a> for federal observance dates. Private employers set their own holiday schedules.</p>
        <div className="mt-4 overflow-x-auto rounded-lg border border-ink-200">
          <table className="w-full text-sm">
            <thead className="bg-ink-50 text-left text-ink-700">
              <tr>
                <th className="px-4 py-2 font-medium">Holiday</th>
                <th className="px-4 py-2 font-medium">Date</th>
                <th className="px-4 py-2 font-medium">Observed day off</th>
              </tr>
            </thead>
            <tbody>
              {holidays.map((h, i) => {
                const isMoved = h.observed.getTime() !== h.date.getTime();
                return (
                  <tr key={h.name} className={i > 0 ? "border-t border-ink-200" : ""}>
                    <td className="px-4 py-2 text-ink-900">{h.name}</td>
                    <td className="px-4 py-2 text-ink-900">
                      {fmt(h.date, { weekday: "short", month: "short", day: "numeric" })}
                    </td>
                    <td className={isMoved ? "px-4 py-2 font-medium text-brand-800" : "px-4 py-2 text-ink-600"}>
                      {isMoved ? fmt(h.observed, { weekday: "short", month: "short", day: "numeric" }) : "Same day"}
                    </td>
                  </tr>
                );
              })}
            </tbody>
          </table>
        </div>
        <p className="mt-3 text-sm text-ink-500">
          {nextNewYear.name} {YEAR + 1} falls on{" "}
          {fmt(nextNewYear.date, { weekday: "long", month: "long", day: "numeric", year: "numeric" })}, so it is
          observed on{" "}
          {fmt(nextNewYear.observed, { weekday: "long", month: "long", day: "numeric", year: "numeric" })}.
        </p>
      </section>

      <section className="mt-10">
        <h2 className="text-xl">Working days in {YEAR}</h2>
        <p className="mt-3 text-ink-600">
          {YEAR} has {weekdays} weekdays. Taking out the {year.holidayDays} federal holiday days off
          that fall in the year leaves <strong>{year.workingDays} working days</strong>. To count
          working days for a different year or a specific date range, use the{" "}
          <Link href="/working-days-calculator" className={linkClass}>
            working days calculator
          </Link>
          .
        </p>
      </section>

      <section className="mt-10">
        <h2 className="text-xl">Three-day weekends in {YEAR}</h2>
        <p className="mt-3 text-ink-600">
          These observed holidays fall on a Monday or Friday, so they join a weekend without using
          any PTO:
        </p>
        <ul className="mt-3 list-disc space-y-1 pl-5 text-ink-600">
          {longWeekends.map((h) => (
            <li key={h.name}>
              {h.name}: {fmt(h.observed, { weekday: "long", month: "long", day: "numeric" })}
            </li>
          ))}
        </ul>
        <p className="mt-3 text-ink-600">
          Thanksgiving is always a Thursday, so one day of PTO on Friday, November 26 turns it into
          a four-day weekend if your employer doesn&apos;t already give that day off. Check what
          you have available with the{" "}
          <Link href="/pto-calculator" className={linkClass}>
            PTO calculator
          </Link>{" "}
          before you book, or{" "}
          <Link href="/pto-hours-to-days" className={linkClass}>
            convert PTO hours to days
          </Link>
          .
        </p>
      </section>

      <section className="mt-10">
        <h2 className="text-xl">Who gets federal holidays off?</h2>
        <p className="mt-3 text-ink-600">
          These are the holidays set by federal law for federal employees. Many banks and private
          employers follow some or all of them, but private employers aren&apos;t required to give
          paid holidays, and states add their own. If you run a team, put your company&apos;s
          holiday calendar in writing so everyone plans PTO around the same days.
        </p>
      </section>

      <section className="mt-10">
        <h2 className="text-xl">Frequently asked questions</h2>
        <dl className="mt-3 divide-y divide-ink-200">
          {FAQS.map((faq) => (
            <div key={faq.question} className="py-4 first:pt-0 last:pb-0">
              <dt className="font-medium text-ink-900">{faq.question}</dt>
              <dd className="mt-1 text-ink-600">{faq.answer}</dd>
            </div>
          ))}
        </dl>
      </section>
    </ArticleLayout>
  );
}
