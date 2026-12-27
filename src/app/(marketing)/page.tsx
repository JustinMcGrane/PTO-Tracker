import type { Metadata } from "next";
import Link from "next/link";
import { Container } from "@/components/ui/Container";
import { ButtonLink } from "@/components/ui/Button";
import { Card } from "@/components/ui/Card";
import { IconBadge } from "@/components/marketing/IconBadge";
import { CalculatorIcon, CheckIcon, ClipboardCheckIcon } from "@/components/marketing/icons";
import { SoftwareAppJsonLd } from "@/components/seo/SoftwareAppJsonLd";
import { FaqJsonLd } from "@/components/seo/FaqJsonLd";
import { SEAT_PRICE, TRIAL_CARD_DISCLOSURE } from "@/lib/plan";

const title = "Leave Management System for Small Teams | Easy Time Off";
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
  {
    href: "/working-days-calculator",
    title: "Working Days Calculator",
    description: "Count working days in a year or between two dates, with US federal holidays excluded.",
  },
];

export default function HomePage() {
  return (
    <>
      <SoftwareAppJsonLd />
      <FaqJsonLd faqs={FAQS} />
      <section className="relative overflow-hidden border-b border-ink-200 bg-gradient-to-b from-brand-50/60 to-white">
        <div
          aria-hidden
          className="pointer-events-none absolute -top-32 left-1/2 h-80 w-[36rem] -translate-x-1/2 rounded-full bg-brand-200/40 blur-3xl"
        />
        <Container className="relative py-20 text-center sm:py-28">
          <span className="inline-flex items-center rounded-full border border-brand-200 bg-brand-50 px-3 py-1 text-xs font-semibold tracking-wide text-brand-700 uppercase">
            Leave management for small teams
          </span>
          <h1 className="mx-auto mt-5 max-w-2xl text-4xl sm:text-6xl">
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
            <ButtonLink href="/demo" size="lg" variant="ghost">Try the demo</ButtonLink>
          </div>
          <p className="mt-5 text-sm text-ink-500">
            14-day free trial · ${SEAT_PRICE.monthly}/seat/mo after · Cancel anytime ·{" "}
            <Link href="/pricing" className="font-medium text-brand-700 hover:text-brand-800">
              See pricing
            </Link>
          </p>
          <p className="mt-2 text-sm text-ink-500">{TRIAL_CARD_DISCLOSURE}</p>
        </Container>
      </section>

      <section className="py-16 sm:py-20">
        <Container>
          <div className="mx-auto max-w-xl text-center">
            <h2 className="text-2xl sm:text-3xl">Free calculators, no account needed</h2>
            <p className="mt-3 text-ink-600">
              Learn <Link className="font-medium text-brand-700 underline underline-offset-2" href="/how-to-calculate-pto">how to calculate PTO</Link> with a worked example, or use a calculator below.
              For ongoing balances and approvals, see the <Link className="font-medium text-brand-700 underline underline-offset-2" href="/pto-tracker">PTO tracker for small teams</Link>.
            </p>
          </div>

          <div className="mt-10 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
            {TOOLS.map((tool) => (
              <Link key={tool.href} href={tool.href}>
                <Card className="h-full transition-all hover:-translate-y-0.5 hover:shadow-md">
                  <IconBadge>
                    <CalculatorIcon className="h-5 w-5" />
                  </IconBadge>
                  <h3 className="mt-3 text-lg text-ink-900">{tool.title}</h3>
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
              <li className="flex items-start gap-3">
                <IconBadge size="sm" className="mt-0.5">
                  <CheckIcon className="h-3.5 w-3.5" />
                </IconBadge>
                Invite employees with a shareable link, no setup per person
              </li>
              <li className="flex items-start gap-3">
                <IconBadge size="sm" className="mt-0.5">
                  <CheckIcon className="h-3.5 w-3.5" />
                </IconBadge>
                Review and approve time-off requests from one place
              </li>
              <li className="flex items-start gap-3">
                <IconBadge size="sm" className="mt-0.5">
                  <CheckIcon className="h-3.5 w-3.5" />
                </IconBadge>
                Every employee sees their own accurate, always-current balance
              </li>
            </ul>
            <div className="mt-8">
              <ButtonLink href="/signup">Start your free 14-day trial</ButtonLink>
              <p className="mt-2 text-sm text-ink-500">
                ${SEAT_PRICE.monthly}/seat/mo after your trial. Cancel anytime.
              </p>
              <p className="mt-2 text-sm text-ink-500">{TRIAL_CARD_DISCLOSURE}</p>
            </div>
          </div>

          <Card className="bg-white shadow-lg shadow-ink-900/5">
            <div className="flex items-center gap-1.5">
              <span className="h-2.5 w-2.5 rounded-full bg-ink-200" />
              <span className="h-2.5 w-2.5 rounded-full bg-ink-200" />
              <span className="h-2.5 w-2.5 rounded-full bg-ink-200" />
            </div>
            <p className="mt-4 text-sm font-medium text-ink-500">Team roster</p>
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
            <div className="mt-4 flex items-start gap-3 rounded-lg bg-brand-50 p-3 text-sm">
              <IconBadge size="sm" className="mt-0.5 bg-white">
                <ClipboardCheckIcon className="h-3.5 w-3.5" />
              </IconBadge>
              <div>
                <p className="font-medium text-brand-900">1 pending request</p>
                <p className="text-brand-700">Sam · Dec 22–29 · 40 hrs</p>
              </div>
            </div>
          </Card>
        </Container>
      </section>

      <section className="border-t border-ink-200 py-16 sm:py-20">
        <Container>
          <h2 className="text-center text-2xl sm:text-3xl">Frequently asked questions</h2>
          <div className="mx-auto mt-10 max-w-2xl divide-y divide-ink-200">
            {FAQS.map((faq) => (
              <div key={faq.question} className="py-6 first:pt-0 last:pb-0">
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
