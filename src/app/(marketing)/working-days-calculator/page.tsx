import type { Metadata } from "next";
import Link from "next/link";
import { WorkingDaysCalculator } from "@/components/calculators/WorkingDaysCalculator";
import { EmployerNextStep } from "@/components/marketing/EmployerNextStep";
import { Container } from "@/components/ui/Container";
import { FaqJsonLd } from "@/components/seo/FaqJsonLd";

const title = "Working Days Calculator Between Two Dates";
const description =
  "Free working days calculator. Find how many business days are in a year, or between any two dates, with US federal holidays excluded if you want.";

export const metadata: Metadata = {
  title,
  description,
  alternates: { canonical: "/working-days-calculator" },
  openGraph: { title, description, url: "/working-days-calculator" },
};

const faqs = [
  {
    question: "How many working days are in a year?",
    answer:
      "A typical year has about 260-262 weekdays (Monday-Friday), out of 365 total days. The exact number depends on how the year falls on the calendar and whether you exclude holidays — excluding the 11 standard US federal holidays usually brings it down to roughly 250-252 working days.",
  },
  {
    question: "How do I calculate working days between two dates?",
    answer:
      "Count every calendar day between the two dates, then subtract Saturdays and Sundays. If you also want to exclude holidays, subtract any weekday that falls on a holiday too. The calculator above does this automatically for any date range you enter.",
  },
  {
    question: "Does this working days calculator account for holidays?",
    answer:
      "Yes — toggle 'Exclude US federal holidays' to subtract the 11 standard US federal holidays (New Year's Day, MLK Day, Washington's Birthday, Memorial Day, Juneteenth, Independence Day, Labor Day, Columbus Day, Veterans Day, Thanksgiving, and Christmas) from the result. Leave it off to count weekdays only.",
  },
];

export default function WorkingDaysCalculatorPage() {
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
          <p className="mt-3 text-ink-600">
            Pick a full calendar year, or any custom date range, and the calculator counts every
            weekday (Monday through Friday) in it. Weekends are always excluded; turn on the
            holiday toggle to also exclude the 11 standard US federal holidays for that range.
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
            <Link href="/pto-accrual-calculator" className="font-medium text-brand-700 hover:text-brand-800">
              PTO accrual calculator
            </Link>{" "}
            to see your projected balance on any date.
          </p>
        </section>
      </div>
    </Container>
  );
}
