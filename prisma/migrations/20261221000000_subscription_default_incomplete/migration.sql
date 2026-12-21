-- A Subscription row is created when checkout *starts* (to remember the
-- Stripe customer id), before any payment. It must not count as paid until
-- the Stripe webhook syncs the real status, so default to INCOMPLETE.
ALTER TABLE "Subscription" ALTER COLUMN "status" SET DEFAULT 'INCOMPLETE';
