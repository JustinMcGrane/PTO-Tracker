import type { Metadata } from "next";
import { Container } from "@/components/ui/Container";

const title = "Privacy Policy";
const description = "How Easy Time Off collects, uses, and protects your data.";

export const metadata: Metadata = {
  title,
  description,
  alternates: { canonical: "/privacy" },
  openGraph: { title, description, url: "/privacy" },
};

export default function PrivacyPage() {
  return (
    <Container className="py-12 sm:py-16">
      <article className="mx-auto max-w-2xl">
        <h1 className="text-3xl sm:text-4xl">Privacy Policy</h1>
        <p className="mt-2 text-sm text-ink-500">Last updated December 2026</p>

        <section className="mt-8">
          <h2 className="text-xl">What we collect</h2>
          <p className="mt-3 text-ink-600">
            When you create an account, we collect your email address and the name of your
            organization. When you use Easy Time Off, we store the PTO policies, balances, and
            time-off requests your organization enters — this includes employee email addresses
            (for invited team members), accrual and usage records, and request dates and notes.
          </p>
        </section>

        <section className="mt-8">
          <h2 className="text-xl">Payment information</h2>
          <p className="mt-3 text-ink-600">
            Subscription payments are processed by Stripe. We do not store your card number or
            other full payment details on our own servers — Stripe handles that directly. We
            store a reference to your Stripe customer and subscription so we can manage your
            billing status.
          </p>
        </section>

        <section className="mt-8">
          <h2 className="text-xl">How we use your data</h2>
          <p className="mt-3 text-ink-600">
            We use your data solely to operate the service: authenticating you, calculating PTO
            balances, running the approval workflow, and billing your subscription. We do not
            sell your data to third parties, and we do not use your PTO or employee data for
            advertising.
          </p>
        </section>

        <section className="mt-8">
          <h2 className="text-xl">Calculator estimates and usage counts</h2>
          <p className="mt-3 text-ink-600">
            When you choose team setup, this tab can keep a summary of your estimate for display
            at signup for up to 15 minutes. It excludes pay rates and payout amounts. Close the tab
            to clear session storage. Downloads stay on your device. We count interactions, signup
            requests, checkouts and subscription events by day to improve the service. These counts
            contain no calculator entries, employee details, email addresses or user identifiers.
          </p>
        </section>
        <section className="mt-8">
          <h2 className="text-xl">Who can see your organization&apos;s data</h2>
          <p className="mt-3 text-ink-600">
            Data is scoped to your organization. Employees can see their own balance and request
            history; admins and owners can additionally see their organization&apos;s roster,
            policies, and pending requests. We do not share one organization&apos;s data with
            another.
          </p>
        </section>

        <section className="mt-8">
          <h2 className="text-xl">Data retention and deletion</h2>
          <p className="mt-3 text-ink-600">
            We retain your data for as long as your account is active. If you&apos;d like your
            account and associated data deleted, contact us at the email below and we&apos;ll
            process the request.
          </p>
        </section>

        <section className="mt-8">
          <h2 className="text-xl">Contact</h2>
          <p className="mt-3 text-ink-600">
            Questions about this policy? Email us at{" "}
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
