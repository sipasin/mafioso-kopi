-- ==============================================================================
-- POSTGRESQL RESTRICTED APP USER SETUP SCRIPT (LEAST PRIVILEGE)
-- ==============================================================================

-- 1. Create app user with restricted privileges
DO $$
BEGIN
    IF NOT EXISTS (SELECT FROM pg_catalog.pg_roles WHERE rolname = 'mafioso_app_user') THEN
        CREATE USER mafioso_app_user WITH PASSWORD 'StrongAppPassword123!';
    END IF;
END
$$;

-- 2. Revoke default public schema creation privileges
REVOKE CREATE ON SCHEMA public FROM PUBLIC;

-- 3. Grant connection and usage privileges
GRANT CONNECT ON DATABASE mafioso_kopi TO mafioso_app_user;
GRANT USAGE ON SCHEMA public TO mafioso_app_user;

-- 4. Grant DML (SELECT, INSERT, UPDATE, DELETE) privileges ONLY
GRANT SELECT, INSERT, UPDATE, DELETE ON ALL TABLES IN SCHEMA public TO mafioso_app_user;
GRANT USAGE, SELECT ON ALL SEQUENCES IN SCHEMA public TO mafioso_app_user;

-- 5. Set default privileges for future tables created by migrations/admin
ALTER DEFAULT PRIVILEGES IN SCHEMA public GRANT SELECT, INSERT, UPDATE, DELETE ON TABLES TO mafioso_app_user;
ALTER DEFAULT PRIVILEGES IN SCHEMA public GRANT USAGE, SELECT ON SEQUENCES TO mafioso_app_user;
