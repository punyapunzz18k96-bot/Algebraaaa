-- ============================================================================
6cc5ac5 (Update frontend and database scripts)
-- Team Algebra - Club Tracking System
-- Member 4 - Attendance Management and Club Activities
-- FILE: member4-test-setup.sql
--
-- PURPOSE:
--   Insert temporary sample records into all 17 Member-4 tables.
--   Verify inserted records and whole-table invariants, then ROLLBACK.
--
-- DATABASE:
--   club_tracking_member4_test ONLY.
--
-- PREREQUISITES:
--   1. Run in isolated club_tracking_member4_test database.
--   2. Run member4-test-parents.sql (or full parent schema) first.
--   3. Run member4-tables.sql first.
--   4. At least 1 member and 2 distinct users must exist.
6cc5ac5 (Update frontend and database scripts)
-- ============================================================================

BEGIN;

-- STEP 1: Verify target test database
DO $$
BEGIN
    IF current_database() <> 'club_tracking_member4_test' THEN
        RAISE EXCEPTION
            'TEST STOPPED: Run this script only in club_tracking_member4_test. Current database: %',
            current_database();
    END IF;
END;
$$;

-- STEP 2: Temporary test context
CREATE TEMP TABLE m4_test_context (
    test_tag       TEXT NOT NULL,
    member_id      INTEGER NOT NULL,
    user_id        INTEGER NOT NULL,
    second_user_id INTEGER NOT NULL,
    project_id     INTEGER,
    session_id     INTEGER,
    meeting_id     INTEGER,
    activity_id    INTEGER
) ON COMMIT DROP;

-- STEP 3: Validate parent records
DO $$
BEGIN
    IF to_regclass('public.members') IS NULL
        OR to_regclass('public.users') IS NULL
        OR to_regclass('public.projects') IS NULL
        OR to_regclass('public.attendance') IS NULL
        OR to_regclass('public.leave_requests') IS NULL
        OR to_regclass('public.meetings') IS NULL
        OR to_regclass('public.meeting_attendees') IS NULL
        OR to_regclass('public.meeting_minutes') IS NULL
        OR to_regclass('public.meeting_action_items') IS NULL
        OR to_regclass('public.documents') IS NULL
        OR to_regclass('public.notifications') IS NULL
        OR to_regclass('public.messages') IS NULL
        OR to_regclass('public.activities') IS NULL
        OR to_regclass('public.activity_participants') IS NULL
    THEN
        RAISE EXCEPTION
            'TEST STOPPED: Required parent and/or Member 4 tables are missing. Run member4-test-parents.sql then member4-tables.sql in club_tracking_member4_test.';
    END IF;

    IF NOT EXISTS (SELECT 1 FROM members) THEN
        RAISE EXCEPTION 'TEST STOPPED: members table has no parent records.';
    END IF;

    IF (SELECT COUNT(*) FROM users) < 2 THEN
        RAISE EXCEPTION 'TEST STOPPED: At least TWO users are required for communication testing.';
    END IF;
END;
$$;

INSERT INTO m4_test_context (
    test_tag,
    member_id,
    user_id,
    second_user_id,
    project_id
)
SELECT
    'M4_TEST_' || txid_current()::TEXT || '_' || pg_backend_pid()::TEXT,
    (SELECT member_id FROM members ORDER BY member_id LIMIT 1),
    (SELECT user_id FROM users ORDER BY user_id LIMIT 1),
    (SELECT user_id FROM users ORDER BY user_id LIMIT 1 OFFSET 1),
    (SELECT project_id FROM projects ORDER BY project_id LIMIT 1);

-- STEP 4: ATTENDANCE SESSIONS & ATTENDANCE
WITH inserted_session AS (
    INSERT INTO attendance_sessions (
        session_title,
        session_date,
        start_time,
        end_time,
        session_type,
        location,
        description,
        created_by
    )
    SELECT
        test_tag || '_SESSION',
        DATE '2096-12-04',
        TIME '09:00',
        TIME '10:00',
        'daily',
        'Main Lab',
        'Sample attendance session',
        user_id
    FROM m4_test_context
    RETURNING session_id, session_title
)
UPDATE m4_test_context
SET session_id = inserted_session.session_id
FROM inserted_session
WHERE m4_test_context.test_tag || '_SESSION' = inserted_session.session_title;

INSERT INTO attendance (
    member_id,
    session_id,
    attendance_status,
    marked_at,
    marked_by,
    check_in_at,
    notes
)
SELECT
    member_id,
    session_id,
    'Present',
    TIMESTAMPTZ '2096-12-04 09:05:00+00',
    user_id,
