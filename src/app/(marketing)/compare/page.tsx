import Link from "next/link";
import type { Metadata } from "next";
import { Container } from "@/components/ui/Container";
import { Card } from "@/components/ui/Card";
import { ButtonLink } from "@/components/ui/Button";
import { IconBadge } from "@/components/marketing/IconBadge";
import { CheckIcon } from "@/components/marketing/icons";
import { FaqJsonLd } from "@/components/seo/FaqJsonLd";
import { SEAT_PRICE } from "@/lib/plan";

const description =
  "How Easy Time Off compares on price and features to other PTO and leave-tracking tools like Timetastic, Vacation Tracker, LeaveBoard, and Calamari.";

export const metadata: Metadata = {
  title: "Easy Time Off vs. Other PTO Tracking Tools",
  description,
  alternates: { canonical: "/compare" },
  openGraph: { title: "Easy Time Off vs. Other PTO Tracking Tools", description, url: "/compare" },
};

const COMPETITORS = [
  {
    name: "Timetastic",
    url: "https://timetastic.co.uk/pricing",
    check: "Does your plan cover hourly accrual as well as fixed annual allowances?",
    whySwitch:
      "Easy Time Off handles weekly, biweekly, semimonthly, monthly, annual, and per-hour-worked accrual, on the one plan — with no separate accrual fee.",
  },
  {
    name: "Vacation Tracker",
    url: "https://vacationtracker.io/pricing/",
    check: "For five employees, check the minimum monthly charge and whether your preferred chat integration is included.",
    whySwitch:
      "No seat minimums — it's $3/seat from your very first employee, and accrual is included on the only plan there is.",
  },
  {
    name: "LeaveBoard",
    url: "https://leaveboard.com/pricing/",
    check: "Check which plan supports your leave types and how the cost changes when you hire another employee.",
    whySwitch:
      "Multiple leave types and automatic accrual are included from day one, not gated behind a plan change.",
  },
  {
    name: "Calamari",
    url: "https://www.calamari.io/pricing",
    check: "Compare the cost of leave management alone with the combined cost of attendance and HR modules.",
    whySwitch: "One plan with everything for leave management included — no modules to assemble, no seat minimum.",
  },
  {
    name: "BambooHR",
    url: "https://www.bamboohr.com/pricing",
    check: "Ask for a quote for the features you actually use. Include onboarding fees and any minimum monthly charge.",
    whySwitch:
      "If leave management is all you need, Easy Time Off gives you exactly that, at $3/seat/month, without paying for HR modules you won't use.",
  },
];

const FEATURES = [
  "Automatic PTO accrual for every employee — weekly, biweekly, semimonthly, monthly, annual, or per-hour-worked",
  "A shared team calendar showing who's out and when",
  "Subscribe to approved time off from Google Calendar, Outlook, or Apple Calendar",
  "Multiple leave types — vacation, sick, personal, and custom categories",
  "One-click approvals with email notifications on every request and decision",
  "A live, always-current balance for each employee",
  "Full activity history and CSV export",
  "Four free calculators anyone can use without an account",
  "No seat minimums, no plan tiers — unlimited admins and employees",
];

const FAQS = [
  {
    question: "Is Easy Time Off cheaper than other PTO tracking tools?",
    answer: `Easy Time Off is $${SEAT_PRICE.monthly}/seat/month, with every feature included. Compare the price for your team size and billing period against the vendor links above.`,
  },
  {
    question: "How is Easy Time Off different from a full HR platform like BambooHR or Gusto?",
    answer:
      "Full HR platforms bundle payroll, benefits, onboarding, and more, which is why they typically cost significantly more per employee. Easy Time Off focuses specifically on leave management — PTO accrual, requests, approvals, and a shared team calendar — so you're not paying for modules you won't use.",
  },
  {
    question: "Does Easy Time Off support multiple types of leave?",
    answer:
      "Yes — admins can set up separate policies for vacation, sick leave, personal days, floating holidays, or any custom category, each with its own accrual rules and balance.",
  },
  {
    question: "Are there seat minimums or plan tiers with Easy Time Off?",
    answer:
      "No. Easy Time Off has one plan, no seat minimum, and every feature included — whether you have 2 employees or 200.",
  },
];

