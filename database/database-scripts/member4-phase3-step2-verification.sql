
-- ============================================================================
-- Team Algebra - Club Tracking System
-- Member 4 - Phase 3, Step 2: Foreign Key Verification
--
-- PURPOSE:
-- Verify all foreign keys belonging to the 17 Member 4 tables.
--
-- DATABASE:
-- club_tracking_member4_test
--
-- SAFETY:
-- Read-only SELECT query.
-- Does not create, modify, or delete database objects or records.
-- ============================================================================

SELECT
    src.relname AS source_table,
    con.conname AS constraint_name,

    (
        SELECT string_agg(a.attname, ', ' ORDER BY u.ord)
        FROM unnest(con.conkey) WITH ORDINALITY AS u(attnum, ord)
        JOIN pg_attribute a
          ON a.attrelid = src.oid
         AND a.attnum = u.attnum
    ) AS source_columns,

    ref.relname AS referenced_table,

    (
        SELECT string_agg(a.attname, ', ' ORDER BY u.ord)
        FROM unnest(con.confkey) WITH ORDINALITY AS u(attnum, ord)
        JOIN pg_attribute a
          ON a.attrelid = ref.oid
         AND a.attnum = u.attnum
    ) AS referenced_columns,

    CASE con.confupdtype
        WHEN 'a' THEN 'NO ACTION'
        WHEN 'r' THEN 'RESTRICT'
        WHEN 'c' THEN 'CASCADE'
        WHEN 'n' THEN 'SET NULL'
        WHEN 'd' THEN 'SET DEFAULT'
    END AS on_update,

    CASE con.confdeltype
        WHEN 'a' THEN 'NO ACTION'
        WHEN 'r' THEN 'RESTRICT'
        WHEN 'c' THEN 'CASCADE'
        WHEN 'n' THEN 'SET NULL'
        WHEN 'd' THEN 'SET DEFAULT'
    END AS on_delete,

    pg_get_constraintdef(con.oid) AS constraint_definition

FROM pg_constraint con

JOIN pg_class src
    ON src.oid = con.conrelid

JOIN pg_namespace src_ns
    ON src_ns.oid = src.relnamespace

JOIN pg_class ref
    ON ref.oid = con.confrelid

WHERE src_ns.nspname = 'public'
  AND src.relkind = 'r'
  AND con.contype = 'f'

  AND src.relname IN (
      'attendance_sessions',
      'attendance',
      'leave_requests',
      'meetings',
      'meeting_attendance',
      'meeting_minutes',
      'action_items',
      'documents',
      'announcements',
      'notifications',
      'communication',
      'feedback',
      'achievements',
      'audit_logs',
      'analytics_records',
      'activities',
      'activity_participants'
  )

ORDER BY
    source_table,
    constraint_name;


-- ============================================================================
-- Query 3B: Per-Table Index Count Summary
--
-- Expected result: 17 rows (one for each Member 4 table).
-- Expected totals: 77 indexes, 21 unique indexes, 56 non-unique indexes.
-- Read-only query. Does not modify the database.
-- ============================================================================

SELECT
    t.relname AS table_name,

    COUNT(i.indexrelid) AS total_indexes,

    COUNT(i.indexrelid) FILTER (
        WHERE i.indisprimary
    ) AS primary_key_indexes,

    COUNT(i.indexrelid) FILTER (
        WHERE i.indisunique AND NOT i.indisprimary
    ) AS unique_indexes,

    COUNT(i.indexrelid) FILTER (
        WHERE NOT i.indisunique
    ) AS non_unique_indexes

FROM pg_class t

JOIN pg_namespace n
    ON n.oid = t.relnamespace

LEFT JOIN pg_index i
    ON i.indrelid = t.oid

WHERE n.nspname = 'public'
  AND t.relkind = 'r'
  AND t.relname IN (
      'attendance_sessions',
      'attendance',
      'leave_requests',
      'meetings',
      'meeting_attendance',
      'meeting_minutes',
      'action_items',
      'documents',
      'announcements',
      'notifications',
      'communication',
      'feedback',
      'achievements',
      'audit_logs',
      'analytics_records',
      'activities',
      'activity_participants'
  )

GROUP BY t.relname
ORDER BY t.relname;


-- ============================================================================
-- Query 3C: Index Anomaly Detection
--
-- Expected result: 0 rows (no index anomalies).
-- Read-only query. Does not modify the database.
-- ============================================================================

SELECT
    t.relname AS table_name,
    i.relname AS index_name,
    am.amname AS access_method,
    ix.indisunique AS is_unique,
    ix.indisprimary AS is_primary,
    ix.indisvalid AS is_valid,
    ix.indisready AS is_ready,
    ix.indislive AS is_live,
    ix.indpred IS NOT NULL AS is_partial,
    ix.indexprs IS NOT NULL AS has_expressions,
    pg_get_indexdef(ix.indexrelid) AS index_definition

