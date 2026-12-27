-- Server-only, bounded daily totals. No identifiers, calculator values or request bodies.
CREATE SCHEMA eto_metrics;
REVOKE ALL ON SCHEMA eto_metrics FROM PUBLIC, anon, authenticated;
CREATE TABLE eto_metrics.daily (
 day_utc date NOT NULL,
 event text NOT NULL,
 source text NOT NULL,
 total bigint NOT NULL DEFAULT 0,
 PRIMARY KEY (day_utc, event, source)
);
ALTER TABLE eto_metrics.daily ENABLE ROW LEVEL SECURITY;
REVOKE ALL ON eto_metrics.daily FROM PUBLIC, anon, authenticated;