export default function ComparePage() {
  return (
    <>
      <FaqJsonLd faqs={FAQS} />
      <section className="py-16 sm:py-20">
        <Container>
          <div className="mx-auto max-w-2xl text-center">
            <h1 className="text-3xl sm:text-4xl">Easy Time Off vs. other PTO tools</h1>
            <p className="mt-4 text-lg text-ink-600">
              One plan, ${SEAT_PRICE.monthly}/seat/month, every feature included — no seat
              minimums and nothing gated behind a pricier tier.
            </p>
          </div>

          <div className="mx-auto mt-6 max-w-2xl text-center">
            <ButtonLink href="/signup" size="lg">
              Start your free 14-day trial
            </ButtonLink>
          </div>
        </Container>
      </section>

      <section className="border-t border-ink-200 bg-white py-16 sm:py-20">
        <Container className="max-w-2xl">
          <h2 className="text-2xl sm:text-3xl">How it stacks up</h2>
          <p className="mt-4">Compare costs with <Link className="underline" href="/timetastic-alternative">Timetastic</Link> or <Link className="underline" href="/vacation-tracker-alternative">Vacation Tracker</Link> for your team size.</p>
          <p className="mt-3 text-ink-600">
            For five employees, Easy Time Off costs ${SEAT_PRICE.monthly * 5} per month on the monthly plan. Compare the total bill for your team, including any minimum charge.
          </p>
          <div className="mt-8 space-y-4">
            {COMPETITORS.map((c) => (
              <Card key={c.name}>
                <div className="flex flex-wrap items-baseline justify-between gap-2">
                  <h3 className="text-lg text-ink-900">{c.name}</h3>
                  <a className="text-sm font-medium text-brand-700 underline" href={c.url}>{c.name} pricing</a>
                </div>
                <p className="mt-3 text-sm text-ink-600">
                  {c.check}
                </p>
                <p className="mt-2 text-sm text-brand-800">
                  <span className="font-medium">Easy Time Off · </span>
                  {c.whySwitch}
                </p>
              </Card>
            ))}
          </div>
          <p className="mt-4 text-center text-xs text-ink-500">
            Pricing links checked December 2026. Confirm current terms with each vendor and compare our <Link href="/pricing" className="underline">monthly and annual pricing</Link>.
          </p>
        </Container>
      </section>

      <section className="border-t border-ink-200 bg-ink-50 py-16 sm:py-20">
        <Container className="max-w-2xl">
          <h2 className="text-2xl sm:text-3xl">What&apos;s included with Easy Time Off</h2>
          <p className="mt-3 text-ink-600">
            One plan, no add-ons to unlock the features that matter most for managing a team&apos;s
            time off.
          </p>
          <Card className="mt-8">
            <ul className="space-y-3">
              {FEATURES.map((feature) => (
                <li key={feature} className="flex items-start gap-3 text-sm text-ink-700">
                  <IconBadge size="sm" className="mt-0.5">
                    <CheckIcon className="h-3.5 w-3.5" />
                  </IconBadge>
                  {feature}
                </li>
              ))}
            </ul>
          </Card>
        </Container>
      </section>

      <section className="py-16 sm:py-20">
        <Container className="max-w-2xl">
          <h2 className="text-2xl sm:text-3xl">Frequently asked questions</h2>
          <dl className="mt-6 divide-y divide-ink-200">
            {FAQS.map((faq) => (
              <div key={faq.question} className="py-4 first:pt-0 last:pb-0">
                <dt className="font-medium text-ink-900">{faq.question}</dt>
                <dd className="mt-1 text-ink-600">{faq.answer}</dd>
              </div>
            ))}
          </dl>
        </Container>
      </section>
    </>
  );
}
