import type { Metadata } from "next";
import Link from "next/link";
import { WorkingDaysCalculator } from "@/components/calculators/WorkingDaysCalculator";
import { EmployerNextStep } from "@/components/marketing/EmployerNextStep";
import { Container } from "@/components/ui/Container";
import { FaqJsonLd } from "@/components/seo/FaqJsonLd";
import { countWorkingDaysInYear } from "@/lib/working-days";

const title = "Working Days Calculator: Working Days in a Year (2027)";
const description =
  "How many working days are in 2027? 261 weekdays, or 249 after US federal holidays. Count business days in any year or between two dates. Free.";

export const metadata: Metadata = {
  title: { absolute: title },
  description,
  alternates: { canonical: "/working-days-calculator" },
  openGraph: { title, description, url: "/working-days-calculator" },
};

const TABLE_YEARS = [2025, 2026, 2027, 2028, 2029, 2030];

const faqs = [
  {
    question: "How many working days are in a year?",
    answer:
      "A year has 260 to 262 weekdays (Monday to Friday). 2027 has 261. Taking out the 11 US federal holidays on their observed days off leaves 249 working days in 2027 and 250 in 2025, 2026 and 2028. 2027 is lower because New Year's Day 2028 falls on a Saturday and is observed on Friday, December 31, 2027.",
  },
  {
    question: "Are business days and working days the same thing?",
    answer:
      "Usually, yes. Both normally mean Monday to Friday, excluding public holidays. Banks, couriers and contracts sometimes define business days their own way (for example, counting only days the bank is open), so check the definition when a deadline depends on it.",
  },
  {
    question: "How do I calculate working days between two dates?",
    answer:
      "Count every calendar day between the two dates, then subtract Saturdays and Sundays. If you also want to exclude holidays, subtract any weekday that is a holiday's observed day off. The calculator above does this automatically for any date range you enter, counting both the start and end date.",
  },
  {
    question: "Does this working days calculator account for holidays?",
    answer:
      "Yes. Turn on 'Exclude US federal holidays' to subtract the 11 US federal holidays (New Year's Day, Martin Luther King Jr. Day, Washington's Birthday, Memorial Day, Juneteenth, Independence Day, Labor Day, Columbus Day, Veterans Day, Thanksgiving and Christmas). A holiday on a Saturday is taken off on the Friday before, and one on a Sunday on the Monday after, the same rule federal employees follow. Leave the toggle off to count weekdays only.",
  },
];

const linkClass = "font-medium text-brand-700 hover:text-brand-800";

export default function WorkingDaysCalculatorPage() {
  const rows = TABLE_YEARS.map((year) => ({
    year,
    weekdays: countWorkingDaysInYear(year, false).workingDays,
    withHolidays: countWorkingDaysInYear(year, true, true),
  }));

  return (
    <Container className="py-12 sm:py-16">
      <FaqJsonLd faqs={faqs} />
      <div className="mx-auto max-w-2xl text-center">
        <h1 className="text-3xl sm:text-4xl">Working Days Calculator</h1>
        <p className="mt-3 text-lg text-ink-600">
          Find how many business days are in a year, or between any two dates — with US federal
          holidays excluded if you want.
        </p>
      </div>

      <div className="mx-auto mt-10 max-w-2xl">
        <WorkingDaysCalculator />
      </div>

      <div className="mx-auto mt-10 max-w-2xl">
        <EmployerNextStep />
      </div>

      <div className="mx-auto mt-16 max-w-2xl space-y-8">
        <section>
          <h2 className="text-xl">How this calculator works</h2>
          <p className="mt-3 text-ink-600">For a Monday–Friday schedule, 2027 has 261 weekdays and 12 observed holiday dates, leaving 249 working days. The extra date is December 31, when New Year’s Day 2028 is observed. See the <a className="font-medium text-brand-700 underline underline-offset-2" href="https://www.opm.gov/policy-data-oversight/pay-leave/federal-holidays/">U.S. Office of Personnel Management holiday calendar</a>.</p>
          <p className="mt-3 text-ink-600">
            Pick a full calendar year, or any custom date range, and the calculator counts every
            weekday (Monday through Friday) in it. Weekends are always excluded; turn on the
            holiday toggle to also exclude the 11 US federal holidays on the days they are
            actually observed. When a holiday falls on a Saturday, the Friday before is the day
            off; when it falls on a Sunday, the Monday after is.
          </p>
        </section>

        <section>
          <h2 className="text-xl">Working days per year, 2025–2030</h2>
          <p className="mt-3 text-ink-600">
            Weekdays are Monday to Friday. The last column also removes the US federal holidays
            observed in that year, which gives the number of business days for a US employer
            that closes on federal holidays.
          </p>
          <div className="mt-4 overflow-hidden rounded-lg border border-ink-200">
            <table className="w-full text-sm">
              <thead className="bg-ink-50 text-left text-ink-700">
                <tr>
                  <th className="px-4 py-2 font-medium">Year</th>
                  <th className="px-4 py-2 font-medium">Weekdays</th>
                  <th className="px-4 py-2 font-medium">Federal holidays on weekdays</th>
                  <th className="px-4 py-2 font-medium">Working days</th>
                </tr>
              </thead>
              <tbody>
                {rows.map((row, i) => (
                  <tr key={row.year} className={i > 0 ? "border-t border-ink-200" : ""}>
                    <td className="px-4 py-2 text-ink-900">{row.year}</td>
                    <td className="px-4 py-2 text-ink-900">{row.weekdays}</td>
                    <td className="px-4 py-2 text-ink-900">{row.withHolidays.holidayDays}</td>
                    <td className="px-4 py-2 font-medium text-ink-900">{row.withHolidays.workingDays}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
          <p className="mt-3 text-sm text-ink-500">
            2027 has 12 holiday days off because New Year&apos;s Day 2028 is observed on Friday,
            December 31, 2027. 2028 has 10 for the same reason. See every date on the{" "}
            <Link href="/public-holidays-2027" className={linkClass}>
              US public holidays 2027
            </Link>{" "}
            page.
          </p>
        </section>

        <section>
          <h2 className="text-xl">Frequently asked questions</h2>
          <dl className="mt-3 divide-y divide-ink-200">
            {faqs.map((faq) => (
              <div key={faq.question} className="py-4 first:pt-0 last:pb-0">
                <dt className="font-medium text-ink-900">{faq.question}</dt>
                <dd className="mt-1 text-ink-600">{faq.answer}</dd>
              </div>
            ))}
          </dl>
        </section>

        <section className="rounded-xl border border-ink-200 bg-ink-50 p-6">
          <h2 className="text-lg">Planning time off?</h2>
          <p className="mt-2 text-ink-600">
            If you&apos;re figuring out working days so you can plan a vacation around your PTO
            balance, try the{" "}
            <Link href="/pto-accrual-calculator" className={linkClass}>
              PTO accrual calculator
            </Link>{" "}
            to see your projected balance on any date. To check what you have available today,
            use the{" "}
            <Link href="/pto-calculator" className={linkClass}>
              PTO calculator
            </Link>
            , or{" "}
            <Link href="/pto-hours-to-days" className={linkClass}>
              convert PTO hours to days
            </Link>{" "}
            with the chart.
          </p>
        </section>
      </div>
    </Container>
  );
}
