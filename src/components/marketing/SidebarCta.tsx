import { ButtonLink } from "@/components/ui/Button";
import { SEAT_PRICE, TRIAL_CARD_DISCLOSURE } from "@/lib/plan";
import { CheckIcon } from "@/components/marketing/icons";

const POINTS = [
  "Automatic PTO accrual for every employee",
  "One-click approvals for admins",
  "A live balance employees can trust",
];

export function SidebarCta() {
  return (
    <div className="rounded-2xl border border-ink-200 bg-gradient-to-b from-brand-50/60 to-white p-6 shadow-sm">
      <p className="text-xs font-semibold tracking-wide text-brand-700 uppercase">
        Easy Time Off
      </p>
      <p className="mt-2 text-lg font-semibold text-ink-900">
        Stop tracking PTO by hand
      </p>
      <ul className="mt-4 space-y-2.5">
        {POINTS.map((point) => (
          <li key={point} className="flex items-start gap-2 text-sm text-ink-600">
            <CheckIcon className="mt-0.5 h-4 w-4 shrink-0 text-brand-600" />
            {point}
          </li>
        ))}
      </ul>
      <ButtonLink href="/signup" className="mt-5 w-full">
        Start free trial
      </ButtonLink>
      <p className="mt-3 text-center text-xs text-ink-500">
        14-day free trial, then ${SEAT_PRICE.monthly}/seat/mo. Cancel anytime.
      </p>
      <p className="mt-2 text-center text-xs text-ink-500">{TRIAL_CARD_DISCLOSURE}</p>
    </div>
  );
}
