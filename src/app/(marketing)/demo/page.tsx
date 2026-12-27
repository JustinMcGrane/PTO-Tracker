import Link from "next/link";
import { ArticleLayout } from "@/components/marketing/ArticleLayout";
import { TeamLink } from "@/components/marketing/NextStep";
import Example from "./Example";
const title = "Interactive PTO Approval Demo";
const description = "Try approving or declining a sample time-off request and see how the employee’s balance changes. No signup needed.";
const url = "/demo";
export const metadata = { title, description, alternates: { canonical: url }, openGraph: { title, description, url } };
export default function Demo() {
  return <ArticleLayout>
    <h1 className="text-3xl sm:text-4xl">See a PTO approval in action</h1>
    <p className="mt-4 text-lg text-ink-600">Choose a request and decide as a manager. This simulation uses fictional data. It sends no notifications and changes no accounts.</p>
    <Example />
    <p className="mb-4">Ready to set up your own team? Review <Link className="underline" href="/pricing">pricing and trial terms</Link> or download the <Link className="underline" href="/pto-tracker-template">free Excel tracker</Link>.</p>
    <TeamLink source="demo" />
  </ArticleLayout>;
}
