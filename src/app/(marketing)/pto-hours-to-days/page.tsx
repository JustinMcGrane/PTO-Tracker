import type { Metadata } from "next";
import Link from "next/link";
import { ArticleLayout } from "@/components/marketing/ArticleLayout";
import { ButtonLink } from "@/components/ui/Button";
import { FaqJsonLd } from "@/components/seo/FaqJsonLd";

const title = "PTO Hours to Days Conversion Chart";
const description =
  "Convert PTO hours to days and back: 8 hours = 1 day, 40 hours = 5 days. Quick reference chart for 8-hour and custom workday lengths.";

const FAQS = [
  {
    question: "How do I convert PTO hours to days?",
    answer:
      "Divide your PTO hours by the number of hours in your standard workday (PTO days = PTO hours ÷ hours per workday). Most full-time roles use an 8-hour day, but part-time schedules or compressed workweeks will differ.",
  },
  {
    question: "How do I convert PTO days to hours?",
    answer: "Multiply your number of days by your hours-per-day figure — for an 8-hour workday, 1 day equals 8 hours.",
  },
];

export const metadata: Metadata = {
  title,
  description,
  alternates: { canonical: "/pto-hours-to-days" },
  openGraph: { title, description, url: "/pto-hours-to-days" },
};

const ROWS_8H = [4, 8, 16, 20, 24, 32, 40, 60, 80, 120, 160];

export default function PtoHoursToDaysPage() {
  return (
    <ArticleLayout>
      <FaqJsonLd faqs={FAQS} />
      <h1 className="text-3xl sm:text-4xl">PTO Hours to Days</h1>
      <p className="mt-3 text-lg text-ink-600">
        PTO is often tracked in hours behind the scenes but talked about in days. Here&apos;s how
        to convert between the two.
      </p>

      <section className="mt-10">
        <h2 className="text-xl">The formula</h2>
          <p className="mt-3 text-ink-600">For 60 hours of PTO, a 7.5-hour schedule gives you 8 days. The same balance covers 7.5 eight-hour days, 6 ten-hour days or 5 twelve-hour shifts.</p>
        <p className="mt-3 text-ink-600">
          Divide your PTO hours by the number of hours in your standard workday:
        </p>
        <p className="mt-3 rounded-lg bg-ink-50 p-4 text-center font-mono text-sm text-ink-800">
          PTO days = PTO hours ÷ hours per workday
        </p>
        <p className="mt-3 text-ink-600">
          To go the other way, multiply days by your hours-per-day figure. Most full-time roles
          use an 8-hour day, but part-time schedules or compressed workweeks (like four 10-hour
          days) will differ — use whatever matches your actual schedule.
        </p>
        <p className="mt-3 text-ink-600">
          Planning a trip? Once you know how many days your PTO covers,{" "}
          <Link href="/working-days-calculator" className="font-medium text-brand-700 hover:text-brand-800">
            count working days for a trip
          </Link>{" "}
          to see how many of them you actually need to book off.
        </p>
      </section>

      <section className="mt-10">
        <h2 className="text-xl">Quick reference (8-hour workday)</h2>
        <div className="mt-4 overflow-hidden rounded-lg border border-ink-200">
          <table className="w-full text-sm">
            <thead className="bg-ink-50 text-left text-ink-700">
              <tr>
                <th className="px-4 py-2 font-medium">PTO hours</th>
                <th className="px-4 py-2 font-medium">PTO days</th>
              </tr>
            </thead>
            <tbody>
              {ROWS_8H.map((hours, i) => (
                <tr key={hours} className={i > 0 ? "border-t border-ink-200" : ""}>
                  <td className="px-4 py-2 text-ink-900">{hours}</td>
                  <td className="px-4 py-2 text-ink-900">{(hours / 8).toFixed(1)}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </section>

      <div className="mt-10 rounded-xl border border-ink-200 bg-ink-50 p-6 text-center">
        <h2 className="text-lg">Use your own hours-per-day</h2>
        <p className="mt-2 text-ink-600">
          The PTO calculator lets you set a custom workday length if 8 hours doesn&apos;t match
          your schedule.
        </p>
        <div className="mt-4">
          <ButtonLink href="/pto-calculator" size="sm">
            Open the PTO calculator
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
