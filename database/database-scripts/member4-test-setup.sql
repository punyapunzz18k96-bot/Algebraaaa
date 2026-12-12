
-- ============================================================================
-- Team Algebra - Club Tracking System
-- Member 4 - Attendance Management and Club Activities
-- FILE: member4-test-setup.sql
--
-- STATUS:
--   REVIEW-ONLY TEST HARNESS.
--   NOT APPROVED FOR PRODUCTION.
--   NOT EXECUTED.
--
-- PURPOSE:
--   Insert temporary sample records into all 11 Member-4 tables.
--   Verify the inserted records and roll back all table changes.
--
-- DATABASE:
--   club_tracking_member4_test ONLY.
--
-- IMPORTANT:
--   1. Run only in the isolated Member-4 test database.
--   2. Run member4-tables.sql first.
--   3. Required parent tables must already exist:
--        members(member_id)
--        users(user_id)
--        projects(project_id)
--   4. At least one member and TWO different users are required.
--   5. Proposed status values and column definitions still require
--      confirmation against the final approved schema.
--   6. No parent tables are created or modified.
--   7. No DROP, TRUNCATE, ALTER, or DELETE operations.
--   8. All inserted table rows are rolled back.
--   9. PostgreSQL identity sequences may still advance after rollback.
-- ============================================================================


-- ============================================================================
-- STEP 1: BEGIN TRANSACTION AND VERIFY DATABASE
-- ============================================================================

BEGIN;

-- Safety check: stop if connected to the wrong database.

DO $$
BEGIN
    IF current_database() <> 'club_tracking_member4_test' THEN
        RAISE EXCEPTION
            'TEST STOPPED: Run this script only in club_tracking_member4_test. Current database: %',
            current_database();
    END IF;
END;
$$;


-- ============================================================================
-- STEP 2: CREATE TEMPORARY TEST CONTEXT
-- ============================================================================

CREATE TEMP TABLE m4_test_context (
    test_tag TEXT NOT NULL,
    member_id INTEGER NOT NULL,
    user_id INTEGER NOT NULL,
    second_user_id INTEGER NOT NULL,
    meeting_id INTEGER,
    activity_id INTEGER
) ON COMMIT DROP;


-- ============================================================================
-- STEP 3: VALIDATE PARENT RECORDS
-- ============================================================================

DO $$
BEGIN
    IF NOT EXISTS (SELECT 1 FROM members) THEN
        RAISE EXCEPTION
            'TEST STOPPED: members table has no parent records.';
    END IF;

    IF (SELECT COUNT(*) FROM users) < 2 THEN
        RAISE EXCEPTION
            'TEST STOPPED: At least TWO users are required for message testing.';
    END IF;

    IF NOT EXISTS (SELECT 1 FROM projects) THEN
        RAISE NOTICE
            'No project records found. Document project_id will remain NULL.';
    END IF;
END;
$$;


-- Select one existing member and two distinct existing users.
-- A unique test tag identifies records created by this transaction.

INSERT INTO m4_test_context (
    test_tag,
    member_id,
    user_id,
    second_user_id
)
SELECT
    'M4_TEST_' || txid_current()::TEXT || '_' || pg_backend_pid()::TEXT,
    (SELECT member_id FROM members ORDER BY member_id LIMIT 1),
    (SELECT user_id FROM users ORDER BY user_id LIMIT 1),
    (SELECT user_id FROM users ORDER BY user_id LIMIT 1 OFFSET 1);


-- ============================================================================
-- STEP 4: ATTENDANCE
-- ============================================================================

-- Use a dedicated test date.
-- Stop if the selected member already has attendance on that date.

DO $$
DECLARE
    selected_member_id INTEGER;
BEGIN
    SELECT member_id
    INTO selected_member_id
    FROM m4_test_context;

    IF EXISTS (
        SELECT 1
        FROM attendance
        WHERE member_id = selected_member_id
          AND attendance_date = DATE '2096-12-04'
    ) THEN
        RAISE EXCEPTION
            'TEST STOPPED: Attendance already exists for the selected member and test date.';
    END IF;
END;
$$;


INSERT INTO attendance (
    member_id,
    attendance_date,
    attendance_status,
    check_in_at,
    notes
)
SELECT
    member_id,
    DATE '2096-12-04',
    'Present',
    TIMESTAMPTZ '2096-12-04 09:00:00+00',
    test_tag || '_ATTENDANCE'
FROM m4_test_context;


-- ============================================================================
-- STEP 5: LEAVE REQUEST
-- ============================================================================

