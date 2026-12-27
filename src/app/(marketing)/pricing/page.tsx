import type { Metadata } from "next";
import Link from "next/link";
import { Container } from "@/components/ui/Container";
import { Card } from "@/components/ui/Card";
import { ButtonLink } from "@/components/ui/Button";
import { IconBadge } from "@/components/marketing/IconBadge";
import { CheckIcon } from "@/components/marketing/icons";
import { FaqJsonLd } from "@/components/seo/FaqJsonLd";
import { SEAT_PRICE } from "@/lib/plan";

const description = `Easy Time Off is $${SEAT_PRICE.monthly} per seat per month, or $${SEAT_PRICE.annual}/seat/year, with a 14-day free trial. One plan, every feature included — no tiers to navigate.`;

// Price comes from SEAT_PRICE so the title can never drift from the real plan price.
const title = `PTO Tracking Software Pricing: $${SEAT_PRICE.monthly} per Seat`;

export const metadata: Metadata = {
  title,
  description,
  alternates: { canonical: "/pricing" },
  openGraph: { title: `${title} | Easy Time Off`, description, url: "/pricing" },
};

const FEATURES = [
  "Automatic PTO accrual for every employee",
  "Unlimited time-off requests and approvals",
  "A live, always-current balance for each employee",
  "Full activity history and CSV export",
  "Unlimited admins and employees — no per-admin upsell",
  "Email support",
];

const ANNUAL_SAVINGS_MONTHS = Math.round(
  ((SEAT_PRICE.monthly * 12 - SEAT_PRICE.annual) / SEAT_PRICE.monthly) * 10,
) / 10;

const FAQS = [
  {
    question: "How is Easy Time Off priced?",
    answer: `Easy Time Off is priced per seat: $${SEAT_PRICE.monthly}/seat/month or $${SEAT_PRICE.annual}/seat/year, covering every employee in your organization. There's one plan with every feature included — no tiers to pick between.`,
  },
  {
    question: "Is there a free trial?",
    answer:
      "Yes — every new organization gets a 14-day free trial. You won't be charged until the trial ends, and you can cancel anytime before then.",
  },
  {
    question: "Do I need a credit card to start?",
    answer:
      "No — creating your account and setting up your company is free and doesn't require a card. A card is only needed when you start your free trial from the billing page, and you won't be charged until the 14 days are up.",
  },
  {
    question: "Can I cancel anytime?",
    answer:
      "Yes. There's no long-term contract — cancel anytime from your billing settings, and you'll keep access through the end of your current billing period.",
  },
  {
    question: "What happens when I add or remove employees?",
    answer:
      "Your seat count — and your bill — adjusts automatically as you invite or remove employees, prorated for the rest of the billing period. You're only ever billed for active seats.",
  },
  {
    question: "Is annual billing cheaper than monthly?",
    answer: `Yes — paying annually is $${SEAT_PRICE.annual}/seat/year instead of $${SEAT_PRICE.monthly} x 12 months ($${SEAT_PRICE.monthly * 12}/seat/year), which works out to about ${ANNUAL_SAVINGS_MONTHS} months free per seat.`,
  },
];

export default function PricingPage() {
  return (
    <>
      <FaqJsonLd faqs={FAQS} />
      <section className="py-16 sm:py-20">
        <Container>
          <div className="mx-auto max-w-xl text-center">
            <h1 className="text-3xl sm:text-4xl">Simple, per-seat pricing</h1>
            <p className="mt-4 text-lg text-ink-600">
              One plan. Every feature included. Pay only for the employees you have.
            </p>
          </div>

          <div className="mx-auto mt-10 max-w-md">
            <Card className="shadow-lg shadow-ink-900/5">
              <p className="text-sm font-semibold tracking-wide text-brand-700 uppercase">
                Easy Time Off
              </p>
              <div className="mt-3 flex items-baseline gap-2">
                <span className="text-4xl text-ink-900">${SEAT_PRICE.monthly}</span>
                <span className="text-ink-500">/ seat / month</span>
              </div>
              <p className="mt-1 text-sm text-ink-500">
                or ${SEAT_PRICE.annual}/seat/year, billed annually — about {ANNUAL_SAVINGS_MONTHS}{" "}
                months free
              </p>

              <ul className="mt-6 space-y-2.5">
                {FEATURES.map((feature) => (
                  <li key={feature} className="flex items-start gap-2 text-sm text-ink-700">
                    <IconBadge size="sm" className="mt-0.5">
                      <CheckIcon className="h-3.5 w-3.5" />
                    </IconBadge>
                    {feature}
                  </li>
                ))}
              </ul>

              <ButtonLink href="/signup" className="mt-6 w-full">
                Start your free 14-day trial
              </ButtonLink>
              <p className="mt-3 text-center text-xs text-ink-500">
                Create an account without a card. A card is required to start the 14-day trial. Cancel anytime.
              </p>
            </Card>
            <p className="mt-6 text-center text-sm text-ink-600">
              Want a closer look first?{" "}
              <Link href="/pto-tracker" className="font-medium text-brand-700 hover:text-brand-800">
                See how the PTO tracker works
              </Link> or <Link className="font-medium text-brand-700 underline underline-offset-2" href="/compare">compare leave management tools</Link>
              .
            </p>
          </div>
        </Container>
      </section>

      <section className="border-t border-ink-200 bg-ink-50 py-16 sm:py-20">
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