6cc5ac5 (Update frontend and database scripts)
    TIMESTAMPTZ '2096-12-04 09:00:00+00',
    test_tag || '_ATTENDANCE'
FROM m4_test_context;

-- STEP 5: LEAVE REQUESTS
INSERT INTO leave_requests (
    member_id,
    leave_type,
    leave_reason,
    start_date,
    end_date,
    approval_status,
    approved_by,
    reviewed_at,
    review_remarks
)
SELECT
    member_id,
    'academic',
    test_tag || '_LEAVE_REQUEST',
6cc5ac5 (Update frontend and database scripts)
    DATE '2096-12-10',
    DATE '2096-12-11',
    'approved',
    user_id,
    TIMESTAMPTZ '2096-12-09 15:00:00+00',
    'Approved for exam schedule'
FROM m4_test_context;

-- STEP 6: MEETINGS, MEETING_ATTENDANCE, MEETING_MINUTES, ACTION_ITEMS
WITH inserted_meeting AS (
    INSERT INTO meetings (
        meeting_title,
        description,
        meeting_date,
        start_time,
        end_time,
        location,
        meeting_link,
        created_by,
        meeting_status
    )
    SELECT
        test_tag || '_MEETING',
        'Database integration review',
        DATE '2096-12-04',
        TIME '10:00',
        TIME '11:00',
        'Room 204',
        'https://example.invalid/meet/1',
        user_id,
        'scheduled'
    FROM m4_test_context
    RETURNING meeting_id, meeting_title
)
UPDATE m4_test_context
SET meeting_id = inserted_meeting.meeting_id
FROM inserted_meeting
WHERE m4_test_context.test_tag || '_MEETING' = inserted_meeting.meeting_title;

INSERT INTO meeting_attendance (
    meeting_id,
    member_id,
    attendance_status,
    marked_at,
    marked_by,
    notes
)
SELECT
    meeting_id,
    member_id,
    'Present',
    TIMESTAMPTZ '2096-12-04 10:02:00+00',
    user_id,
    'On time'
6cc5ac5 (Update frontend and database scripts)
FROM m4_test_context;

INSERT INTO meeting_minutes (
    meeting_id,
    content,
    created_by
)
SELECT
    meeting_id,
    test_tag || '_MEETING_MINUTES',
    user_id
FROM m4_test_context;

INSERT INTO action_items (
    meeting_id,
    title,
    description,
    assigned_to_member_id,
    due_date,
    status,
    created_by
)
SELECT
    meeting_id,
    'Review ERD',
    test_tag || '_ACTION_ITEM',
    member_id,
    DATE '2096-12-06',
    'open',
    user_id
FROM m4_test_context;

