-- Add a per-organization secret token for the read-only team calendar
-- iCal feed. Existing rows are backfilled with a random value (using
-- Postgres's built-in gen_random_uuid(), no extension required) before the
-- column is made NOT NULL/UNIQUE, so this is safe to run against a table
-- that already has data.
ALTER TABLE "Organization" ADD COLUMN "calendarToken" TEXT;

UPDATE "Organization"
SET "calendarToken" = replace(gen_random_uuid()::text, '-', '')
WHERE "calendarToken" IS NULL;

ALTER TABLE "Organization" ALTER COLUMN "calendarToken" SET NOT NULL;

CREATE UNIQUE INDEX "Organization_calendarToken_key" ON "Organization"("calendarToken");
