import type { Metadata } from "next";
import Link from "next/link";
import { ArticleLayout } from "@/components/marketing/ArticleLayout";
import { Card } from "@/components/ui/Card";
import { IconBadge } from "@/components/marketing/IconBadge";
import { UsersIcon, ClipboardCheckIcon, SlidersIcon, HistoryIcon } from "@/components/marketing/icons";
import { FaqJsonLd } from "@/components/seo/FaqJsonLd";
import { SEAT_PRICE } from "@/lib/plan";

const title = "PTO Tracker for Small Teams | Balances & Approvals";
const description =
  "Track PTO and leave for your whole team: automatic accrual, time-off requests, one-click approvals and a live balance for everyone. 14-day free trial.";

export const metadata: Metadata = {
  title: { absolute: title },
  description,
  alternates: { canonical: "/pto-tracker" },
  openGraph: { title, description, url: "/pto-tracker" },
};

const FEATURES = [
  {
    title: "Every employee sees their own balance",
    description:
      "Balances update automatically based on each person's accrual rate — no more spreadsheets, no more guessing who has what.",
    icon: UsersIcon,
  },
  {
    title: "Approve time off in one click",
    description:
      "Employees submit requests; admins see them in one place and approve or deny instantly. Approved time comes off the balance automatically.",
    icon: ClipboardCheckIcon,
  },
  {
    title: "One policy, your whole team",
    description:
      "Set your company's accrual rate, workday length, and balance cap once — it applies to every employee you invite.",
    icon: SlidersIcon,
  },
  {
    title: "A full activity history",
    description:
      "Every accrual, request, and adjustment is logged with a date and note, so there's always a clear record of how a balance got where it is.",
    icon: HistoryIcon,
  },
];

const FAQS = [
  {
    question: "What is Easy Time Off?",
    answer:
      "Easy Time Off is leave management software for small businesses. It tracks PTO accrual automatically, lets employees submit time-off requests, and lets admins approve or deny them — all with a live, always-current balance for every employee.",
  },
  {
    question: "How is Easy Time Off priced?",
    answer: `Easy Time Off is priced per seat: $${SEAT_PRICE.monthly}/seat/month or $${SEAT_PRICE.annual}/seat/year, covering every employee in your organization. There's a 14-day free trial before you're charged.`,
  },
  {
    question: "Do employees need their own account?",
    answer:
      "Yes — you invite employees with a shareable link, and each one gets their own account where they see their personal balance and submit their own time-off requests.",
  },
  {
    question: "Who approves time-off requests?",
    answer:
      "Any admin or owner on the account can review pending requests and approve or deny them. Only approved requests count against an employee's balance.",
  },
];

export default function PtoTrackerPage() {
  return (
    <ArticleLayout>
      <FaqJsonLd faqs={FAQS} />
      <h1 className="text-3xl sm:text-4xl">PTO tracker for small teams</h1>
      <p className="mt-3 text-lg text-ink-600">
        Employees can check their PTO balance and request time off. Managers can review
        requests and see who is away on the team calendar. Each approved day off counts
        against the employee&apos;s balance when the leave starts.
      </p>

      <section className="mt-10">
        <h2 className="text-xl">The problem with spreadsheets and email threads</h2>
          <p className="mt-3 text-ink-600">Imagine a balance of 24 hours. A pay period adds 4 hours, bringing it to 28. Once a manager approves an 8-hour day off, the balance falls to 20 hours. The employee and manager can both check that figure before the next request. See <Link className="font-medium text-brand-700 underline underline-offset-2" href="/pricing">pricing for your team</Link>.</p>
        <p className="mt-3 text-ink-600">
          Most small businesses track PTO in a shared spreadsheet or by digging through old
          emails each time someone asks how much time they have left. That works until the
          numbers get stale — a missed accrual, an approved vacation nobody updated, or a policy
          detail someone misremembered. Easy Time Off removes the guesswork by keeping your
          policy, every employee&apos;s accrual, and every request in one place. Want to see the
          math first? Try the{" "}
          <Link href="/pto-accrual-calculator" className="font-medium text-brand-700 hover:text-brand-800">
            free PTO accrual calculator
          </Link>{" "}
          or read{" "}
          <Link href="/how-to-calculate-pto" className="font-medium text-brand-700 hover:text-brand-800">
            how to calculate PTO
          </Link>
          .
        </p>
      </section>

      <section className="mt-10">
        <h2 className="text-xl">What Easy Time Off does</h2>
        <div className="mt-4 grid gap-4 sm:grid-cols-2">
          {FEATURES.map((feature) => (
            <Card key={feature.title} className="transition-shadow hover:shadow-md">
              <IconBadge>
                <feature.icon className="h-5 w-5" />
              </IconBadge>
              <h3 className="mt-3 text-base text-ink-900">{feature.title}</h3>
              <p className="mt-2 text-sm text-ink-600">{feature.description}</p>
            </Card>
          ))}
        </div>
      </section>

      <section className="mt-10">
        <h2 className="text-xl">Vacation, sick leave and other leave types</h2>
        <p className="mt-3 text-ink-600">
          Track more than vacation. Add named leave categories such as sick leave, personal days,
          floating holidays or a custom type, each with its own accrual rules and balance. Approved
          time off shows on the team calendar, so you can see who is out before you approve
          the next request. Easy Time Off tracks balances and requests; it doesn&apos;t manage
          legal leave-of-absence cases such as FMLA paperwork.
        </p>
      </section>

      <section className="mt-10">
        <h2 className="text-xl">Simple pricing</h2>
        <p className="mt-3 text-ink-600">
          Start with a 14-day free trial, then ${SEAT_PRICE.monthly} a month (or $
          {SEAT_PRICE.annual} a year) per seat gets you everything: unlimited vacation
          planning, unlimited balance projections, full history, and export. No separate free
          tier to outgrow — just one plan.
        </p>
      </section>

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
