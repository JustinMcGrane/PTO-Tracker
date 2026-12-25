import type { Metadata } from "next";
import Link from "next/link";
import { ArticleLayout } from "@/components/marketing/ArticleLayout";
import { ButtonLink } from "@/components/ui/Button";
import { HowToJsonLd } from "@/components/seo/HowToJsonLd";

const title = "How to Calculate PTO with a Formula and Example";
const description =
  "Divide annual PTO hours by pay periods to find your accrual rate. See how earned hours, time off and balance caps affect your available PTO.";

const STEPS = [
  {
    name: "Find your annual PTO allowance",
    text: "This is the total PTO your employer grants per year, stated in your offer letter, employee handbook, or HR portal. If it's in days, convert it to hours by multiplying by your standard workday length (8 hours is typical).",
  },
  {
    name: "Figure out how it accrues",
    text: "Divide your annual allowance by the number of pay periods in a year to get your per-period accrual: weekly pay divides by 52, biweekly by 26, semimonthly by 24, monthly by 12. Some employers grant the full amount at once, or accrue based on hours worked instead.",
  },
  {
    name: "Add up what you've accrued so far",
    text: "Multiply your per-period accrual by the number of pay periods that have passed since your employment start date (or since your balance was last reset), and add that to any starting balance you had.",
  },
  {
    name: "Subtract what you've used",
    text: "Subtract any PTO hours you've already taken. What's left is your current available balance.",
  },
  {
    name: "Check for a maximum balance",
    text: "Many employers cap how much PTO you can bank at once. If your running total exceeds that cap, your actual balance stops at the maximum until you use some PTO and free up room to accrue more.",
  },
];

export const metadata: Metadata = {
  title,
  description,
  alternates: { canonical: "/how-to-calculate-pto" },
  openGraph: { title, description, url: "/how-to-calculate-pto" },
};

export default function HowToCalculatePtoPage() {
  return (
    <ArticleLayout>
      <HowToJsonLd name={title} description={description} steps={STEPS} />
      <h1 className="text-3xl sm:text-4xl">How to Calculate PTO</h1>
      <p className="mt-3 text-lg text-ink-600">
        <strong>Available PTO = starting balance + hours earned − hours used.</strong>{" "}
        For a fixed accrual schedule, divide your annual PTO hours by the number of pay
        periods in the year to find how much you earn each period.
      </p>
      <p className="mt-3 text-ink-600">
        For example, 120 hours a year over 24 pay periods gives you 5 hours per period.
        If you start with 8 hours, work four pay periods and use 12 hours, you have
        8 + (4 × 5) − 12 = <strong>16 hours left</strong>.
      </p>
      <p className="mt-3 text-ink-600">
        If your employer caps your balance, apply the cap each time you earn PTO.
        At a 24-hour cap, taking 8 hours leaves 16. Earning 10 hours afterward brings
        you back to 24, because only 8 of those hours fit under the cap.
      </p>

      <div className="mt-10 space-y-8">
        <section>
          <h2 className="text-xl">Step 1: Find your annual PTO allowance</h2>
          <p className="mt-3 text-ink-600">
            This is the total PTO your employer grants per year, usually stated in your offer
            letter, employee handbook, or HR portal — for example, &quot;15 days&quot; or
            &quot;120 hours.&quot; If it&apos;s in days, convert it to hours by multiplying by your
            standard workday length (8 hours is typical). To turn a yearly allowance
            into a per-day figure, it helps to know{" "}
            <Link href="/working-days-calculator" className="font-medium text-brand-700 hover:text-brand-800">
              how many working days are in a year
            </Link>
            .
          </p>
        </section>

        <section>
          <h2 className="text-xl">Step 2: Figure out how it accrues</h2>
          <p className="mt-3 text-ink-600">
            Most employers don&apos;t give you the full allowance on January 1st — it accrues
            gradually over the year, added to your balance each pay period. Divide your annual
            allowance by the number of pay periods in a year to get your per-period accrual:
          </p>
          <ul className="mt-3 list-disc space-y-1 pl-5 text-ink-600">
            <li>Weekly pay: annual hours ÷ 52</li>
            <li>Biweekly pay: annual hours ÷ 26</li>
            <li>Semimonthly pay: annual hours ÷ 24</li>
            <li>Monthly pay: annual hours ÷ 12</li>
          </ul>
          <p className="mt-3 text-ink-600">
            Some employers grant the full amount at once each year instead, and some — often for
            hourly or part-time roles — accrue PTO based on hours actually worked rather than a
            fixed schedule.
          </p>
        </section>

        <section>
          <h2 className="text-xl">Step 3: Add up what you&apos;ve accrued so far</h2>
          <p className="mt-3 text-ink-600">
            Multiply your per-period accrual by the number of pay periods that have passed since
            your employment start date (or since your balance was last reset). Add that to any
            starting balance you had.
          </p>
        </section>

        <section>
          <h2 className="text-xl">Step 4: Subtract what you&apos;ve used</h2>
          <p className="mt-3 text-ink-600">
            Subtract any PTO hours you&apos;ve already taken. What&apos;s left is your current
            available balance.
          </p>
        </section>

        <section>
          <h2 className="text-xl">Step 5: Check for a maximum balance</h2>
          <p className="mt-3 text-ink-600">
            Many employers cap how much PTO you can bank at once. If your running total exceeds
            that cap, your actual balance stops at the maximum until you use some PTO and free up
            room to accrue more.
          </p>
        </section>
      </div>

      <div className="mt-10 rounded-xl border border-ink-200 bg-ink-50 p-6 text-center">
        <h2 className="text-lg">Skip the math</h2>
        <p className="mt-2 text-ink-600">
          The PTO calculator does all five steps for you, instantly.
        </p>
        <div className="mt-4">
          <ButtonLink href="/pto-calculator" size="sm">
            Open the PTO calculator
          </ButtonLink>
        </div>
      </div>

      <p className="mt-8 text-sm text-ink-600">
        Want to project your balance further into the future, or plan a specific vacation around
        it? See the{" "}
        <Link href="/pto-accrual-calculator" className="font-medium text-brand-700 hover:text-brand-800">
          PTO accrual calculator
        </Link>{" "}
        or{" "}
        <Link href="/signup" className="font-medium text-brand-700 hover:text-brand-800">
          subscribe
        </Link>{" "}
        to track it automatically.
      </p>
    </ArticleLayout>
  );
}
