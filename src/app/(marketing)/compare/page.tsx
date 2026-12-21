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
    price: "~$1.20–2.50/seat/mo (two tiers)",
    theCatch:
      "A clean, well-reviewed leave calendar. But reviewers note it isn't built for complex schedules or hourly-worked accrual, and some describe editing bookings as inflexible, with limited integrations.",
    whySwitch:
      "Easy Time Off handles weekly, biweekly, semimonthly, monthly, annual, and per-hour-worked accrual, on the one plan — no Pro-tier upgrade required.",
  },
  {
    name: "Vacation Tracker",
    price: "~$2–4/seat/mo, with a 25-seat minimum on both plans",
    theCatch:
      "Lives conveniently inside Slack and Microsoft Teams. But a 25-seat minimum means a 5-person team pays close to the same floor price as a 25-person one, and automatic accrual has reportedly moved behind the pricier plan.",
    whySwitch:
      "No seat minimums — it's $3/seat from your very first employee, and accrual is included on the only plan there is.",
  },
  {
    name: "LeaveBoard",
    price: "Free up to 9 employees, then ~$1.35/employee/mo",
    theCatch:
      "A reasonable free starting point for very small teams. But once you need multiple leave types or accrual-based balances, you're likely moving to a paid plan anyway.",
    whySwitch:
      "Multiple leave types and automatic accrual are included from day one, not gated behind a plan change.",
  },
  {
    name: "Calamari",
    price: "~$2+/seat/mo per module, seat minimums reported from 10–25",
    theCatch:
      "Really a workforce-management suite — leave tracking is one module among several (time & attendance, scheduling, core HR), each priced and enabled separately.",
    whySwitch: "One plan with everything for leave management included — no modules to assemble, no seat minimum.",
  },
  {
    name: "BambooHR",
    price: "$10–25/employee/mo (25+ employees), or a flat $250/mo minimum for smaller teams",
    theCatch:
      "A full HR platform — payroll, benefits, onboarding, performance. At the small-team minimum, a 5-person company can work out to $50+ per employee per month before adding time tracking or payroll.",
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
    answer: `Easy Time Off is $${SEAT_PRICE.monthly}/seat/month, which is in the typical range for dedicated PTO tracking software — roughly $1 to $5/seat/month. Unlike many competitors, there's only one plan: every feature is included, with no tiers to upgrade into.`,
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
      "No. Some competitors require a minimum of 10–25 seats to get started, or gate accrual and other core features behind a higher-priced tier. Easy Time Off has one plan, no seat minimum, and every feature included — whether you have 2 employees or 200.",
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
          <p className="mt-3 text-ink-600">
            A look at where each tool is a good fit — and where Easy Time Off is the better call.
          </p>
          <div className="mt-8 space-y-4">
            {COMPETITORS.map((c) => (
              <Card key={c.name}>
                <div className="flex flex-wrap items-baseline justify-between gap-2">
                  <h3 className="text-lg text-ink-900">{c.name}</h3>
                  <p className="text-sm font-medium text-ink-500">{c.price}</p>
                </div>
                <p className="mt-3 text-sm text-ink-600">
                  <span className="font-medium text-ink-700">The catch: </span>
                  {c.theCatch}
                </p>
                <p className="mt-2 text-sm text-brand-800">
                  <span className="font-medium">Why teams switch: </span>
                  {c.whySwitch}
                </p>
              </Card>
            ))}
          </div>
          <p className="mt-4 text-center text-xs text-ink-500">
            Competitor prices and features are approximate, gathered from public pricing pages
            and review sites, and may have changed — confirm directly with each vendor.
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
