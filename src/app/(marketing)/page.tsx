import type { Metadata } from "next";
import Link from "next/link";
import { Container } from "@/components/ui/Container";
import { ButtonLink } from "@/components/ui/Button";
import { Card } from "@/components/ui/Card";
import { SoftwareAppJsonLd } from "@/components/seo/SoftwareAppJsonLd";
import { FaqJsonLd } from "@/components/seo/FaqJsonLd";
import { SEAT_PRICE } from "@/lib/plan";

const title = "Easy Time Off — Leave Management for Small Teams";
const description =
  "Track PTO accrual, approve time-off requests, and see your whole team's balance in one place — simple leave management software for small businesses.";

export const metadata: Metadata = {
  title: { absolute: title },
  description,
  alternates: { canonical: "/" },
  openGraph: { title, description, url: "/" },
};

const FAQS = [
  {
    question: "What does Easy Time Off do?",
    answer:
      "Easy Time Off is leave management software for small businesses. It automatically tracks each employee's PTO accrual, lets employees submit time-off requests, and lets admins approve or deny them — with a live, always-current balance for everyone.",
  },
  {
    question: "How much does Easy Time Off cost?",
    answer: `Easy Time Off is priced per seat: $${SEAT_PRICE.monthly}/seat/month or $${SEAT_PRICE.annual}/seat/year, covering every employee in your organization. Every plan starts with a 14-day free trial.`,
  },
  {
    question: "Do I need a credit card to start the free trial?",
    answer:
      "Yes, a card is required to start the 14-day trial, but you won't be charged until the trial ends — cancel anytime before then to avoid any charge.",
  },
  {
    question: "How do employees join my organization?",
    answer:
      "You invite them with a shareable link — no email setup required. Once they sign up, they get their own account showing their personal balance and request history.",
  },
];

const TOOLS = [
  {
    href: "/pto-calculator",
    title: "PTO Calculator",
    description: "Convert PTO hours to days and see exactly how much time off is available.",
  },
  {
    href: "/pto-accrual-calculator",
    title: "PTO Accrual Calculator",
    description: "Project a PTO balance on any future date based on how quickly it accrues.",
  },
  {
    href: "/pto-payout-calculator",
    title: "PTO Payout Calculator",
    description: "Estimate what unused PTO could be worth if it were paid out in cash.",
  },
];

export default function HomePage() {
  return (
    <>
      <SoftwareAppJsonLd />
      <FaqJsonLd faqs={FAQS} />
      <section className="border-b border-ink-200 bg-gradient-to-b from-brand-50/60 to-white">
        <Container className="py-20 text-center sm:py-28">
          <h1 className="mx-auto max-w-2xl text-4xl sm:text-5xl">
            Know exactly how much PTO every employee has.
          </h1>
          <p className="mx-auto mt-5 max-w-xl text-lg text-ink-600">
            Track accrual, approve time-off requests, and see your whole team&apos;s balance in one
            place — no spreadsheets, no guessing.
          </p>
          <div className="mt-8 flex flex-col items-center justify-center gap-3 sm:flex-row">
            <ButtonLink href="/signup" size="lg">
              Set Up Your Company
            </ButtonLink>
            <ButtonLink href="/pto-calculator" size="lg" variant="secondary">
              Calculate PTO
            </ButtonLink>
          </div>
        </Container>
      </section>

      <section className="py-16 sm:py-20">
        <Container>
          <div className="mx-auto max-w-xl text-center">
            <h2 className="text-2xl sm:text-3xl">Free calculators, no account needed</h2>
            <p className="mt-3 text-ink-600">
              Every calculator runs instantly in the browser — useful on their own, and the same
              math that powers the full platform.
            </p>
          </div>

          <div className="mt-10 grid gap-6 sm:grid-cols-3">
            {TOOLS.map((tool) => (
              <Link key={tool.href} href={tool.href}>
                <Card className="h-full transition-shadow hover:shadow-md">
                  <h3 className="text-lg text-ink-900">{tool.title}</h3>
                  <p className="mt-2 text-sm text-ink-600">{tool.description}</p>
                  <span className="mt-4 inline-block text-sm font-medium text-brand-700">
                    Open calculator →
                  </span>
                </Card>
              </Link>
            ))}
          </div>
        </Container>
      </section>

      <section className="border-t border-ink-200 bg-ink-50 py-16 sm:py-20">
        <Container className="grid items-center gap-10 lg:grid-cols-2">
          <div>
            <h2 className="text-2xl sm:text-3xl">A simple leave management system</h2>
            <p className="mt-4 text-ink-600">
              Invite your team with a link. Each employee sees their own balance and requests time
              off; you approve or deny it in one click. Balances update automatically — no manual
              spreadsheet math, ever.
            </p>
            <ul className="mt-6 space-y-3 text-ink-700">
              <li className="flex gap-2">
                <span className="text-brand-600">✓</span> Invite employees with a shareable link, no
                setup per person
              </li>
              <li className="flex gap-2">
                <span className="text-brand-600">✓</span> Review and approve time-off requests from
                one place
              </li>
              <li className="flex gap-2">
                <span className="text-brand-600">✓</span> Every employee sees their own accurate,
                always-current balance
              </li>
            </ul>
            <div className="mt-8">
              <ButtonLink href="/signup">Start your free 14-day trial</ButtonLink>
              <p className="mt-2 text-sm text-ink-500">
                ${SEAT_PRICE.monthly}/seat/mo after your trial. Cancel anytime.
              </p>
            </div>
          </div>

          <Card className="bg-white">
            <p className="text-sm font-medium text-ink-500">Team roster</p>
            <div className="mt-3 divide-y divide-ink-100 text-sm">
              <div className="flex items-center justify-between py-2">
                <span className="text-ink-700">jordan@acme.co</span>
                <span className="font-medium text-ink-900">72.5 hrs</span>
              </div>
              <div className="flex items-center justify-between py-2">
                <span className="text-ink-700">sam@acme.co</span>
                <span className="font-medium text-ink-900">48.0 hrs</span>
              </div>
              <div className="flex items-center justify-between py-2">
                <span className="text-ink-700">riley@acme.co</span>
                <span className="font-medium text-ink-900">103.2 hrs</span>
              </div>
            </div>
            <div className="mt-4 rounded-lg bg-brand-50 p-3 text-sm">
              <p className="font-medium text-brand-900">1 pending request</p>
              <p className="text-brand-700">Sam · Dec 22–29 · 40 hrs</p>
            </div>
          </Card>
        </Container>
      </section>

      <section className="border-t border-ink-200 py-16 sm:py-20">
        <Container>
          <h2 className="text-center text-2xl sm:text-3xl">Frequently asked questions</h2>
          <div className="mx-auto mt-10 max-w-2xl space-y-8">
            {FAQS.map((faq) => (
              <div key={faq.question}>
                <h3 className="text-lg text-ink-900">{faq.question}</h3>
                <p className="mt-2 text-ink-600">{faq.answer}</p>
              </div>
            ))}
          </div>
        </Container>
      </section>
    </>
  );
}
