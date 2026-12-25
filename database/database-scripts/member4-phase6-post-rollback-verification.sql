-- ============================================================================
-- Team Algebra - Club Tracking System
-- Member 4 - Phase 6, Task 6.11: Post-Rollback Verification (READ-ONLY)
--
-- PURPOSE:
--   Verify database identity, unchanged structural baseline, parent record
--   counts, and Member 4 table record counts after Task 6.10 ROLLBACK.
--
-- DATABASE:
--   club_tracking_member4_test
--
-- SAFETY:
--   * Strictly READ-ONLY SELECT / catalog queries only.
--   * Contains NO DDL and NO DML.
--   * Compare Data Check results against your pre-test snapshot.
--   * Note: PostgreSQL identity sequences may advance even after ROLLBACK;
--     that is expected PostgreSQL behavior.
-- ============================================================================


-- ============================================================================
-- SECTION A: DATABASE IDENTITY CHECK
-- Expected: database_name = 'club_tracking_member4_test'
-- ============================================================================

SELECT
    current_database() AS database_name,
    current_user AS connected_user,
    current_schema() AS current_schema,
    version() AS postgresql_version;


-- ============================================================================
-- SECTION B: STRUCTURAL CHECKS (Baseline: 17 tables, 17 PK, 33 FK,
--            11 CHECK, 4 UNIQUE, 77 indexes, 157 cols [94 NN / 63 NULL],
--            27 defaults, 17 identity columns)
-- ============================================================================

