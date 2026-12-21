-- Optional Slack/Teams incoming-webhook URLs per organization (nullable,
-- no backfill needed) and a per-policy toggle for excluding US federal
-- holidays from the request form's suggested-hours calculation.
ALTER TABLE "Organization" ADD COLUMN "slackWebhookUrl" TEXT;
ALTER TABLE "Organization" ADD COLUMN "teamsWebhookUrl" TEXT;

ALTER TABLE "PtoPolicy" ADD COLUMN "excludeUsHolidays" BOOLEAN NOT NULL DEFAULT false;
