# Easy Time Off daily counts

Only the production server writes to eto_metrics.daily. Read the totals with a trusted database role.

```sql
select day_utc, event, source, total
from eto_metrics.daily
where day_utc >= (now() at time zone 'UTC')::date - 27
order by day_utc desc, event, source;
```

Calculator views count mounts and calculator_completed counts first interaction per mount. A download click is not proof the file was saved. Demo decisions count each approval or decline. Public events and referral labels are untrusted estimates affected by retries, bots and blocked requests.

signup_accepted counts successful auth responses with an identity, excluding invites. It does not imply email confirmation. The source is the direct signup link used. Returning users may appear as direct. The two billing events are grouped separately by plan. premium_checkout_started counts created checkout sessions. subscription_created counts processed checkout completion notifications including trials and possible webhook retries. Do not use these totals for revenue, distinct customers or user-level attribution. Reconcile payments in Stripe.

No calculator inputs or persistent user identifiers are included in the counts. Counts are best effort after the request. Watch for the fixed warning "Daily metric unavailable" if expected counts stop arriving.