-- B1. Consolidated structural baseline summary (expected: 1 row matching baseline)
SELECT
    (
        SELECT COUNT(*)
        FROM information_schema.tables
        WHERE table_schema = 'public'
          AND table_type = 'BASE TABLE'
          AND table_name IN (
              'attendance_sessions', 'attendance', 'leave_requests',
              'meetings', 'meeting_attendance', 'meeting_minutes',
              'action_items', 'documents', 'announcements', 'notifications',
              'communication', 'feedback', 'achievements', 'audit_logs',
              'analytics_records', 'activities', 'activity_participants'
          )
    ) AS member4_tables,
    (
        SELECT COUNT(*)
        FROM pg_constraint con
        JOIN pg_class rel ON rel.oid = con.conrelid
        JOIN pg_namespace ns ON ns.oid = rel.relnamespace
        WHERE ns.nspname = 'public'
          AND rel.relkind = 'r'
          AND con.contype = 'p'
          AND rel.relname IN (
              'attendance_sessions', 'attendance', 'leave_requests',
              'meetings', 'meeting_attendance', 'meeting_minutes',
              'action_items', 'documents', 'announcements', 'notifications',
              'communication', 'feedback', 'achievements', 'audit_logs',
              'analytics_records', 'activities', 'activity_participants'
          )
    ) AS primary_keys,
    (
        SELECT COUNT(*)
        FROM pg_constraint con
        JOIN pg_class rel ON rel.oid = con.conrelid
        JOIN pg_namespace ns ON ns.oid = rel.relnamespace
        WHERE ns.nspname = 'public'
          AND rel.relkind = 'r'
          AND con.contype = 'f'
          AND rel.relname IN (
              'attendance_sessions', 'attendance', 'leave_requests',
              'meetings', 'meeting_attendance', 'meeting_minutes',
              'action_items', 'documents', 'announcements', 'notifications',
              'communication', 'feedback', 'achievements', 'audit_logs',
              'analytics_records', 'activities', 'activity_participants'
          )
    ) AS foreign_keys,
    (
        SELECT COUNT(*)
        FROM pg_constraint con
        JOIN pg_class rel ON rel.oid = con.conrelid
        JOIN pg_namespace ns ON ns.oid = rel.relnamespace
        WHERE ns.nspname = 'public'
          AND rel.relkind = 'r'
          AND con.contype = 'c'
          AND rel.relname IN (
              'attendance_sessions', 'attendance', 'leave_requests',
              'meetings', 'meeting_attendance', 'meeting_minutes',
              'action_items', 'documents', 'announcements', 'notifications',
              'communication', 'feedback', 'achievements', 'audit_logs',
              'analytics_records', 'activities', 'activity_participants'
          )
    ) AS check_constraints,
    (
        SELECT COUNT(*)
        FROM pg_constraint con
        JOIN pg_class rel ON rel.oid = con.conrelid
        JOIN pg_namespace ns ON ns.oid = rel.relnamespace
        WHERE ns.nspname = 'public'
          AND rel.relkind = 'r'
          AND con.contype = 'u'
          AND rel.relname IN (
              'attendance_sessions', 'attendance', 'leave_requests',
              'meetings', 'meeting_attendance', 'meeting_minutes',
              'action_items', 'documents', 'announcements', 'notifications',
              'communication', 'feedback', 'achievements', 'audit_logs',
              'analytics_records', 'activities', 'activity_participants'
          )
    ) AS unique_constraints,
    (
        SELECT COUNT(*)
        FROM pg_index ix
        JOIN pg_class rel ON rel.oid = ix.indrelid
        JOIN pg_namespace ns ON ns.oid = rel.relnamespace
        WHERE ns.nspname = 'public'
          AND rel.relkind = 'r'
          AND rel.relname IN (
              'attendance_sessions', 'attendance', 'leave_requests',
              'meetings', 'meeting_attendance', 'meeting_minutes',
              'action_items', 'documents', 'announcements', 'notifications',
              'communication', 'feedback', 'achievements', 'audit_logs',
              'analytics_records', 'activities', 'activity_participants'
          )
    ) AS total_indexes,
    (
        SELECT COUNT(*)
        FROM information_schema.columns
        WHERE table_schema = 'public'
          AND table_name IN (
              'attendance_sessions', 'attendance', 'leave_requests',
              'meetings', 'meeting_attendance', 'meeting_minutes',
              'action_items', 'documents', 'announcements', 'notifications',
              'communication', 'feedback', 'achievements', 'audit_logs',
              'analytics_records', 'activities', 'activity_participants'
          )
    ) AS total_columns,
    (
        SELECT COUNT(*)
        FROM information_schema.columns
        WHERE table_schema = 'public'
          AND is_nullable = 'NO'
          AND table_name IN (
              'attendance_sessions', 'attendance', 'leave_requests',
              'meetings', 'meeting_attendance', 'meeting_minutes',
              'action_items', 'documents', 'announcements', 'notifications',
              'communication', 'feedback', 'achievements', 'audit_logs',
              'analytics_records', 'activities', 'activity_participants'
          )
    ) AS not_null_columns,
    (
        SELECT COUNT(*)
        FROM information_schema.columns
        WHERE table_schema = 'public'
          AND is_nullable = 'YES'
          AND table_name IN (
              'attendance_sessions', 'attendance', 'leave_requests',
              'meetings', 'meeting_attendance', 'meeting_minutes',
              'action_items', 'documents', 'announcements', 'notifications',
              'communication', 'feedback', 'achievements', 'audit_logs',
              'analytics_records', 'activities', 'activity_participants'
          )
    ) AS nullable_columns,
    (
        SELECT COUNT(*)
        FROM information_schema.columns
        WHERE table_schema = 'public'
          AND column_default IS NOT NULL
          AND table_name IN (
              'attendance_sessions', 'attendance', 'leave_requests',
              'meetings', 'meeting_attendance', 'meeting_minutes',
              'action_items', 'documents', 'announcements', 'notifications',
              'communication', 'feedback', 'achievements', 'audit_logs',
              'analytics_records', 'activities', 'activity_participants'
          )
    ) AS column_defaults,
    (
        SELECT COUNT(*)
        FROM information_schema.columns
        WHERE table_schema = 'public'
          AND is_identity = 'YES'
          AND table_name IN (
              'attendance_sessions', 'attendance', 'leave_requests',
              'meetings', 'meeting_attendance', 'meeting_minutes',
              'action_items', 'documents', 'announcements', 'notifications',
              'communication', 'feedback', 'achievements', 'audit_logs',
              'analytics_records', 'activities', 'activity_participants'
          )
    ) AS identity_columns;


-- B2. Verify all 17 Member 4 tables exist individually (expected: 17 rows, all EXISTS)
SELECT
    expected.table_name,
    CASE
        WHEN EXISTS (
            SELECT 1
            FROM information_schema.tables t
            WHERE t.table_schema = 'public'
              AND t.table_type = 'BASE TABLE'
              AND t.table_name = expected.table_name
        )
        THEN 'EXISTS'
        ELSE 'MISSING'
    END AS table_status
FROM (
    VALUES
        ('attendance_sessions'),
        ('attendance'),
        ('leave_requests'),
        ('meetings'),
        ('meeting_attendance'),
        ('meeting_minutes'),
        ('action_items'),
        ('documents'),
        ('announcements'),
        ('notifications'),
        ('communication'),
        ('feedback'),
        ('achievements'),
        ('audit_logs'),
        ('analytics_records'),
        ('activities'),
        ('activity_participants')
) AS expected(table_name)
ORDER BY expected.table_name;


-- B3. Verify no invalid, unready, or non-live indexes exist (expected: 0 rows)
SELECT
    t.relname AS table_name,
    i.relname AS index_name,
    ix.indisvalid AS is_valid,
    ix.indisready AS is_ready,
    ix.indislive AS is_live,
    pg_get_indexdef(ix.indexrelid) AS index_definition
