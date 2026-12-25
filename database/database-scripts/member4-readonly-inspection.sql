-- 1. Confirm database
SELECT current_database() AS database_name;

-- 2. Count all public tables
SELECT COUNT(*) AS total_tables
FROM information_schema.tables
WHERE table_schema = 'public'
  AND table_type = 'BASE TABLE';

-- 3. Check all 17 Member 4 tables
WITH expected(table_name) AS (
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
)
SELECT
    e.table_name,
    CASE
        WHEN t.table_name IS NOT NULL THEN 'EXISTS'
        ELSE 'MISSING'
    END AS status
FROM expected e
LEFT JOIN information_schema.tables t
    ON t.table_name = e.table_name
   AND t.table_schema = 'public'
   AND t.table_type = 'BASE TABLE'
ORDER BY e.table_name;