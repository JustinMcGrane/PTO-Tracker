import type { Metadata } from "next";
import Link from "next/link";
import { ArticleLayout } from "@/components/marketing/ArticleLayout";
import { ButtonLink } from "@/components/ui/Button";
import { FaqJsonLd } from "@/components/seo/FaqJsonLd";

const title = "PTO Accrual: How It Works and Policy Types";
const description =
  "How PTO accrual works: pay-period and hourly schedules, a worked example, balance caps, rollover, and how lump-sum and unlimited policies compare.";

const FAQS = [
  {
    question: "Does PTO accrue while I'm on leave?",
    answer:
      "It depends on your employer's policy and, in some places, local law. Many employers pause PTO accrual during unpaid leave but continue it during paid leave. Check your handbook for specifics.",
  },
  {
    question: "What is accrual-based PTO?",
    answer:
      "The most common model: you earn a portion of your annual PTO allowance each pay period, so your balance grows gradually over the year rather than arriving all at once.",
  },
  {
    question: "What is lump-sum (front-loaded) PTO?",
    answer:
      "Your full annual allowance is credited at the start of the year (or on your work anniversary), giving you access to all your time off immediately. If you leave partway through the year, some employers prorate what you're entitled to keep.",
  },
  {
    question: "How does unlimited PTO work?",
    answer:
      "There's no fixed balance to track — you take time off as needed, subject to manager approval and team norms. Because there's no accrued balance, there's usually nothing to pay out when you leave.",
  },
  {
    question: "What happens to unused PTO at year-end?",
    answer:
      "Policies differ: unused PTO might roll over fully, roll over up to a cap, get paid out, or be forfeited (\"use it or lose it\") where that's legally permitted. Check your employee handbook for your specific policy.",
  },
  {
    question: "What is a PTO balance cap?",
    answer:
      "Many accrual-based policies stop adding new PTO once you hit a maximum balance, until you use some and drop back below it.",
  },
];

export const metadata: Metadata = {
  title,
  description,
  alternates: { canonical: "/pto-accrual" },
  openGraph: { title, description, url: "/pto-accrual" },
};