FROM pg_index ix

JOIN pg_class t
    ON t.oid = ix.indrelid

JOIN pg_class i
    ON i.oid = ix.indexrelid

JOIN pg_namespace n
    ON n.oid = t.relnamespace

JOIN pg_am am
    ON am.oid = i.relam

WHERE n.nspname = 'public'
  AND t.relkind = 'r'
  AND t.relname IN (
      'attendance_sessions',
      'attendance',
      'leave_requests',
      'meetings',
      'meeting_attendance',
      'meeting_minutes',
      'action_items',
      'documents',
      'announcements',
      'notifications',
      'communication',
      'feedback',
      'achievements',
      'audit_logs',
      'analytics_records',
      'activities',
      'activity_participants'
  )
  AND (
      NOT ix.indisvalid
      OR NOT ix.indisready
      OR NOT ix.indislive
      OR am.amname <> 'btree'
      OR ix.indpred IS NOT NULL
      OR ix.indexprs IS NOT NULL
  )

ORDER BY t.relname, i.relname;



-- ============================================================================
-- Team Algebra - Club Tracking System
-- Member 4 - Phase 3, Step 4: NOT NULL Verification
-- Query 4A: Column Nullability Details
--
-- Purpose: Display every column and its NULL / NOT NULL status
-- Read-only query. Does not modify the database.
-- ============================================================================

SELECT
    c.table_name,
    c.ordinal_position,
    c.column_name,
    c.data_type,
    c.is_nullable,
    CASE
        WHEN c.is_nullable = 'NO' THEN 'NOT NULL'
        ELSE 'NULL ALLOWED'
    END AS nullability_status,
    c.column_default,
    c.is_identity

FROM information_schema.columns c

WHERE c.table_schema = 'public'
  AND c.table_name IN (
      'attendance_sessions',
      'attendance',
      'leave_requests',
      'meetings',
      'meeting_attendance',
      'meeting_minutes',
      'action_items',
      'documents',
      'announcements',
      'notifications',
      'communication',
      'feedback',
      'achievements',
      'audit_logs',
      'analytics_records',
      'activities',
      'activity_participants'
  )

ORDER BY
    c.table_name,
    c.ordinal_position;


-- ============================================================================
-- Query 4B: Per-Table Column and Nullability Summary
-- Read-only verification.
-- Expected result: 17 rows (one per Member 4 table).
-- ============================================================================

SELECT
    table_name,
    COUNT(*) AS total_columns,
    COUNT(*) FILTER (
        WHERE is_nullable = 'NO'
    ) AS not_null_columns,
    COUNT(*) FILTER (
        WHERE is_nullable = 'YES'
    ) AS nullable_columns

FROM information_schema.columns

WHERE table_schema = 'public'
  AND table_name IN (
      'attendance_sessions',
      'attendance',
      'leave_requests',
      'meetings',
      'meeting_attendance',
      'meeting_minutes',
      'action_items',
      'documents',
      'announcements',
      'notifications',
      'communication',
      'feedback',
      'achievements',
      'audit_logs',
      'analytics_records',
      'activities',
      'activity_participants'
  )

GROUP BY table_name
ORDER BY table_name;


-- ============================================================================
-- Query 4C: NOT NULL Anomaly Detection
-- Checks whether all primary-key columns are defined as NOT NULL.
-- Read-only query. Does not modify the database.
-- Expected result: 0 rows.
-- ============================================================================

SELECT
    t.relname AS table_name,
    a.attname AS column_name,
    a.attnotnull AS is_not_null,
    pg_get_constraintdef(con.oid) AS constraint_definition

FROM pg_constraint con

JOIN pg_class t
    ON t.oid = con.conrelid

JOIN pg_namespace n
    ON n.oid = t.relnamespace

JOIN unnest(con.conkey) AS key_column(attnum)
    ON TRUE

JOIN pg_attribute a
    ON a.attrelid = t.oid
   AND a.attnum = key_column.attnum

WHERE n.nspname = 'public'
  AND t.relkind = 'r'
  AND con.contype = 'p'
  AND t.relname IN (
      'attendance_sessions',
      'attendance',
      'leave_requests',
      'meetings',
      'meeting_attendance',
      'meeting_minutes',
      'action_items',
      'documents',
      'announcements',
      'notifications',
      'communication',
      'feedback',
      'achievements',
      'audit_logs',
      'analytics_records',
      'activities',
      'activity_participants'
  )
  AND NOT a.attnotnull

ORDER BY t.relname, a.attname;



-- ============================================================================
-- Query 4D: Table-by-Table Column Inventory
-- Read-only diagnostic query.
-- Expected: 17 rows, 157 total columns.
-- ============================================================================