FROM pg_index ix
JOIN pg_class t ON t.oid = ix.indrelid
JOIN pg_class i ON i.oid = ix.indexrelid
JOIN pg_namespace n ON n.oid = t.relnamespace
WHERE n.nspname = 'public'
  AND t.relkind = 'r'
  AND t.relname IN (
      'attendance_sessions', 'attendance', 'leave_requests',
      'meetings', 'meeting_attendance', 'meeting_minutes',
      'action_items', 'documents', 'announcements', 'notifications',
      'communication', 'feedback', 'achievements', 'audit_logs',
      'analytics_records', 'activities', 'activity_participants'
  )
  AND (
      NOT ix.indisvalid
      OR NOT ix.indisready
      OR NOT ix.indislive
  )
ORDER BY t.relname, i.relname;


-- ============================================================================
-- SECTION C: DATA CHECKS (Compare against pre-test snapshot)
-- ============================================================================

-- C1. Parent table record counts (must be unchanged from pre-test snapshot)
SELECT 'users' AS table_name, COUNT(*) AS record_count
FROM public.users
UNION ALL
SELECT 'members', COUNT(*)
FROM public.members
UNION ALL
SELECT 'projects', COUNT(*)
FROM public.projects
ORDER BY table_name;


-- C2. Member 4 table record counts (must match pre-test snapshot;
--     no test rows retained after ROLLBACK)
SELECT
    tables_to_check.table_name,
    (
        xpath(
            '/row/count/text()',
            query_to_xml(
                format('SELECT COUNT(*) AS count FROM public.%I', tables_to_check.table_name),
                false,
                true,
                ''
            )
        )
    )[1]::text::integer AS record_count
FROM (
    VALUES
        ('attendance_sessions'),
        ('attendance'),
        ('leave_requests'),
        ('meetings'),
        ('meeting_attendance'),
        ('meeting_minutes'),
        ('action_items'),
        ('documents'),
        ('announcements'),
        ('notifications'),
        ('communication'),
        ('feedback'),
        ('achievements'),
        ('audit_logs'),
        ('analytics_records'),
        ('activities'),
        ('activity_participants')
) AS tables_to_check(table_name)
ORDER BY tables_to_check.table_name;


-- C3. Rollback evidence: check for any persisted harness test tag ('M4_TEST_%')
--     from member4-test-setup.sql (expected: 15 rows, all matching_test_rows = 0).
SELECT 'attendance_sessions' AS table_name, COUNT(*) AS matching_test_rows
FROM public.attendance_sessions WHERE session_title LIKE 'M4_TEST_%'
UNION ALL
SELECT 'attendance', COUNT(*)
FROM public.attendance WHERE notes LIKE 'M4_TEST_%'
UNION ALL
SELECT 'leave_requests', COUNT(*)
FROM public.leave_requests WHERE leave_reason LIKE 'M4_TEST_%'
UNION ALL
SELECT 'meetings', COUNT(*)
FROM public.meetings WHERE meeting_title LIKE 'M4_TEST_%'
UNION ALL
SELECT 'meeting_minutes', COUNT(*)
FROM public.meeting_minutes WHERE content LIKE 'M4_TEST_%'
UNION ALL
SELECT 'action_items', COUNT(*)
FROM public.action_items WHERE description LIKE 'M4_TEST_%'
UNION ALL
SELECT 'documents', COUNT(*)
FROM public.documents WHERE title LIKE 'M4_TEST_%'
UNION ALL
SELECT 'announcements', COUNT(*)
FROM public.announcements WHERE title LIKE 'M4_TEST_%'
UNION ALL
SELECT 'notifications', COUNT(*)
FROM public.notifications WHERE title LIKE 'M4_TEST_%'
UNION ALL
SELECT 'communication', COUNT(*)
FROM public.communication WHERE content LIKE 'M4_TEST_%'
UNION ALL
SELECT 'feedback', COUNT(*)
FROM public.feedback WHERE comments LIKE 'M4_TEST_%'
UNION ALL
SELECT 'achievements', COUNT(*)
FROM public.achievements WHERE title LIKE 'M4_TEST_%'
UNION ALL
SELECT 'audit_logs', COUNT(*)
FROM public.audit_logs WHERE details LIKE 'M4_TEST_%'
UNION ALL
SELECT 'analytics_records', COUNT(*)
FROM public.analytics_records WHERE metric_name LIKE 'M4_TEST_%'
UNION ALL
SELECT 'activities', COUNT(*)
FROM public.activities WHERE activity_name LIKE 'M4_TEST_%'
ORDER BY table_name;


-- C4. Confirm temporary harness context table does not persist after transaction end
--     (expected: temp_table_exists = false)
SELECT (to_regclass('pg_temp.m4_test_context') IS NOT NULL) AS temp_table_exists;
