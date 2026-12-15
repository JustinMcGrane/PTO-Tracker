import type { Metadata } from "next";
import { Container } from "@/components/ui/Container";
import { ButtonLink } from "@/components/ui/Button";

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
    <Container className="py-12 sm:py-16">
      <article className="mx-auto max-w-2xl">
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
          <p className="mt-3 text-ink-600">
            An admin sets up your company&apos;s PTO policy once — accrual rate, workday length,
            and any balance cap. Employees are invited with a shareable link, and each one gets
            their own account showing their live balance. When someone wants time off, they submit
            a request; an admin approves or denies it, and the balance updates automatically.
            Pricing is per seat, with a 14-day free trial before you&apos;re charged.
          </p>
        </section>

        <div className="mt-10 rounded-xl border border-ink-200 bg-ink-50 p-6 text-center">
          <h2 className="text-lg">See it for yourself</h2>
          <p className="mt-2 text-ink-600">14-day free trial. Cancel anytime.</p>
          <div className="mt-4">
            <ButtonLink href="/signup" size="sm">
              Start free trial
            </ButtonLink>
          </div>
        </div>
      </article>
    </Container>
  );
}
