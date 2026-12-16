-- Team Algebra - Club Tracking System
-- Member 4 - Test Database Creation
-- Purpose: Creates an isolated database for Member 4 testing.
--
-- IMPORTANT:
--   * Execute only if the database does not already exist.
--   * Run this statement OUTSIDE a transaction block.
--   * Run only from a safe admin connection (e.g., postgres maintenance DB),
--     never against the main club_tracking database.
--   * After creation, connect to club_tracking_member4_test, then run:
--       1) member4-test-parents.sql
--       2) member4-tables.sql
--       3) member4-test-setup.sql (review-only; rolls back)

SELECT 'Run manually (outside transaction) only if DB is missing: CREATE DATABASE club_tracking_member4_test;' AS instruction;
-- CREATE DATABASE club_tracking_member4_test;
