import { ButtonLink } from "@/components/ui/Button";

export function EmployerNextStep() {
  return (
    <section className="rounded-xl border border-brand-200 bg-brand-50/60 p-6">
      <h2 className="text-lg">Track PTO for your whole team</h2>
      <p className="mt-2 text-ink-600">
        Easy Time Off keeps every employee&apos;s balance accurate automatically, with accrual,
        time-off requests, and approvals in one place.
      </p>
      <div className="mt-4">
        <ButtonLink href="/pto-tracker" size="sm">
          See how Easy Time Off works
        </ButtonLink>
      </div>
    </section>
  );
}
