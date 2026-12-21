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

const PRICE_ROWS = [
  { name: "Easy Time Off", price: `$${SEAT_PRICE.monthly}/seat/mo`, note: "Every feature included, one plan", highlight: true },
  { name: "Timetastic", price: "~$1.20–2.50/seat/mo", note: "Tiered plans" },
  { name: "LeaveBoard", price: "~$1.35/seat/mo", note: "Tiered plans" },
  { name: "Vacation Tracker", price: "~$1–4/seat/mo", note: "Tiered plans" },
  { name: "Calamari", price: "~$2+/seat/mo", note: "Minimum seat count required" },
  { name: "BambooHR", price: "Custom quote", note: "Full HRIS, not just leave tracking" },
];

const FEATURES = [
  "Automatic PTO accrual for every employee — weekly, biweekly, semimonthly, monthly, annual, or per-hour-worked",
  "A shared team calendar showing who's out and when",
  "Multiple leave types — vacation, sick, personal, and custom categories",
  "One-click approvals with email notifications on every request and decision",
  "A live, always-current balance for each employee",
  "Full activity history and CSV export",
  "Four free calculators anyone can use without an account",
  "Unlimited admins and employees — no per-admin upsell",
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
              Dedicated PTO tracking software, compared on price — plus everything you get with
              Easy Time Off in one plan.
            </p>
          </div>

          <div className="mx-auto mt-10 max-w-2xl overflow-hidden rounded-2xl border border-ink-200">
            {PRICE_ROWS.map((row, i) => (
              <div
                key={row.name}
                className={`flex items-center justify-between gap-4 px-5 py-4 ${
                  i > 0 ? "border-t border-ink-200" : ""
                } ${row.highlight ? "bg-brand-50/60" : "bg-white"}`}
              >
                <div>
                  <p className={`font-medium ${row.highlight ? "text-brand-800" : "text-ink-900"}`}>
                    {row.name}
                  </p>
                  <p className="text-sm text-ink-500">{row.note}</p>
                </div>
                <p className={`shrink-0 font-semibold ${row.highlight ? "text-brand-700" : "text-ink-700"}`}>
                  {row.price}
                </p>
              </div>
            ))}
          </div>
          <p className="mx-auto mt-3 max-w-2xl text-center text-xs text-ink-500">
            Competitor prices are approximate, gathered from public pricing pages and review
            sites, and may have changed — confirm current pricing directly with each vendor.
          </p>

          <div className="mx-auto mt-6 max-w-2xl text-center">
            <ButtonLink href="/signup" size="lg">
              Start your free 14-day trial
            </ButtonLink>
          </div>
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
