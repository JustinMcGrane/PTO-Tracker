import Link from "next/link";
import { ArticleLayout } from "@/components/marketing/ArticleLayout";
import { DownloadTemplate, TeamLink } from "@/components/marketing/NextStep";

const title = "Free Excel PTO Tracker Template for Small Teams";
const description = "Download a free Excel workbook for 50 employees and 200 requests. Track hours earned, approved leave and remaining PTO. No signup or macros.";
const url = "/pto-tracker-template";
export const metadata = { title, description, alternates: { canonical: url }, openGraph: { title, description, url } };

export default function Template() {
  return <ArticleLayout>
    <h1 className="text-3xl sm:text-4xl">Free PTO tracker template for Excel</h1>
    <p className="my-5 text-lg text-ink-600">Keep balances for up to 50 people and log 200 requests in one workbook. Only approved requests with valid entries reduce the balance.</p>
    <DownloadTemplate />
    <p className="mt-3 text-sm text-ink-600">Excel .xlsx · No account or macros required. Your entries stay in your copy.</p>
    <h2 className="mt-10 text-xl">Try the sample before entering your team</h2>
    <p className="mt-3">The sample employee starts with 16 hours and earns 24. An approved 8-hour day leaves 32 hours. In Requests, change the pending 4 hours to Approved. The balance should drop to 28.</p>
    <ol className="my-6 list-decimal space-y-3 pl-6">
      <li>Clear the blue sample values on both tabs. Keep the formulas. Use a unique ID such as E01 for each employee.</li>
      <li>Enter opening hours and cumulative earned hours, including zeros. Use the <Link className="underline" href="/pto-accrual-calculator">accrual calculator</Link> to estimate earnings if needed.</li>
      <li>Use the same ID in Requests. Enter the first and last day and total scheduled hours off. Resolve any check messages before relying on balances.</li>
      <li>Keep a private copy for each period. Apply your rollover rules to the closing balance before entering the next opening hours.</li>
    </ol>
    <h2 className="text-xl">When to move beyond Excel</h2>
    <p className="my-4">The workbook does not enforce caps, detect overlapping dates or separate employee permissions. For private balances and manager approvals, <Link className="underline" href="/demo">try the sample approval</Link>.</p>
    <TeamLink source="template" />
  </ArticleLayout>;
}