-- STEP 7: DOCUMENTS (general club / project / meeting reference)
INSERT INTO documents (
    title,
    description,
    file_name,
    file_location,
    file_type,
    uploaded_by,
    project_id,
    meeting_id,
6cc5ac5 (Update frontend and database scripts)
    'active'
FROM m4_test_context;

-- STEP 8: ANNOUNCEMENTS, NOTIFICATIONS, COMMUNICATION
INSERT INTO announcements (
    title,
    content,
    created_by,
    target_audience,
    project_id,
    is_pinned,
    announcement_status
)
SELECT
    test_tag || '_ANNOUNCEMENT',
    'Club weekly schedule announcement',
    user_id,
    'all',
    project_id,
    TRUE,
    'published'
FROM m4_test_context;

INSERT INTO notifications (
    recipient_user_id,
    title,
    message,
    notification_type,
    reference_type,
    reference_id,
    is_read
6cc5ac5 (Update frontend and database scripts)
)
SELECT
    second_user_id,
    test_tag || '_NOTIFICATION',
    'Temporary Member-4 test notification',
    'meeting',
    'meetings',
    meeting_id,
    FALSE
6cc5ac5 (Update frontend and database scripts)
FROM m4_test_context;

INSERT INTO communication (
    sender_id,
    receiver_id,
    subject,
    content,
    is_read,
    read_at
)
SELECT
    user_id,
    second_user_id,
    'Test Subject',
    test_tag || '_COMMUNICATION',
    FALSE
6cc5ac5 (Update frontend and database scripts)
FROM m4_test_context
WHERE user_id <> second_user_id;

-- STEP 9: SUPPORTING MODULES (FEEDBACK, ACHIEVEMENTS, AUDIT_LOGS, ANALYTICS_RECORDS, ACTIVITIES)
INSERT INTO feedback (
    submitted_by_user_id,
    target_type,
    target_id,
    category,
    rating,
    comments,
    status
)
SELECT
    second_user_id,
    'meeting',
    meeting_id,
    'session_quality',
    5,
    test_tag || '_FEEDBACK',
    'submitted'
FROM m4_test_context;

INSERT INTO achievements (
    member_id,
    title,
    description,
    achievement_type,
    awarded_by,
    project_id
)
SELECT
    member_id,
    test_tag || '_ACHIEVEMENT',
    'Consistent attendance milestone',
    'badge',
    user_id,
    project_id
FROM m4_test_context;

INSERT INTO audit_logs (
    actor_user_id,
    action,
    entity_type,
    entity_id,
    old_values,
    new_values,
    details
)
SELECT
    user_id,
    'MARK_ATTENDANCE',
    'attendance_sessions',
    session_id,
    '{"status": null}'::JSONB,
    '{"status": "Present"}'::JSONB,
    test_tag || '_AUDIT_LOG'
FROM m4_test_context;

INSERT INTO analytics_records (
    metric_name,
    metric_scope,
    scope_id,
    period_start,
    period_end,
    metric_value,
    metadata,
    generated_by
)
SELECT
    test_tag || '_METRIC',
    'club',
    NULL,
    DATE '2096-12-01',
    DATE '2096-12-31',
    95.5000,
    '{"present": 19, "total": 20}'::JSONB,
    user_id
FROM m4_test_context;

WITH inserted_activity AS (
    INSERT INTO activities (
        activity_name,
        description,
        activity_date,
        start_time,
        end_time,
        location,
        created_by,
        activity_status
    )
    SELECT
        test_tag || '_ACTIVITY',
        'Sample club workshop',
        DATE '2096-12-04',
        TIME '14:00',
        TIME '16:00',
        'Auditorium',
        user_id,
        'scheduled'
    FROM m4_test_context
    RETURNING activity_id, activity_name
)
UPDATE m4_test_context
SET activity_id = inserted_activity.activity_id
FROM inserted_activity
WHERE m4_test_context.test_tag || '_ACTIVITY' = inserted_activity.activity_name;

INSERT INTO activity_participants (
    activity_id,
    member_id,
    participation_details
)
SELECT
    activity_id,
    member_id,
    'Registered participant'
6cc5ac5 (Update frontend and database scripts)
FROM m4_test_context;

-- STEP 10: VERIFY TEST RECORDS (expected: 1 per table across all 17 tables)
SELECT 'attendance_sessions' AS table_name, COUNT(*) AS test_records
FROM attendance_sessions s JOIN m4_test_context c ON s.session_id = c.session_id
WHERE s.session_title = c.test_tag || '_SESSION'

UNION ALL SELECT 'attendance', COUNT(*)
FROM attendance a JOIN m4_test_context c ON a.session_id = c.session_id AND a.member_id = c.member_id
WHERE a.notes = c.test_tag || '_ATTENDANCE'

UNION ALL SELECT 'leave_requests', COUNT(*)
FROM leave_requests l JOIN m4_test_context c ON l.member_id = c.member_id
WHERE l.leave_reason = c.test_tag || '_LEAVE_REQUEST'

UNION ALL SELECT 'meetings', COUNT(*)
FROM meetings m JOIN m4_test_context c ON m.meeting_id = c.meeting_id
WHERE m.meeting_title = c.test_tag || '_MEETING'

UNION ALL SELECT 'meeting_attendance', COUNT(*)
FROM meeting_attendance ma JOIN m4_test_context c ON ma.meeting_id = c.meeting_id AND ma.member_id = c.member_id

UNION ALL SELECT 'meeting_minutes', COUNT(*)
FROM meeting_minutes mm JOIN m4_test_context c ON mm.meeting_id = c.meeting_id
WHERE mm.content = c.test_tag || '_MEETING_MINUTES'

UNION ALL SELECT 'action_items', COUNT(*)
FROM action_items ai JOIN m4_test_context c ON ai.meeting_id = c.meeting_id
WHERE ai.description = c.test_tag || '_ACTION_ITEM'

UNION ALL SELECT 'documents', COUNT(*)
FROM documents d JOIN m4_test_context c ON d.title = c.test_tag || '_DOCUMENT'

UNION ALL SELECT 'announcements', COUNT(*)
FROM announcements an JOIN m4_test_context c ON an.title = c.test_tag || '_ANNOUNCEMENT'

UNION ALL SELECT 'notifications', COUNT(*)
FROM notifications n JOIN m4_test_context c ON n.title = c.test_tag || '_NOTIFICATION'

UNION ALL SELECT 'communication', COUNT(*)
FROM communication msg JOIN m4_test_context c ON msg.sender_id = c.user_id AND msg.receiver_id = c.second_user_id
WHERE msg.content = c.test_tag || '_COMMUNICATION'

UNION ALL SELECT 'feedback', COUNT(*)
FROM feedback f JOIN m4_test_context c ON f.submitted_by_user_id = c.second_user_id
WHERE f.comments = c.test_tag || '_FEEDBACK'

UNION ALL SELECT 'achievements', COUNT(*)
FROM achievements ach JOIN m4_test_context c ON ach.member_id = c.member_id
WHERE ach.title = c.test_tag || '_ACHIEVEMENT'

UNION ALL SELECT 'audit_logs', COUNT(*)
FROM audit_logs al JOIN m4_test_context c ON al.actor_user_id = c.user_id
WHERE al.details = c.test_tag || '_AUDIT_LOG'

UNION ALL SELECT 'analytics_records', COUNT(*)
FROM analytics_records ar JOIN m4_test_context c ON ar.metric_name = c.test_tag || '_METRIC'

UNION ALL SELECT 'activities', COUNT(*)
FROM activities a JOIN m4_test_context c ON a.activity_id = c.activity_id
WHERE a.activity_name = c.test_tag || '_ACTIVITY'

UNION ALL SELECT 'activity_participants', COUNT(*)
FROM activity_participants ap JOIN m4_test_context c ON ap.activity_id = c.activity_id AND ap.member_id = c.member_id;

-- STEP 11: WHOLE-TABLE DIAGNOSTIC CHECKS (expected: 0 rows each)
SELECT member_id, session_id, COUNT(*) AS duplicate_count
FROM attendance
GROUP BY member_id, session_id
HAVING COUNT(*) > 1;

SELECT meeting_id, member_id, COUNT(*) AS duplicate_count
FROM meeting_attendance
GROUP BY meeting_id, member_id
HAVING COUNT(*) > 1;

SELECT activity_id, member_id, COUNT(*) AS duplicate_count
FROM activity_participants
GROUP BY activity_id, member_id
HAVING COUNT(*) > 1;

SELECT leave_id
FROM leave_requests
WHERE end_date < start_date;

SELECT attendance_id
FROM attendance
WHERE check_out_at IS NOT NULL
  AND check_in_at IS NOT NULL
  AND check_out_at <= check_in_at;


-- Leave review state inconsistencies

SELECT leave_id, approval_status, reviewed_by, reviewed_at
FROM leave_requests
WHERE (approval_status = 'pending' AND (reviewed_by IS NOT NULL OR reviewed_at IS NOT NULL))
   OR (approval_status IN ('approved', 'rejected') AND (reviewed_by IS NULL OR reviewed_at IS NULL));


-- Read-state inconsistencies

SELECT notification_id AS record_id, 'notification' AS source
FROM notifications
WHERE (is_read = FALSE AND read_at IS NOT NULL)
   OR (is_read = TRUE AND read_at IS NULL)
UNION ALL
SELECT message_id, 'message'
FROM messages
WHERE (is_read = FALSE AND read_at IS NOT NULL)
   OR (is_read = TRUE AND read_at IS NULL);


-- Self-messages (should be impossible)

SELECT message_id, sender_id, receiver_id
FROM messages
WHERE sender_id = receiver_id;


-- Blank required text fields

SELECT attendance_id AS record_id, 'attendance.notes' AS field
FROM attendance
WHERE notes IS NOT NULL AND btrim(notes) = ''
UNION ALL
SELECT leave_id, 'leave_requests.reason' FROM leave_requests WHERE btrim(reason) = ''
UNION ALL
SELECT meeting_id, 'meetings.meeting_title' FROM meetings WHERE btrim(meeting_title) = ''
UNION ALL
SELECT message_id, 'messages.content' FROM messages WHERE btrim(content) = '';

SELECT feedback_id
FROM feedback
WHERE rating IS NOT NULL AND (rating < 1 OR rating > 5);

SELECT analytics_record_id
FROM analytics_records
WHERE period_end < period_start;
6cc5ac5 (Update frontend and database scripts)

-- STEP 12: ROLLBACK ALL TEST RECORDS
ROLLBACK;
