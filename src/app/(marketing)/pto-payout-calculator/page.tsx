import type { Metadata } from "next";
import Link from "next/link";
import { PayoutCalculator } from "@/components/calculators/PayoutCalculator";
import { EmployerNextStep } from "@/components/marketing/EmployerNextStep";
import { Container } from "@/components/ui/Container";
import { FaqJsonLd } from "@/components/seo/FaqJsonLd";

const title = "PTO Payout Calculator: Value of Unused PTO";
const description =
  "Estimate what your unused PTO is worth in cash from your hourly rate or salary. See how PTO payout is calculated and when employers have to pay it.";

export const metadata: Metadata = {
  title,
  description,
  alternates: { canonical: "/pto-payout-calculator" },
  openGraph: { title, description, url: "/pto-payout-calculator" },
};

const faqs = [
  {
    question: "Do I get paid for unused PTO when I quit?",
    answer:
      "In some places, yes — certain U.S. states legally treat accrued PTO as earned wages that must be paid out upon separation. In others, it's entirely up to your employer's written policy. Review your employee handbook or contact your HR department to find out what applies to you.",
  },
  {
    question: "Is PTO payout the same as severance?",
    answer:
      "No. PTO payout is the cash value of time off you already earned but didn't use. Severance is a separate, typically discretionary payment tied to the end of employment.",
  },
  {
    question: "Is this payout amount before or after taxes?",
    answer:
      "The estimate shown is a gross amount, before taxes and any other withholdings. Your actual payout will likely be lower after standard payroll deductions.",
  },
];

export default function PayoutCalculatorPage() {
  return (
    <Container className="py-12 sm:py-16">
      <FaqJsonLd faqs={faqs} />
      <div className="mx-auto max-w-2xl text-center">
        <h1 className="text-3xl sm:text-4xl">PTO Payout Calculator</h1>
        <p className="mt-3 text-lg text-ink-600">
          Estimate how much your unused PTO could be worth if it were paid out in cash.
        </p>
      </div>

      <div className="mx-auto mt-10 max-w-2xl">
        <PayoutCalculator />
      </div>

      <div className="mx-auto mt-10 max-w-2xl">
        <EmployerNextStep />
      </div>

      <div className="mx-auto mt-16 max-w-2xl space-y-8">
        <section>
          <h2 className="text-xl">What is PTO payout?</h2>
          <p className="mt-3 text-ink-600">
            PTO payout is when unused, accrued paid time off is converted into a cash payment
            instead of being taken as time away from work.
          </p>
        </section>

        <section>
          <h2 className="text-xl">When does PTO payout happen?</h2>
          <p className="mt-3 text-ink-600">
            The most common trigger is leaving a job — voluntarily or otherwise — with unused PTO
            still on the books. Some employers also offer payout options during employment, like
            an annual &quot;cash out&quot; window for PTO above a certain balance.
          </p>
        </section>

        <section>
          <h2 className="text-xl">How is PTO payout calculated?</h2>
          <p className="mt-3 text-ink-600">
            The typical formula is straightforward: unused PTO hours × your hourly rate. If
            you&apos;re salaried, your effective hourly rate is usually your annual salary divided
            by your total working hours in a year (weekly hours × 52).
          </p>
          <p className="mt-3 text-ink-600">
            For example, if your employer pays out 32 unused hours at $25 per hour, the gross
            amount is $800. If only 24 hours qualify, enter 24 to estimate the $600 gross payment
            before withholding.
          </p>
        </section>

        <section>
          <h2 className="text-xl">Is PTO payout required by law?</h2>
          <p className="mt-3 text-ink-600">
            This varies significantly by location and isn&apos;t something a calculator can tell
            you definitively. The <a className="font-medium text-brand-700 underline underline-offset-2" href="https://www.dir.ca.gov/dlse/faq_vacation.htm">California Labor Commissioner</a> explains that earned, unused vacation generally must be paid at the final rate of pay when employment ends. A combined vacation and sick leave bank can fall under vacation rules. Separate sick leave can have different rules. Other states vary. Outside the U.S., rules differ by country. This page gives an estimate and general information, not legal or tax advice. For
            a definitive answer, check your employee handbook, your offer letter, or a local
            employment attorney.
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
          <h2 className="text-lg">Not sure how many PTO hours you have?</h2>
          <p className="mt-2 text-ink-600">
            Use the{" "}
            <Link href="/pto-calculator" className="font-medium text-brand-700 hover:text-brand-800">
              PTO calculator
            </Link>{" "}
            to work out your current balance first, or the{" "}
            <Link href="/pto-accrual-calculator" className="font-medium text-brand-700 hover:text-brand-800">
              accrual calculator
            </Link>{" "}
            to project it forward.
          </p>
        </section>
      </div>
    </Container>
  );
}
