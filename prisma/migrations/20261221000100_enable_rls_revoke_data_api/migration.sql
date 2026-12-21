-- Lock app tables away from Supabase's Data API (PostgREST). All app data is
-- read/written server-side through Prisma, which connects as the table owner
-- (postgres) and is not affected by RLS or by these REVOKEs. The anon key is
-- public (NEXT_PUBLIC_SUPABASE_ANON_KEY), so without this anyone could query
-- these tables directly. RLS is enabled with no policies = deny all for
-- non-owner roles.
-- Safe to run more than once. Tables that don't exist yet are skipped.

DO $$
DECLARE
  t text;
  has_roles boolean := EXISTS (SELECT 1 FROM pg_roles WHERE rolname = 'anon')
                   AND EXISTS (SELECT 1 FROM pg_roles WHERE rolname = 'authenticated');
BEGIN
  FOREACH t IN ARRAY ARRAY[
    'User', 'Organization', 'OrganizationMember', 'Invite', 'PtoPolicy',
    'PtoBucket', 'PtoTransaction', 'TimeOffRequest', 'Subscription', '_prisma_migrations'
  ] LOOP
    IF to_regclass(format('public.%I', t)) IS NOT NULL THEN
      EXECUTE format('ALTER TABLE public.%I ENABLE ROW LEVEL SECURITY', t);
      -- The anon/authenticated roles only exist on Supabase; skip on plain Postgres
      -- (e.g. a local shadow database) so the migration still applies there.
      IF has_roles THEN
        EXECUTE format('REVOKE ALL ON TABLE public.%I FROM anon, authenticated', t);
      END IF;
    END IF;
  END LOOP;

  -- Tables created by future migrations (run as this same role) should not
  -- be auto-granted to the Data API roles either.
  IF has_roles THEN
    ALTER DEFAULT PRIVILEGES IN SCHEMA public REVOKE ALL ON TABLES FROM anon, authenticated;
    ALTER DEFAULT PRIVILEGES IN SCHEMA public REVOKE ALL ON SEQUENCES FROM anon, authenticated;
  END IF;
END
$$;

-- Report: every table in public and whether RLS is on.
SELECT c.relname AS table_name, c.relrowsecurity AS rls_on
FROM pg_class c JOIN pg_namespace n ON n.oid = c.relnamespace
WHERE n.nspname = 'public' AND c.relkind = 'r'
ORDER BY 1;