INSERT INTO leave_requests (
    member_id,
    leave_type,
    start_date,
    end_date,
    reason,
    approval_status
)
SELECT
    member_id,
    'Annual',
    DATE '2096-12-10',
    DATE '2096-12-11',
    test_tag || '_LEAVE_REQUEST',
    'pending'
FROM m4_test_context;


-- ============================================================================
-- STEP 6: MEETING
-- ============================================================================

WITH inserted_meeting AS (
    INSERT INTO meetings (
        meeting_title,
        meeting_date,
        start_time,
        location,
        created_by,
        meeting_status
    )
    SELECT
        test_tag || '_MEETING',
        DATE '2096-12-04',
        TIME '10:00',
        'Temporary test room',
        user_id,
        'scheduled'
    FROM m4_test_context
    RETURNING meeting_id, meeting_title
)
UPDATE m4_test_context
SET meeting_id = inserted_meeting.meeting_id
FROM inserted_meeting
WHERE m4_test_context.test_tag || '_MEETING'
      = inserted_meeting.meeting_title;


-- Meeting attendee

INSERT INTO meeting_attendees (
    meeting_id,
    member_id,
    attendance_status
)
SELECT
    meeting_id,
    member_id,
    NULL
FROM m4_test_context;


-- Meeting minutes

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


-- Meeting action item

INSERT INTO meeting_action_items (
    meeting_id,
    description,
    assigned_to_member_id,
    status
)
SELECT
    meeting_id,
    test_tag || '_MEETING_ACTION',
    member_id,
    'open'
FROM m4_test_context;


-- ============================================================================
-- STEP 7: DOCUMENT
-- ============================================================================

-- General club document.
-- This is not a task submission or project submission file.
-- project_id and member_id are intentionally NULL.

INSERT INTO documents (
    title,
    file_name,
    file_url,
    uploaded_by,
    project_id,
    member_id
)
SELECT
    test_tag || '_DOCUMENT',
    'test.txt',
    'https://example.invalid/test.txt',
    user_id,
    NULL,
    NULL
FROM m4_test_context;


-- ============================================================================
-- STEP 8: NOTIFICATION
-- ============================================================================

INSERT INTO notifications (
    recipient_user_id,
    title,
    message,
    notification_type,
    is_read
)
SELECT
    user_id,
    test_tag || '_NOTIFICATION',
    'Temporary Member-4 test notification',
    'test',
    FALSE
FROM m4_test_context;


-- ============================================================================
-- STEP 9: DIRECT MESSAGE
-- ============================================================================

-- Sender and receiver are deliberately different users.

INSERT INTO messages (
    sender_id,
    receiver_id,
    content,
    is_read
)
SELECT
    user_id,
    second_user_id,
    test_tag || '_MESSAGE',
    FALSE
FROM m4_test_context
WHERE user_id <> second_user_id;


-- ============================================================================
-- STEP 10: CLUB ACTIVITY
-- ============================================================================

WITH inserted_activity AS (
    INSERT INTO activities (
        activity_name,
        activity_date,
        created_by,
        activity_status
    )
    SELECT
        test_tag || '_ACTIVITY',
        DATE '2096-12-04',
        user_id,
        'scheduled'
    FROM m4_test_context
    RETURNING activity_id, activity_name
)
UPDATE m4_test_context
SET activity_id = inserted_activity.activity_id
FROM inserted_activity
WHERE m4_test_context.test_tag || '_ACTIVITY'
      = inserted_activity.activity_name;


-- Activity participant

INSERT INTO activity_participants (
    activity_id,
    member_id
)
SELECT
    activity_id,
    member_id
FROM m4_test_context;


-- ============================================================================
-- STEP 11: VERIFY SPECIFIC TEST RECORDS
-- ============================================================================

-- These queries identify only records carrying this test's unique tag.
-- Expected count for each of the 11 tables: 1.

SELECT
    'attendance' AS table_name,
    COUNT(*) AS test_records
FROM attendance a
JOIN m4_test_context c
  ON a.member_id = c.member_id
WHERE a.attendance_date = DATE '2096-12-04'
  AND a.notes = c.test_tag || '_ATTENDANCE'

UNION ALL

SELECT
    'leave_requests',
    COUNT(*)
FROM leave_requests l
JOIN m4_test_context c
  ON l.member_id = c.member_id
WHERE l.reason = c.test_tag || '_LEAVE_REQUEST'

UNION ALL

SELECT
    'meetings',
    COUNT(*)
FROM meetings m
JOIN m4_test_context c
  ON m.meeting_id = c.meeting_id
WHERE m.meeting_title = c.test_tag || '_MEETING'

UNION ALL

SELECT
    'meeting_attendees',
    COUNT(*)
FROM meeting_attendees ma
JOIN m4_test_context c
  ON ma.meeting_id = c.meeting_id
 AND ma.member_id = c.member_id

