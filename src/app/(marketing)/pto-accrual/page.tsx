import type { Metadata } from "next";
import Link from "next/link";
import { ArticleLayout } from "@/components/marketing/ArticleLayout";
import { ButtonLink } from "@/components/ui/Button";
import { FaqJsonLd } from "@/components/seo/FaqJsonLd";

const title = "PTO Accrual Policies Explained";
const description =
  "An overview of common PTO accrual policy types — accrual-based, lump-sum, unlimited, and rollover rules — and what each means for your balance.";

const FAQS = [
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
      <h1 className="text-3xl sm:text-4xl">PTO Accrual Policies</h1>
      <p className="mt-3 text-lg text-ink-600">
        Not every employer handles PTO the same way. Here are the policy types you&apos;re most
        likely to run into, and what each one means for how your balance behaves.
      </p>

      <div className="mt-10 space-y-8">
          <section>
            <h2 className="text-xl">Accrual-based PTO</h2>
          <p className="mt-3 text-ink-600">Compare the starting balances below for a new hire with no carryover. Use the <Link className="font-medium text-brand-700 underline underline-offset-2" href="/pto-tracker">team PTO tracker</Link> to follow requests and approvals.</p>
            <table className="mt-4 w-full text-left text-sm">
              <caption className="mb-2 text-left font-medium">After one month with no time taken</caption>
              <thead><tr><th scope="col">Policy</th><th scope="col">Available time</th></tr></thead>
              <tbody>
                <tr><td>10 hours earned monthly</td><td>10 hours</td></tr>
                <tr><td>120 hours granted on hire</td><td>120 hours</td></tr>
                <tr><td>Unlimited leave</td><td>Subject to approval</td></tr>
              </tbody>
            </table>
            <p className="mt-3 text-ink-600">For an accrual plan, check when the first credit posts</p>
            <p className="mt-3 text-ink-600">
              The most common model. You earn a portion of your annual allowance each pay period,
              so your balance grows gradually over the year rather than arriving all at once. See{" "}
              <Link
                href="/how-does-pto-accrual-work"
                className="font-medium text-brand-700 hover:text-brand-800"
              >
                how PTO accrual works
              </Link>{" "}
              for the mechanics, or project your own balance with the{" "}
              <Link
                href="/pto-accrual-calculator"
                className="font-medium text-brand-700 hover:text-brand-800"
              >
                PTO accrual calculator
              </Link>
              .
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
              you use some and drop back below it. If your policy has a cap, make sure to account
              for it — the accrual calculator supports entering one.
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
