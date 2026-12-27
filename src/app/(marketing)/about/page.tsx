import type { Metadata } from "next";
import { ArticleLayout } from "@/components/marketing/ArticleLayout";

const title = "About Easy Time Off";
const description =
  "Easy Time Off is leave management software built for small businesses that have outgrown spreadsheets but don't need enterprise HR software.";

export const metadata: Metadata = {
  title: { absolute: title },
  description,
  alternates: { canonical: "/about" },
  openGraph: { title, description, url: "/about" },
};

export default function AboutPage() {
  return (
    <ArticleLayout>
      <h1 className="text-3xl sm:text-4xl">About Easy Time Off</h1>
        <p className="mt-3 text-lg text-ink-600">
        Easy Time Off is leave management software built for small businesses that have outgrown
        a shared spreadsheet but don&apos;t need (or want to pay for) enterprise HR software.
      </p>

      <section className="mt-10">
        <h2 className="text-xl">Why we built it</h2>
        <p className="mt-3 text-ink-600">
          Most small teams start tracking PTO in a spreadsheet. It works at first, but it
          quickly breaks down: someone forgets to update a balance, a manager approves a
          vacation nobody else sees, and by the time payroll or an employee asks &quot;how much
          time off do I actually have?&quot;, nobody is confident in the answer. We built Easy
          Time Off to be the smallest possible tool that fixes that — automatic accrual, a clear
          approval workflow, and a balance every employee can trust, without the complexity or
          cost of a full HR platform.
        </p>
      </section>

      <section className="mt-10">
        <h2 className="text-xl">Who it&apos;s for</h2>
        <p className="mt-3 text-ink-600">
          Small and growing businesses — typically a handful to a few hundred employees — that
          need a straightforward way to manage PTO policies, time-off requests, and approvals
          without adopting a heavyweight HR system built for much larger organizations.
        </p>
      </section>

      <section className="mt-10">
        <h2 className="text-xl">How it works</h2>
          <p className="mt-3 text-ink-600">Our free calculators run in your browser. To check an estimate, compare the starting balance, accrual dates and hours used with your pay stub. Your employer’s policy determines which hours qualify.</p>
        <p className="mt-3 text-ink-600">
          An admin sets up your company&apos;s PTO policy once — accrual rate, workday length,
          and any balance cap. Employees are invited with a shareable link, and each one gets
          their own account showing their live balance. When someone wants time off, they submit
          a request; an admin approves or denies it, and the balance updates automatically.
          Pricing is per seat, with a 14-day free trial before you&apos;re charged.
        </p>
      </section>
    </ArticleLayout>
  );
}