SELECT
    table_name,
    COUNT(*) AS total_columns,
    COUNT(*) FILTER (
        WHERE is_nullable = 'NO'
    ) AS not_null_columns,
    COUNT(*) FILTER (
        WHERE is_nullable = 'YES'
    ) AS nullable_columns

FROM information_schema.columns

WHERE table_schema = 'public'
  AND table_name IN (
      'attendance_sessions',
      'attendance',
      'leave_requests',
      'meetings',
      'meeting_attendance',
      'meeting_minutes',
      'action_items',
      'documents',
      'announcements',
      'notifications',
      'communication',
      'feedback',
      'achievements',
      'audit_logs',
      'analytics_records',
      'activities',
      'activity_participants'
  )

GROUP BY table_name
ORDER BY table_name;



-- ============================================================================
-- Query 5A: Complete Column Data Type Verification
-- Expected: 157 rows.
-- Read-only query.
-- ============================================================================

SELECT
    table_name,
    ordinal_position,
    column_name,
    data_type,
    character_maximum_length,
    numeric_precision,
    numeric_scale,
    datetime_precision,
    is_nullable
FROM information_schema.columns
WHERE table_schema = 'public'
  AND table_name IN (
      'attendance_sessions', 'attendance', 'leave_requests',
      'meetings', 'meeting_attendance', 'meeting_minutes',
      'action_items', 'documents', 'announcements', 'notifications',
      'communication', 'feedback', 'achievements', 'audit_logs',
      'analytics_records', 'activities', 'activity_participants'
  )
ORDER BY table_name, ordinal_position;



-- ============================================================================
-- Query 5B: DEFAULT Expression Verification
-- Expected: 27 rows.
-- Read-only query.
-- ============================================================================

SELECT
    table_name,
    column_name,
    data_type,
    column_default,
    is_nullable
FROM information_schema.columns
WHERE table_schema = 'public'
  AND table_name IN (
      'attendance_sessions', 'attendance', 'leave_requests',
      'meetings', 'meeting_attendance', 'meeting_minutes',
      'action_items', 'documents', 'announcements', 'notifications',
      'communication', 'feedback', 'achievements', 'audit_logs',
      'analytics_records', 'activities', 'activity_participants'
  )
  AND column_default IS NOT NULL
ORDER BY table_name, ordinal_position;



-- ============================================================================
-- Query 5C: IDENTITY Column Verification
-- Expected: 17 rows.
-- All should be INTEGER, NOT NULL, and GENERATED BY DEFAULT.
-- Read-only query.
-- ============================================================================

SELECT
    table_name,
    column_name,
    data_type,
    is_nullable,
    is_identity,
    identity_generation
FROM information_schema.columns
WHERE table_schema = 'public'
  AND table_name IN (
      'attendance_sessions', 'attendance', 'leave_requests',
      'meetings', 'meeting_attendance', 'meeting_minutes',
      'action_items', 'documents', 'announcements', 'notifications',
      'communication', 'feedback', 'achievements', 'audit_logs',
      'analytics_records', 'activities', 'activity_participants'
  )
  AND is_identity = 'YES'
ORDER BY table_name;



-- ============================================================================
-- Query 6A: Test Database Verification
-- Expected database: club_tracking_member4_test
-- ============================================================================

SELECT
    current_database() AS database_name,
    current_user AS connected_user,
    current_schema() AS current_schema,
    version() AS postgresql_version;



-- ============================================================================
-- Query 6B: Parent Table Verification
-- Expected: 3 rows, all tables exist.
-- ============================================================================

SELECT
    table_name,
    CASE
        WHEN EXISTS (
            SELECT 1
            FROM information_schema.tables t
            WHERE t.table_schema = 'public'
              AND t.table_name = expected.table_name
        )
        THEN 'EXISTS'
        ELSE 'MISSING'
    END AS table_status
FROM (
    VALUES ('users'), ('members'), ('projects')
) AS expected(table_name)
ORDER BY table_name;



-- ============================================================================
-- Query 6C: Parent Record Count Verification
-- Expected: At least 2 users and 1 member.
-- Project records are optional.
-- ============================================================================

SELECT 'users' AS table_name, COUNT(*) AS record_count
FROM public.users

UNION ALL

SELECT 'members', COUNT(*)
FROM public.members

UNION ALL

SELECT 'projects', COUNT(*)
FROM public.projects;



-- ============================================================================
-- Query 6D: Member 4 Table Record Count
-- Read-only pre-execution inspection.
-- ============================================================================

SELECT
    table_name,
    (
        xpath(
            '/row/count/text()',
            query_to_xml(
                format(
                    'SELECT COUNT(*) AS count FROM public.%I',
                    table_name
                ),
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
ORDER BY table_name;

