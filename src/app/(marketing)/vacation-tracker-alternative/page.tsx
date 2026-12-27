import Link from "next/link";
import { ArticleLayout } from "@/components/marketing/ArticleLayout";
import { TeamLink } from "@/components/marketing/NextStep";
import { SEAT_PRICE } from "@/lib/plan";
const title = "Vacation Tracker Alternative for Small Teams";
const description = "Compare the annual cost of Vacation Tracker Core and Easy Time Off for 5, 10 and 25 employees. See when a minimum charge matters.";
const url = "/vacation-tracker-alternative";
export const metadata = { title, description, alternates: { canonical: url }, openGraph: { title, description, url } };
export default function Comparison() {
  return <ArticleLayout>
    <h1 className="text-3xl sm:text-4xl">Vacation Tracker vs. Easy Time Off</h1>
    <p className="my-5 text-lg">Vacation Tracker Core lists a $550 yearly minimum covering up to 25 users. Easy Time Off bills ${SEAT_PRICE.annual} per seat annually with no minimum. The lower cost depends on headcount.</p>
    <table className="w-full text-left text-sm">
      <caption className="mb-3 text-left font-semibold">Annual plan costs before tax or discounts</caption>
      <thead><tr><th scope="col">People</th><th scope="col">Core</th><th scope="col">Easy Time Off</th></tr></thead>
      <tbody>{[5,10,25].map(n=><tr className="border-b border-ink-200" key={n}><th className="py-3" scope="row">{n}</th><td>$550</td><td>${n * SEAT_PRICE.annual}</td></tr>)}</tbody>
    </table>
    <h2 className="mt-8 text-xl">How much does the minimum matter?</h2>
    <p className="my-4">At five employees, Core works out to $110 per person annually. At 25, that falls to $22, below Easy Time Off’s per-seat price. Check the approval rules, integrations and locations your team needs on each plan before deciding.</p>
    <p className="mb-5">Before migrating, export balances as of the same date and separate pending requests from approved leave. Use the <Link href="/pto-tracker-template" className="underline">free workbook</Link> to reconcile totals.</p>
    <p className="mb-6 text-sm text-ink-600">December 2026 · See <a className="underline" href="https://vacationtracker.io/pricing/">Vacation Tracker pricing</a> and <Link className="underline" href="/pricing">Easy Time Off pricing</Link> for current terms.</p>
    <TeamLink source="vacation-tracker" />
  </ArticleLayout>;
}
