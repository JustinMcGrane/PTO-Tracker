import type { Metadata } from "next";
import { Container } from "@/components/ui/Container";
import { SEAT_PRICE } from "@/lib/plan";

const title = "Terms of Service";
const description = "The terms that govern your use of Easy Time Off.";

export const metadata: Metadata = {
  title,
  description,
  alternates: { canonical: "/terms" },
  openGraph: { title, description, url: "/terms" },
};

export default function TermsPage() {
  return (
    <Container className="py-12 sm:py-16">
      <article className="mx-auto max-w-2xl">
        <h1 className="text-3xl sm:text-4xl">Terms of Service</h1>
        <p className="mt-2 text-sm text-ink-500">Last updated December 2026</p>

        <section className="mt-8">
          <h2 className="text-xl">Using Easy Time Off</h2>
          <p className="mt-3 text-ink-600">
            By creating an account, you agree to use Easy Time Off only for legitimate PTO and
            leave-management purposes within your organization. You&apos;re responsible for the
            accuracy of the policies, balances, and requests your organization enters — Easy
            Time Off calculates and tracks balances based on the inputs you provide, but does not
            verify them against your actual employment records or local labor law.
          </p>
        </section>

        <section className="mt-8">
          <h2 className="text-xl">Subscriptions and billing</h2>
          <p className="mt-3 text-ink-600">
            New subscriptions include a 14-day free trial. A valid payment method is required to
            start a trial, and your subscription automatically converts to a paid plan at $
            {SEAT_PRICE.monthly}/seat/month or ${SEAT_PRICE.annual}/seat/year (depending on the
            plan you choose) when the trial ends, unless you cancel first. Billing is per seat,
            based on the number of members in your organization, and adjusts automatically as you
            add or remove team members. You can cancel at any time from your billing settings;
            cancellation takes effect at the end of your current billing period.
          </p>
        </section>

        <section className="mt-8">
          <h2 className="text-xl">Account roles and responsibility</h2>
          <p className="mt-3 text-ink-600">
            The person who creates an organization is its owner and is responsible for managing
            billing and inviting or removing members. Owners and admins can see and manage their
            organization&apos;s roster, policies, and time-off requests; employees can see and
            manage their own.
          </p>
        </section>

        <section className="mt-8">
          <h2 className="text-xl">Cancellation and data</h2>
          <p className="mt-3 text-ink-600">
            You may cancel your subscription at any time. If your subscription lapses, your
            organization&apos;s data is retained for a reasonable period in case you resubscribe,
            but access to the dashboard requires an active subscription.
          </p>
        </section>

        <section className="mt-8">
          <h2 className="text-xl">No warranty</h2>
          <p className="mt-3 text-ink-600">
            Easy Time Off is provided &quot;as is.&quot; We work to keep balance calculations
            accurate, but Easy Time Off is not a substitute for professional legal, HR, or payroll
            advice, and we&apos;re not liable for decisions made based on balances it calculates.
          </p>
        </section>

        <section className="mt-8">
          <h2 className="text-xl">Changes to these terms</h2>
          <p className="mt-3 text-ink-600">
            We may update these terms from time to time. Continued use of Easy Time Off after a
            change means you accept the updated terms.
          </p>
        </section>

        <section className="mt-8">
          <h2 className="text-xl">Contact</h2>
          <p className="mt-3 text-ink-600">
            Questions about these terms? Email us at{" "}
            <a
              href="mailto:support@easytimeoff.com"
              className="font-medium text-brand-700 hover:text-brand-800"
            >
              support@easytimeoff.com
            </a>
            .
          </p>
        </section>
      </article>
    </Container>
  );
}
