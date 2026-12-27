import Link from "next/link";
import { ArticleLayout } from "@/components/marketing/ArticleLayout";
import { TeamLink } from "@/components/marketing/NextStep";
import { SEAT_PRICE } from "@/lib/plan";
const title = "Timetastic Alternative for Small Teams";
const description = "Compare Timetastic Business and Pro with Easy Time Off for five employees. Check monthly costs, PTO accrual rules and scheduling needs.";
const url = "/timetastic-alternative";
export const metadata = { title, description, alternates: { canonical: url }, openGraph: { title, description, url } };
export default function Comparison() {
  return <ArticleLayout>
    <h1 className="text-3xl sm:text-4xl">Timetastic or Easy Time Off?</h1>
    <p className="my-5 text-lg">For a five-person team that needs a shared calendar and approvals, Timetastic Business has the lower published price.</p>
    <h2 className="text-xl">Monthly cost for five people</h2>
    <ul className="my-4 list-disc space-y-2 pl-5">
      <li>Timetastic Business · 5 × $1.50 = $7.50</li>
      <li>Timetastic Pro · 5 × $2.50 = $12.50</li>
      <li>Easy Time Off · 5 × ${SEAT_PRICE.monthly} = ${5 * SEAT_PRICE.monthly}</li>
    </ul>
    <p>Timetastic also offers a Rota &amp; Time Clock plan for shift planning and attendance. Easy Time Off focuses on leave balances and approvals.</p>
    <h2 className="mt-8 text-xl">Test your accrual policy before switching</h2>
    <p className="my-4">If employees earn four hours every two weeks, check that three full periods add 12 hours. Then enter an eight-hour request and compare the four hours left with your payroll record. Try the <Link href="/pto-accrual-calculator" className="underline">accrual calculator</Link> and <Link href="/demo" className="underline">approval demo</Link> before moving any data.</p>
    <p className="mb-6 text-sm text-ink-600">December 2026 · Check <a className="underline" href="https://timetastic.co.uk/pricing">Timetastic pricing</a> and <Link className="underline" href="/pricing">Easy Time Off pricing</Link> for current terms and currency.</p>
    <TeamLink source="timetastic" />
  </ArticleLayout>;
}
