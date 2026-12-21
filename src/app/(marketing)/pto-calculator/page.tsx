import type { Metadata } from "next";
import Link from "next/link";
import { PtoCalculator } from "@/components/calculators/PtoCalculator";
import { EmployerNextStep } from "@/components/marketing/EmployerNextStep";
import { Container } from "@/components/ui/Container";
import { FaqJsonLd } from "@/components/seo/FaqJsonLd";

const title = "Free PTO Calculator: Time Off Hours to Days";
const description =
  "Free PTO and paid time off calculator: subtract time used from time earned and see your available balance in hours and days. No sign-up needed.";

export const metadata: Metadata = {
  title,
  description,
  alternates: { canonical: "/pto-calculator" },
  openGraph: { title, description, url: "/pto-calculator" },
};

const faqs = [
  {
    question: "How do I convert PTO hours to days?",
    answer:
      "Divide your PTO hours by the number of hours in your standard workday. For an 8-hour day, 40 PTO hours equals 5 days. If your workday is longer or shorter than 8 hours, adjust the calculator's 'hours in a workday' field.",
  },
  {
    question: "What counts as 'available' PTO?",
    answer:
      "Available PTO is what you've earned so far minus what you've already used. It's different from your annual allowance, which is the total you're granted for the year regardless of how much you've taken.",
  },
  {
    question: "Does this calculator save my numbers?",
    answer:
      "No — this calculator runs entirely in your browser and nothing is saved unless you subscribe to track your PTO automatically.",
  },
  {
    question: "Does this work for salaried employees?",
    answer:
      "Yes. This calculator works the same way regardless of whether you're salaried or hourly — it just needs your PTO balance in hours (or days) and your standard workday length. Salaried employees are often granted PTO as a lump sum rather than accrued gradually; if you want to project a balance that accrues over time instead, use the PTO accrual calculator.",
  },
];

export default function PtoCalculatorPage() {
  return (
    <Container className="py-12 sm:py-16">
      <FaqJsonLd faqs={faqs} />
      <div className="mx-auto max-w-2xl text-center">
        <h1 className="text-3xl sm:text-4xl">PTO Calculator</h1>
        <p className="mt-3 text-lg text-ink-600">
          Convert PTO hours to days and see exactly how much paid time off you have available right
          now.
        </p>
      </div>

      <div className="mx-auto mt-10 max-w-2xl">
        <PtoCalculator />
      </div>

      <div className="mx-auto mt-10 max-w-2xl">
        <EmployerNextStep />
      </div>

      <div className="mx-auto mt-16 max-w-2xl space-y-8">
        <section>
          <h2 className="text-xl">How this PTO calculator works</h2>
          <p className="mt-3 text-ink-600">
            Enter how many PTO hours you&apos;ve earned so far and how many you&apos;ve already used.
            The calculator subtracts the two and shows your available balance in both hours and
            workdays, using whatever hours-per-day figure matches your schedule (8 hours is the
            default for a standard full-time day). Want to check the math yourself? Here&apos;s{" "}
            <Link href="/how-to-calculate-pto" className="font-medium text-brand-700 hover:text-brand-800">
              how to calculate PTO by hand
            </Link>
            .
          </p>
        </section>

        <section>
          <h2 className="text-xl">PTO hours to days, quick reference</h2>
          <p className="mt-3 text-ink-600">On an 8-hour workday:</p>
          <ul className="mt-3 list-disc space-y-1 pl-5 text-ink-600">
            <li>8 PTO hours = 1 day</li>
            <li>20 PTO hours = 2.5 days</li>
            <li>40 PTO hours = 5 days (one work week)</li>
            <li>80 PTO hours = 10 days (two work weeks)</li>
          </ul>
          <p className="mt-3 text-ink-600">
            For more values and the formula for other workday lengths, see the{" "}
            <Link href="/pto-hours-to-days" className="font-medium text-brand-700 hover:text-brand-800">
              PTO hours to days chart
            </Link>
            .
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
          <h2 className="text-lg">Want to know your balance on a future date?</h2>
          <p className="mt-2 text-ink-600">
            This calculator shows your PTO right now. To project your balance weeks or months from
            today — including accrual over time — try the{" "}
            <Link href="/pto-accrual-calculator" className="font-medium text-brand-700 hover:text-brand-800">
              PTO accrual calculator
            </Link>
            .
          </p>
        </section>
      </div>
    </Container>
  );
}