UNION ALL

SELECT
    'meeting_minutes',
    COUNT(*)
FROM meeting_minutes mm
JOIN m4_test_context c
  ON mm.meeting_id = c.meeting_id
WHERE mm.content = c.test_tag || '_MEETING_MINUTES'

UNION ALL

SELECT
    'meeting_action_items',
    COUNT(*)
FROM meeting_action_items mai
JOIN m4_test_context c
  ON mai.meeting_id = c.meeting_id
WHERE mai.description = c.test_tag || '_MEETING_ACTION'

UNION ALL

SELECT
    'documents',
    COUNT(*)
FROM documents d
JOIN m4_test_context c
  ON d.title = c.test_tag || '_DOCUMENT'

UNION ALL

SELECT
    'notifications',
    COUNT(*)
FROM notifications n
JOIN m4_test_context c
  ON n.title = c.test_tag || '_NOTIFICATION'

UNION ALL

SELECT
    'messages',
    COUNT(*)
FROM messages msg
JOIN m4_test_context c
  ON msg.sender_id = c.user_id
 AND msg.receiver_id = c.second_user_id
WHERE msg.content = c.test_tag || '_MESSAGE'

UNION ALL

SELECT
    'activities',
    COUNT(*)
FROM activities a
JOIN m4_test_context c
  ON a.activity_id = c.activity_id
WHERE a.activity_name = c.test_tag || '_ACTIVITY'

UNION ALL

SELECT
    'activity_participants',
    COUNT(*)
FROM activity_participants ap
JOIN m4_test_context c
  ON ap.activity_id = c.activity_id
 AND ap.member_id = c.member_id;


-- ============================================================================
-- STEP 12: WHOLE-TABLE DIAGNOSTIC CHECKS
-- ============================================================================

-- IMPORTANT:
-- These queries inspect the entire test tables, not only this test's rows.
-- Existing unrelated problems may also appear in the results.
-- Expected result for each query: zero rows if the corresponding
-- whole-table rule is satisfied.


-- Duplicate attendance records

SELECT
    member_id,
    attendance_date,
    COUNT(*) AS duplicate_count
FROM attendance
GROUP BY member_id, attendance_date
HAVING COUNT(*) > 1;


-- Duplicate meeting attendees

SELECT
    meeting_id,
    member_id,
    COUNT(*) AS duplicate_count
FROM meeting_attendees
GROUP BY meeting_id, member_id
HAVING COUNT(*) > 1;


-- Duplicate activity participants

SELECT
    activity_id,
    member_id,
    COUNT(*) AS duplicate_count
FROM activity_participants
GROUP BY activity_id, member_id
HAVING COUNT(*) > 1;


-- Invalid leave date ranges

SELECT leave_id
FROM leave_requests
WHERE end_date < start_date;


-- Invalid attendance checkout times

SELECT attendance_id
FROM attendance
WHERE check_out_at < check_in_at;


-- ============================================================================
-- STEP 13: NEGATIVE TEST EXPECTATIONS (NOT EXECUTED)
-- ============================================================================

-- The following cases should fail when tested separately:
--
-- 1. Duplicate attendance for the same member and date:
--    uq_attendance_member_date.
--
-- 2. Leave end_date earlier than start_date:
--    chk_leave_dates.
--
-- 3. Invalid leave approval_status:
--    chk_leave_approval_status (if approved in final schema).
--
-- 4. Meeting end_time earlier than start_time:
--    chk_meeting_times (if approved in final schema).
--
-- 5. Activity end_time earlier than start_time:
--    chk_activity_times (if approved in final schema).
--
-- 6. Duplicate meeting attendee:
--    uq_meeting_attendee.
--
-- 7. Second meeting_minutes row for the same meeting:
--    UNIQUE meeting_minutes.meeting_id.
--
-- 8. Duplicate activity participant:
--    uq_activity_participant.
--
-- 9. check_out_at earlier than check_in_at:
--    chk_attendance_checkout.
--
-- 10. Invalid foreign-key references:
--     Expected to fail through the relevant foreign-key constraints.
--
-- These negative tests are documentation only.
-- They are NOT executed by this script.
--
-- All constraint names must be checked against member4-tables.sql.


-- ============================================================================
-- STEP 14: ROLLBACK ALL TEST RECORDS
-- ============================================================================

-- All inserted table rows are discarded.
-- The temporary context table is also removed when the transaction ends.
--
-- PostgreSQL identity sequences may still advance.

ROLLBACK;


-- ============================================================================
-- END OF MEMBER-4 REVIEW-ONLY TEST HARNESS
-- ============================================================================