export default function PtoAccrualPage() {
  return (
    <ArticleLayout>
      <FaqJsonLd faqs={FAQS} />
      <h1 className="text-3xl sm:text-4xl">PTO Accrual: How It Works and Policy Types</h1>
      <p className="mt-3 text-lg text-ink-600">
        PTO accrual is the gradual buildup of your paid time off balance over the year, instead of
        getting it all in one lump sum. Here is how it adds up, and how other common policies
        compare.
      </p>

      <div className="mt-10 space-y-8">
        <section>
          <h2 className="text-xl">How PTO accrual works</h2>
          <p className="mt-3 text-ink-600">
            Your employer sets an annual PTO allowance — say, 120 hours a year. Rather than
            crediting all 120 hours on day one, most companies add a fraction of it to your
            balance every pay period, so your available time off grows steadily as the year
            goes on.
          </p>
        </section>

        <section>
          <h2 className="text-xl">Common accrual schedules</h2>
          <p className="mt-3 text-ink-600">
            How often you accrue depends on your employer&apos;s payroll schedule and policy:
          </p>
          <ul className="mt-3 list-disc space-y-1 pl-5 text-ink-600">
            <li>
              <strong>Weekly</strong> — a small amount added every week (52 times a year)
            </li>
            <li>
              <strong>Biweekly</strong> — added every two weeks (26 times a year), common with
              biweekly paychecks
            </li>
            <li>
              <strong>Semimonthly</strong> — added twice a month, typically the 1st and 15th (24
              times a year)
            </li>
            <li>
              <strong>Monthly</strong> — added once a month (12 times a year)
            </li>
            <li>
              <strong>Annually</strong> — the full allowance granted once a year
            </li>
            <li>
              <strong>Per hour worked</strong> — a small amount of PTO earned for every hour on
              the clock, common for hourly and part-time employees
            </li>
          </ul>
        </section>

        <section>
          <h2 className="text-xl">A worked example</h2>
          <p className="mt-3 text-ink-600">At 4 hours every two weeks, your first three paydays bring your balance to 4, 8 and 12 hours. Taking one 8-hour day after the third payday leaves 4 hours. The next payday brings you back to 8.</p>
          <p className="mt-3 text-ink-600">
            Say you&apos;re granted 104 hours a year (13 days), accrued biweekly, with no starting
            balance. That&apos;s 104 ÷ 26 = 4 hours added every two weeks. After 6 months (about
            13 pay periods), you&apos;d have roughly 52 hours — about 6.5 days — assuming
            you haven&apos;t used any yet. To subtract time you&apos;ve taken and{" "}
            <Link href="/how-to-calculate-pto" className="font-medium text-brand-700 hover:text-brand-800">
              calculate your PTO balance step by step
            </Link>
            , follow the full guide.
          </p>
        </section>

        <section>
          <h2 className="text-xl">How the policy types compare</h2>
          <p className="mt-3 text-ink-600">
            These are the balances a new hire with no carryover would have under three common
            policies. With an accrual plan, check when the first credit posts.
          </p>
          <table className="mt-4 w-full text-left text-sm">
            <caption className="mb-2 text-left font-medium">After one month with no time taken</caption>
            <thead><tr><th scope="col">Policy</th><th scope="col">Available time</th></tr></thead>
            <tbody>
              <tr><td>10 hours earned monthly</td><td>10 hours</td></tr>
              <tr><td>120 hours granted on hire</td><td>120 hours</td></tr>
              <tr><td>Unlimited leave</td><td>Subject to approval</td></tr>
            </tbody>
          </table>
          <p className="mt-3 text-ink-600">
            Managing this for a team? A{" "}
            <Link href="/pto-tracker" className="font-medium text-brand-700 hover:text-brand-800">
              team PTO tracker
            </Link>{" "}
            keeps each person&apos;s requests, approvals and balance together.
          </p>
        </section>

          <section>
            <h2 className="text-xl">Lump-sum (front-loaded) PTO</h2>
            <p className="mt-3 text-ink-600">
              Your full annual allowance is credited at the start of the year (or on your work
              anniversary). This gives you access to all your time off immediately, but if you
              leave partway through the year, some employers prorate what you&apos;re entitled to
              keep.
            </p>
          </section>

          <section>
            <h2 className="text-xl">Unlimited PTO</h2>
            <p className="mt-3 text-ink-600">
              There&apos;s no fixed balance to track — you take time off as needed, subject to
              manager approval and team norms. Because there&apos;s no accrued balance, there&apos;s
              usually nothing to pay out when you leave. Unlimited policies don&apos;t fit the
              balance-tracking model this site is built around, but the payout and general
              calculators can still be useful for context.
            </p>
          </section>

          <section>
            <h2 className="text-xl">Rollover and &quot;use it or lose it&quot;</h2>
            <p className="mt-3 text-ink-600">
              At year-end, policies differ on what happens to unused PTO: it might roll over fully,
              roll over up to a cap, get paid out, or be forfeited (&quot;use it or lose it&quot;)
              where that&apos;s legally permitted. Check your handbook — this materially affects how
              much PTO planning ahead is worth.
            </p>
          </section>

          <section>
            <h2 className="text-xl">Balance caps</h2>
            <p className="mt-3 text-ink-600">
              Many accrual-based policies stop adding new PTO once you hit a maximum balance, until
              you use some and drop back below it. This encourages people to take time off rather
              than banking it indefinitely. The accrual calculator lets you enter a cap.
            </p>
          </section>
      </div>

      <div className="mt-10 rounded-xl border border-ink-200 bg-ink-50 p-6 text-center">
        <h2 className="text-lg">Project your own accrual-based balance</h2>
        <div className="mt-4">
          <ButtonLink href="/pto-accrual-calculator" size="sm">
            Open the accrual calculator
          </ButtonLink>
        </div>
      </div>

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
