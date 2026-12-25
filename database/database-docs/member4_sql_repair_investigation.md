# Member 4 – SQL Repair Investigation & Proposed Corrections

**Project:** Team Algebra – Club Tracking System  
**Path:** `C:\Algebra\Algebraaaa`  
**Date:** 2026-12-25  
**Files Investigated (NOT modified):**
- [member4-test-setup.sql](file:///c:/Algebra/Algebraaaa/database/database-scripts/member4-test-setup.sql) (commit `HEAD` / `02dc09b` corruption)
- [member4-tables.sql](file:///c:/Algebra/Algebraaaa/database/database-scripts/member4-tables.sql) (commit `HEAD` / `02dc09b` corruption)

**Safety Status:** No PostgreSQL connection attempted. No SQL executed. Neither affected SQL script was modified. `database/ALL_FILES_MERGED.md`, `frontend/`, `backend/`, central `prisma/schema.prisma`, and Member 1/2/3 files are untouched. Nothing staged, committed, or pushed.

---

## 1. Root Cause Identified (Git Forensics)

Git history proves the exact origin of the corruption:

| Commit | Description | State |
|---|---|---|
| `c2d6b18` (2026-12-12) | `Update database architecture and documentation` | Original 11-table Member 4 draft |
| **`92498a9`** (2026-12-16 16:51) | `Update database modules and Member 4 scripts` | **Clean 17-table schema & test harness** matching module docs, ERDs, Prisma proposal, and the verified live baseline |
| `02dc09b` (2026-12-16 23:09) | `Update frontend and database scripts` | **Broken merge** that injected `6cc5ac5 (Update frontend and database scripts)` lines and mixed fragments of the older 11-table hardening branch (`database-hardening.md`) into both 17-table SQL files |

All other Member 4 design artifacts (`modules/attendance.md`, `leave-management.md`, `meetings.md`, `documents.md`, `communication.md`, `supporting-modules.md`, `member4-prisma-proposal.prisma`, `database-diagrams/attendance-erd.md`, `activities-erd.md`) remained untouched since `92498a9`.

---

## 2. Authoritative 17-Table Member 4 Schema Evidence

Cross-checked across commit `92498a9`, the 6 module docs, both ERDs, `member4-prisma-proposal.prisma`, `member4-test-parents.sql`, and `member4-phase3-step2-verification.sql`:

| # | Table | PK | Key Columns (Verified Evidence) | External FKs |
|---|---|---|---|---|
| 1 | `attendance_sessions` | `session_id` | `session_title`, `session_date`, `start_time`, `end_time`, `session_type`, `location`, `description`, `created_by`, `created_at` | `users(user_id)` |
| 2 | `attendance` | `attendance_id` | `member_id`, `session_id`, `attendance_status`, `marked_at`, `marked_by`, `check_in_at`, `check_out_at`, `notes`, `created_at` | `members(member_id)`, `users(user_id)` |
| 3 | `leave_requests` | `leave_id` | `member_id`, `leave_type`, `leave_reason`, `start_date`, `end_date`, `approval_status`, `approved_by`, `reviewed_at`, `review_remarks`, `created_at`, `updated_at` | `members(member_id)`, `users(user_id)` |
| 4 | `meetings` | `meeting_id` | `meeting_title`, `description`, `meeting_date`, `start_time`, `end_time`, `location`, `meeting_link`, `created_by`, `meeting_status`, `created_at` | `users(user_id)` |
| 5 | `meeting_attendance` | `meeting_attendance_id` | `meeting_id`, `member_id`, `attendance_status`, `marked_at`, `marked_by`, `notes` | `members(member_id)`, `users(user_id)` |
| 6 | `meeting_minutes` | `minutes_id` | `meeting_id` (`UNIQUE`), `content`, `created_by`, `created_at`, `updated_at` | `users(user_id)` |
| 7 | `action_items` | `action_item_id` | `meeting_id`, `title`, `description`, `assigned_to_member_id`, `due_date`, `status`, `created_by`, `created_at`, `updated_at` | `members(member_id)`, `users(user_id)` |
| 8 | `documents` | `document_id` | `title`, `description`, `file_name`, `file_location`, `file_type`, `uploaded_by`, `project_id`, `meeting_id`, `member_id`, `document_status`, `upload_date` | `users(user_id)`, `projects(project_id)`, `members(member_id)` |
| 9 | `announcements` | `announcement_id` | `title`, `content`, `created_by`, `target_audience`, `project_id`, `is_pinned`, `announcement_status`, `published_at`, `expires_at`, `created_at` | `users(user_id)`, `projects(project_id)` |
| 10 | `notifications` | `notification_id` | `recipient_user_id`, `title`, `message`, `notification_type`, `reference_type`, `reference_id`, `is_read`, `created_at`, `read_at` | `users(user_id)` |
| 11 | `communication` | `communication_id` | `sender_id`, `receiver_id`, `subject`, `content`, `sent_at`, `is_read`, `read_at` | `users(user_id)` (×2) |
| 12 | `feedback` | `feedback_id` | `submitted_by_user_id`, `target_type`, `target_id`, `category`, `rating`, `comments`, `status`, `created_at` | `users(user_id)` |
| 13 | `achievements` | `achievement_id` | `member_id`, `title`, `description`, `achievement_type`, `awarded_by`, `project_id`, `awarded_at` | `members(member_id)`, `users(user_id)`, `projects(project_id)` |
| 14 | `audit_logs` | `audit_log_id` | `actor_user_id`, `action`, `entity_type`, `entity_id`, `old_values`, `new_values`, `details`, `created_at` | `users(user_id)` |
| 15 | `analytics_records` | `analytics_record_id` | `metric_name`, `metric_scope`, `scope_id`, `period_start`, `period_end`, `metric_value`, `metadata`, `generated_by`, `generated_at` | `users(user_id)` |
| 16 | `activities` | `activity_id` | `activity_name`, `description`, `activity_date`, `start_time`, `end_time`, `location`, `created_by`, `activity_status`, `created_at` | `users(user_id)` |
| 17 | `activity_participants` | `activity_participant_id` | `activity_id`, `member_id`, `participation_details` | `members(member_id)` |

Verified baseline totals (`92498a9` & `member4-phase3-step2-verification.sql`): **17 tables**, **17 PKs**, **33 FKs**, **11 `CHECK` constraints**, **4 `UNIQUE` constraints**, **77 indexes** (17 PK + 4 unique + 56 explicit), **157 columns** (94 `NOT NULL`, 63 nullable), **27 defaults**, **17 identity columns**.

---

## 3. Defects Confirmed in `member4-test-setup.sql`

| # | Line(s) | Existing Incorrect SQL | Expected SQL (`92498a9`) | Evidence | Effect If Unfixed |
|---|---|---|---|---|---|
| 1 | 2, 19, 137, 158, 213, 256, 288, 298, 315, 433, 573 | `6cc5ac5 (Update frontend and database scripts)` | Remove all 11 stray lines | `git diff 92498a9 HEAD` | Immediate PostgreSQL syntax error |
| 2 | 50–67 | `to_regclass('public.meeting_attendees')`, `meeting_action_items`, `messages` (and omits 6 of 17 tables) | Remove stale block (restoring `92498a9`), or optionally add a clean 20-table check separately | `member4-tables.sql`, module docs, ERDs | Guaranteed `TEST STOPPED` exception |
| 3 | 247–258 | `INSERT INTO documents (..., meeting_id,` followed by `6cc5ac5` and `'active' FROM m4_test_context;` | Restore `member_id, document_status ) SELECT ...` (all 10 columns & values) | `git show 92498a9`, `documents.md` | Syntax error / missing values |
| 4 | 301–317 | 6 columns (`sender_id, receiver_id, subject, content, is_read, read_at`) with 5 selected expressions | Remove extra `read_at` from column list (5 columns / 5 values) | `git show 92498a9`, `communication.md` | `INSERT has more target columns than expressions` |
| 5 | 528–531 | `leave_requests.reviewed_by` | Remove stale block (actual column is `approved_by`) | `leave-management.md`, `member4-tables.sql` | `column "reviewed_by" does not exist` |
| 6 | 536–544 | `FROM messages` / `message_id` (read-state check) | Remove stale block (actual table is `communication`, PK `communication_id`) | `communication.md`, `member4-tables.sql` | `relation "messages" does not exist` |
| 7 | 547–551 | `FROM messages` / `message_id` (self-message check) | Remove stale block (actual table is `communication`) | `communication.md`, `member4-tables.sql` | `relation "messages" does not exist` |
| 8 | 556–564 | `leave_requests.reason` & `FROM messages` / `message_id` | Remove stale block (actual names: `leave_reason`, `communication`, `communication_id`) | `leave-management.md`, `communication.md` | `column "reason" does not exist` / `relation "messages" does not exist` |
| 9 *(new)* | 521–523 | `WHERE check_out_at IS NOT NULL AND check_in_at IS NOT NULL AND check_out_at <= check_in_at;` | `WHERE check_out_at < check_in_at;` (matches `chk_attendance_checkout` `>=` in baseline) | `git show 92498a9`, `attendance.md` | False positive on equal timestamps permitted by baseline `CHECK` |

*(All 8 previously reported defects were confirmed, plus defect #9 found during diff audit.)*

---

## 4. Defects Confirmed in `member4-tables.sql`

| # | Line(s) | Existing Incorrect SQL | Expected SQL (`92498a9`) | Evidence | Effect / Baseline Impact |
|---|---|---|---|---|---|
| 1 | 2, 16, 69, 136, 197, 246, 271, 295, 338, 411, 435, 460, 471, 606 | 14 stray `6cc5ac5 (Update frontend and database scripts)` lines | Remove all 14 lines | `git diff 92498a9 HEAD` | Immediate syntax error |
| 2 | 78–82 | Duplicate `CONSTRAINT chk_attendance_status CHECK (attendance_status IN ('present','absent','late','excused'))` | Keep only baseline `CHECK (attendance_status IN ('Present', 'Absent', 'Late', 'On Leave'))` | `attendance.md`, `92498a9` | Duplicate constraint name error + conflicting values |
| 3 | 94–104 | `chk_attendance_checkin_date` & `chk_attendance_checkout_date` reference `attendance_date` | Remove (column `attendance_date` does not exist on `attendance`) | `attendance.md`, `92498a9` | `column "attendance_date" does not exist` |
| 4 | 150–151 | `chk_leave_reason_not_blank CHECK (btrim(reason) <> '')` | Remove (column `reason` does not exist; column is `leave_reason`) | `leave-management.md`, `92498a9` | `column "reason" does not exist` |
| 5 | 159–164 | `chk_leave_review_state` references `reviewed_by` | Remove (column `reviewed_by` does not exist; column is `approved_by`) | `leave-management.md`, `92498a9` | `column "reviewed_by" does not exist` |
| 6 | 256–257 | `CREATE INDEX idx_meeting_attendees_status ON meeting_attendees(attendance_status);` | Remove (table `meeting_attendees` does not exist; `idx_meeting_attendance_status` already exists) | `meetings.md`, `92498a9` | `relation "meeting_attendees" does not exist` |
| 7 *(new)* | 359–360 | `CREATE INDEX idx_documents_status ON documents(document_status);` | Remove (breaks baseline of 77 indexes) | `92498a9`, baseline (77 indexes) | Would create 78 indexes instead of 77 |
| 8 *(new)* | 84–89, 147–155, 200–216, 416–430, 611–616, 642–643 | Injected unapproved `CHECK` constraints from old 11-table hardening branch (`chk_attendance_notes_not_blank`, `chk_leave_type`, `chk_leave_review_remarks_not_blank`, 4 `chk_meeting_*_not_blank`, `chk_meeting_status`, 4 `chk_notifications_*`, `chk_activity_status`, `chk_activity_participation_details_not_blank`) + `>` instead of `>=` on `chk_attendance_checkout`, `chk_meeting_times`, `chk_activity_times` | Restore `92498a9` baseline (11 `CHECK` constraints with `>=`) | `92498a9`, baseline (11 `CHECK`s) | Would create **25+** `CHECK` constraints instead of verified 11 |

**Conclusion for `member4-tables.sql`:** Yes — it can be **100% reliably repaired** directly from commit `92498a9` without any assumptions or invented schema definitions.

---

## 5. Proposed Unified Diffs (NOT Applied)

### 5.1 Proposed Patch for `database/database-scripts/member4-test-setup.sql` (`HEAD` → `92498a9`)

```diff
diff --git a/database/database-scripts/member4-test-setup.sql b/database/database-scripts/member4-test-setup.sql
index 6bde0c7..8a130e1 100644
--- a/database/database-scripts/member4-test-setup.sql
+++ b/database/database-scripts/member4-test-setup.sql
@@ -1,5 +1,4 @@
 -- ============================================================================
-6cc5ac5 (Update frontend and database scripts)
 -- Team Algebra - Club Tracking System
 -- Member 4 - Attendance Management and Club Activities
 -- FILE: member4-test-setup.sql
@@ -16,7 +15,6 @@
 --   2. Run member4-test-parents.sql (or full parent schema) first.
 --   3. Run member4-tables.sql first.
 --   4. At least 1 member and 2 distinct users must exist.
-6cc5ac5 (Update frontend and database scripts)
 -- ============================================================================
 
 BEGIN;
@@ -47,25 +45,6 @@ CREATE TEMP TABLE m4_test_context (
 -- STEP 3: Validate parent records
 DO $$
 BEGIN
-    IF to_regclass('public.members') IS NULL
-        OR to_regclass('public.users') IS NULL
-        OR to_regclass('public.projects') IS NULL
-        OR to_regclass('public.attendance') IS NULL
-        OR to_regclass('public.leave_requests') IS NULL
-        OR to_regclass('public.meetings') IS NULL
-        OR to_regclass('public.meeting_attendees') IS NULL
-        OR to_regclass('public.meeting_minutes') IS NULL
-        OR to_regclass('public.meeting_action_items') IS NULL
-        OR to_regclass('public.documents') IS NULL
-        OR to_regclass('public.notifications') IS NULL
-        OR to_regclass('public.messages') IS NULL
-        OR to_regclass('public.activities') IS NULL
-        OR to_regclass('public.activity_participants') IS NULL
-    THEN
-        RAISE EXCEPTION
-            'TEST STOPPED: Required parent and/or Member 4 tables are missing. Run member4-test-parents.sql then member4-tables.sql in club_tracking_member4_test.';
-    END IF;
-
     IF NOT EXISTS (SELECT 1 FROM members) THEN
         RAISE EXCEPTION 'TEST STOPPED: members table has no parent records.';
     END IF;
@@ -134,7 +113,6 @@ SELECT
     'Present',
     TIMESTAMPTZ '2096-12-04 09:05:00+00',
     user_id,
-6cc5ac5 (Update frontend and database scripts)
     TIMESTAMPTZ '2096-12-04 09:00:00+00',
     test_tag || '_ATTENDANCE'
 FROM m4_test_context;
@@ -155,7 +133,6 @@ SELECT
     member_id,
     'academic',
     test_tag || '_LEAVE_REQUEST',
-6cc5ac5 (Update frontend and database scripts)
     DATE '2096-12-10',
     DATE '2096-12-11',
     'approved',
@@ -210,7 +187,6 @@ SELECT
     TIMESTAMPTZ '2096-12-04 10:02:00+00',
     user_id,
     'On time'
-6cc5ac5 (Update frontend and database scripts)
 FROM m4_test_context;
 
 INSERT INTO meeting_minutes (
@@ -253,7 +229,19 @@ INSERT INTO documents (
     uploaded_by,
     project_id,
     meeting_id,
-6cc5ac5 (Update frontend and database scripts)
+    member_id,
+    document_status
+)
+SELECT
+    test_tag || '_DOCUMENT',
+    'Sample meeting-linked club document',
+    'test.pdf',
+    'https://example.invalid/docs/test.pdf',
+    'application/pdf',
+    user_id,
+    project_id,
+    meeting_id,
+    member_id,
     'active'
 FROM m4_test_context;
 
@@ -285,7 +273,6 @@ INSERT INTO notifications (
     reference_type,
     reference_id,
     is_read
-6cc5ac5 (Update frontend and database scripts)
 )
 SELECT
     second_user_id,
@@ -295,7 +282,6 @@ SELECT
     'meetings',
     meeting_id,
     FALSE
-6cc5ac5 (Update frontend and database scripts)
 FROM m4_test_context;
 
 INSERT INTO communication (
@@ -303,8 +289,7 @@ INSERT INTO communication (
     receiver_id,
     subject,
     content,
-    is_read,
-    read_at
+    is_read
 )
 SELECT
     user_id,
@@ -312,7 +297,6 @@ SELECT
     'Test Subject',
     test_tag || '_COMMUNICATION',
     FALSE
-6cc5ac5 (Update frontend and database scripts)
 FROM m4_test_context
 WHERE user_id <> second_user_id;
 
@@ -430,7 +414,6 @@ SELECT
     activity_id,
     member_id,
     'Registered participant'
-6cc5ac5 (Update frontend and database scripts)
 FROM m4_test_context;
 
 -- STEP 10: VERIFY TEST RECORDS (expected: 1 per table across all 17 tables)
@@ -518,50 +501,7 @@ WHERE end_date < start_date;
 
 SELECT attendance_id
 FROM attendance
-WHERE check_out_at IS NOT NULL
-  AND check_in_at IS NOT NULL
-  AND check_out_at <= check_in_at;
-
-
--- Leave review state inconsistencies
-
-SELECT leave_id, approval_status, reviewed_by, reviewed_at
-FROM leave_requests
-WHERE (approval_status = 'pending' AND (reviewed_by IS NOT NULL OR reviewed_at IS NOT NULL))
-   OR (approval_status IN ('approved', 'rejected') AND (reviewed_by IS NULL OR reviewed_at IS NULL));
-
-
--- Read-state inconsistencies
-
-SELECT notification_id AS record_id, 'notification' AS source
-FROM notifications
-WHERE (is_read = FALSE AND read_at IS NOT NULL)
-   OR (is_read = TRUE AND read_at IS NULL)
-UNION ALL
-SELECT message_id, 'message'
-FROM messages
-WHERE (is_read = FALSE AND read_at IS NOT NULL)
-   OR (is_read = TRUE AND read_at IS NULL);
-
-
--- Self-messages (should be impossible)
-
-SELECT message_id, sender_id, receiver_id
-FROM messages
-WHERE sender_id = receiver_id;
-
-
--- Blank required text fields
-
-SELECT attendance_id AS record_id, 'attendance.notes' AS field
-FROM attendance
-WHERE notes IS NOT NULL AND btrim(notes) = ''
-UNION ALL
-SELECT leave_id, 'leave_requests.reason' FROM leave_requests WHERE btrim(reason) = ''
-UNION ALL
-SELECT meeting_id, 'meetings.meeting_title' FROM meetings WHERE btrim(meeting_title) = ''
-UNION ALL
-SELECT message_id, 'messages.content' FROM messages WHERE btrim(content) = '';
+WHERE check_out_at < check_in_at;
 
 SELECT feedback_id
 FROM feedback
@@ -570,7 +510,6 @@ WHERE rating IS NOT NULL AND (rating < 1 OR rating > 5);
 SELECT analytics_record_id
 FROM analytics_records
 WHERE period_end < period_start;
-6cc5ac5 (Update frontend and database scripts)
 
 -- STEP 12: ROLLBACK ALL TEST RECORDS
 ROLLBACK;
```

### 5.2 Proposed Patch for `database/database-scripts/member4-tables.sql` (`HEAD` → `92498a9`)

```diff
diff --git a/database/database-scripts/member4-tables.sql b/database/database-scripts/member4-tables.sql
index cc6cede..1a0cb7d 100644
--- a/database/database-scripts/member4-tables.sql
+++ b/database/database-scripts/member4-tables.sql
@@ -1,5 +1,4 @@
 -- ============================================================================
-6cc5ac5 (Update frontend and database scripts)
 -- Team Algebra - Club Tracking System
 -- Member 4 - Attendance Management and Club Activities
 -- PostgreSQL DDL for Member 4 owned tables ONLY.
@@ -13,7 +12,6 @@
 --       users(user_id)       - Member 2
 --       members(member_id)   - Member 2
 --       projects(project_id) - Member 3
-6cc5ac5 (Update frontend and database scripts)
 -- ============================================================================
 
 
@@ -66,7 +64,6 @@ CREATE TABLE attendance (
     marked_by         INTEGER NOT NULL
         REFERENCES users(user_id)
         ON DELETE RESTRICT ON UPDATE CASCADE,
-6cc5ac5 (Update frontend and database scripts)
     check_in_at       TIMESTAMPTZ,
     check_out_at      TIMESTAMPTZ,
     notes             TEXT,
@@ -78,29 +75,11 @@ CREATE TABLE attendance (
     CONSTRAINT chk_attendance_status
         CHECK (attendance_status IN ('Present', 'Absent', 'Late', 'On Leave')),
 
-    CONSTRAINT chk_attendance_status
-        CHECK (attendance_status IN ('present', 'absent', 'late', 'excused')),
-
-    CONSTRAINT chk_attendance_notes_not_blank
-        CHECK (notes IS NULL OR btrim(notes) <> ''),
-
     CONSTRAINT chk_attendance_checkout
         CHECK (
             check_out_at IS NULL
             OR check_in_at IS NULL
-            OR check_out_at > check_in_at
-        ),
-
-    CONSTRAINT chk_attendance_checkin_date
-        CHECK (
-            check_in_at IS NULL
-            OR (check_in_at AT TIME ZONE 'UTC')::date = attendance_date
-        ),
-
-    CONSTRAINT chk_attendance_checkout_date
-        CHECK (
-            check_out_at IS NULL
-            OR (check_out_at AT TIME ZONE 'UTC')::date = attendance_date
+            OR check_out_at >= check_in_at
         )
 );
 
@@ -133,7 +112,6 @@ CREATE TABLE leave_requests (
     end_date        DATE NOT NULL,
     approval_status VARCHAR(50) NOT NULL DEFAULT 'pending',
     approved_by     INTEGER
-6cc5ac5 (Update frontend and database scripts)
         REFERENCES users(user_id)
         ON DELETE SET NULL ON UPDATE CASCADE,
     reviewed_at     TIMESTAMPTZ,
@@ -144,24 +122,8 @@ CREATE TABLE leave_requests (
     CONSTRAINT chk_leave_dates
         CHECK (end_date >= start_date),
 
-    CONSTRAINT chk_leave_type
-        CHECK (leave_type IN ('sick', 'personal', 'academic', 'emergency', 'other')),
-
-    CONSTRAINT chk_leave_reason_not_blank
-        CHECK (btrim(reason) <> ''),
-
-    CONSTRAINT chk_leave_review_remarks_not_blank
-        CHECK (review_remarks IS NULL OR btrim(review_remarks) <> ''),
-
     CONSTRAINT chk_leave_approval_status
-        CHECK (approval_status IN ('pending', 'approved', 'rejected')),
-
-    CONSTRAINT chk_leave_review_state
-        CHECK (
-            (approval_status = 'pending' AND reviewed_by IS NULL AND reviewed_at IS NULL)
-            OR
-            (approval_status IN ('approved', 'rejected') AND reviewed_by IS NOT NULL AND reviewed_at IS NOT NULL)
-        )
+        CHECK (approval_status IN ('pending', 'approved', 'rejected'))
 );
 
 CREATE INDEX idx_leave_member_id
@@ -194,26 +156,10 @@ CREATE TABLE meetings (
         REFERENCES users(user_id)
         ON DELETE RESTRICT ON UPDATE CASCADE,
     meeting_status VARCHAR(50) NOT NULL DEFAULT 'scheduled',
-6cc5ac5 (Update frontend and database scripts)
     created_at     TIMESTAMPTZ NOT NULL DEFAULT now(),
 
-    CONSTRAINT chk_meeting_title_not_blank
-        CHECK (btrim(meeting_title) <> ''),
-
-    CONSTRAINT chk_meeting_description_not_blank
-        CHECK (description IS NULL OR btrim(description) <> ''),
-
-    CONSTRAINT chk_meeting_location_not_blank
-        CHECK (location IS NULL OR btrim(location) <> ''),
-
-    CONSTRAINT chk_meeting_link_not_blank
-        CHECK (meeting_link IS NULL OR btrim(meeting_link) <> ''),
-
     CONSTRAINT chk_meeting_times
-        CHECK (end_time IS NULL OR end_time > start_time),
-
-    CONSTRAINT chk_meeting_status
-        CHECK (meeting_status IN ('scheduled', 'completed', 'cancelled'))
+        CHECK (end_time IS NULL OR end_time >= start_time)
 );
 
 CREATE INDEX idx_meetings_date
@@ -243,7 +189,6 @@ CREATE TABLE meeting_attendance (
 
     CONSTRAINT uq_meeting_attendance_member
         UNIQUE (meeting_id, member_id)
-6cc5ac5 (Update frontend and database scripts)
 );
 
 -- uq_meeting_attendance_member already indexes meeting_id as its leading column.
@@ -253,9 +198,6 @@ CREATE INDEX idx_meeting_attendance_member
 CREATE INDEX idx_meeting_attendance_status
     ON meeting_attendance(attendance_status);
 
-CREATE INDEX idx_meeting_attendees_status
-    ON meeting_attendees(attendance_status);
-
 
 CREATE TABLE meeting_minutes (
     minutes_id INTEGER GENERATED BY DEFAULT AS IDENTITY PRIMARY KEY,
@@ -268,7 +210,6 @@ CREATE TABLE meeting_minutes (
         ON DELETE SET NULL ON UPDATE CASCADE,
     created_at TIMESTAMPTZ NOT NULL DEFAULT now(),
     updated_at TIMESTAMPTZ
-6cc5ac5 (Update frontend and database scripts)
 );
 
 CREATE INDEX idx_meeting_minutes_created_by
@@ -292,7 +233,6 @@ CREATE TABLE action_items (
         ON DELETE SET NULL ON UPDATE CASCADE,
     created_at            TIMESTAMPTZ NOT NULL DEFAULT now(),
     updated_at            TIMESTAMPTZ
-6cc5ac5 (Update frontend and database scripts)
 );
 
 CREATE INDEX idx_action_items_meeting
@@ -335,7 +275,6 @@ CREATE TABLE documents (
         ON DELETE SET NULL ON UPDATE CASCADE,
     document_status VARCHAR(50),
     upload_date     TIMESTAMPTZ NOT NULL DEFAULT now()
-6cc5ac5 (Update frontend and database scripts)
 );
 
 CREATE INDEX idx_documents_uploaded_by
@@ -356,9 +295,6 @@ CREATE INDEX idx_documents_upload_date
 CREATE INDEX idx_documents_file_type
     ON documents(file_type);
 
-CREATE INDEX idx_documents_status
-    ON documents(document_status);
-
 
 -- ----------------------------------------------------------------------------
 -- MODULE E: ANNOUNCEMENTS AND COMMUNICATION
@@ -408,31 +344,13 @@ CREATE TABLE notifications (
     notification_type VARCHAR(50) NOT NULL,
     reference_type    VARCHAR(50),
     reference_id      INTEGER,
-6cc5ac5 (Update frontend and database scripts)
     is_read           BOOLEAN NOT NULL DEFAULT FALSE,
     created_at        TIMESTAMPTZ NOT NULL DEFAULT now(),
-    read_at           TIMESTAMPTZ,
-
-    CONSTRAINT chk_notifications_title_not_blank
-        CHECK (btrim(title) <> ''),
-
-    CONSTRAINT chk_notifications_message_not_blank
-        CHECK (btrim(message) <> ''),
-
-    CONSTRAINT chk_notifications_type
-        CHECK (notification_type IN ('announcement', 'meeting', 'task', 'leave', 'document', 'system')),
-
-    CONSTRAINT chk_notifications_read_state
-        CHECK (
-            (is_read = FALSE AND read_at IS NULL)
-            OR
-            (is_read = TRUE AND read_at IS NOT NULL)
-        )
+    read_at           TIMESTAMPTZ
 );
 
 CREATE INDEX idx_notifications_is_read
     ON notifications(recipient_user_id, is_read);
-6cc5ac5 (Update frontend and database scripts)
 
 CREATE INDEX idx_notifications_created
     ON notifications(created_at);
@@ -457,7 +375,6 @@ CREATE TABLE communication (
 
     CONSTRAINT chk_communication_distinct_users
         CHECK (sender_id <> receiver_id)
-6cc5ac5 (Update frontend and database scripts)
 );
 
 CREATE INDEX idx_communication_sender
@@ -468,7 +385,6 @@ CREATE INDEX idx_communication_sent_at
 
 CREATE INDEX idx_communication_is_read
     ON communication(receiver_id, is_read);
-6cc5ac5 (Update frontend and database scripts)
 
 
 -- ----------------------------------------------------------------------------
@@ -603,17 +519,13 @@ CREATE TABLE activities (
         ON DELETE RESTRICT ON UPDATE CASCADE,
     activity_status VARCHAR(50) NOT NULL DEFAULT 'scheduled',
     created_at      TIMESTAMPTZ NOT NULL DEFAULT now(),
-6cc5ac5 (Update frontend and database scripts)
 
     CONSTRAINT chk_activity_times
         CHECK (
             end_time IS NULL
             OR start_time IS NULL
-            OR end_time > start_time
-        ),
-
-    CONSTRAINT chk_activity_status
-        CHECK (activity_status IN ('scheduled', 'completed', 'cancelled'))
+            OR end_time >= start_time
+        )
 );
 
 CREATE INDEX idx_activities_date
@@ -637,10 +549,7 @@ CREATE TABLE activity_participants (
     participation_details   TEXT,
 
     CONSTRAINT uq_activity_participant
-        UNIQUE (activity_id, member_id),
-
-    CONSTRAINT chk_activity_participation_details_not_blank
-        CHECK (participation_details IS NULL OR btrim(participation_details) <> '')
+        UNIQUE (activity_id, member_id)
 );
 
 -- uq_activity_participant already indexes activity_id as its leading column.
```

---

## 6. Static Safety Review of Proposed `member4-test-setup.sql` (`92498a9`)

| Check | Result |
|---|---|
| One continuous transaction (`BEGIN;` … `ROLLBACK;`) | **PASS** |
| Database identity guard (`current_database() <> 'club_tracking_member4_test'`) | **PASS** |
| Safe temp table (`CREATE TEMP TABLE m4_test_context (...) ON COMMIT DROP;`) | **PASS** |
| Covers all 17 Member 4 tables | **PASS** |
| Inserts in valid FK dependency order (`attendance_sessions` → `attendance`; `meetings` → `meeting_attendance`, `meeting_minutes`, `action_items`, `documents`; `activities` → `activity_participants`) | **PASS** |
| Correct column/value count on every `INSERT` (including restored `documents` = 10/10 and `communication` = 5/5) | **PASS** |
| Valid column and table names across all statements | **PASS** |
| Performs diagnostic checks (`UNION ALL` counts + 7 whole-table diagnostics) | **PASS** |
| Ends with `ROLLBACK;` (no `COMMIT;` anywhere) | **PASS** |
| Zero unintended permanent changes (`UPDATE` only on temp table `m4_test_context`) | **PASS** |

---

## 7. Unresolved Issues (Future Design Decisions, Non-Blocking for Restoration)

1. **Optional hardening rules from `database-hardening.md`:** Status allowlists, `btrim()` blank-text checks, `leave_requests` review-state `CHECK`, `notifications`/`communication` read-state `CHECK`, and UTC date comparison require team/Member 1 approval and a planned schema migration (not part of the verified 11-CHECK baseline).
2. **Status casing standardization:** `'Present'`/`'Absent'`/`'Late'`/`'On Leave'` vs. `'pending'`/`'approved'`/`'rejected'`/`'published'`/`'scheduled'`/`'open'`.
3. **Optional 20-table `to_regclass(...)` guard** in `member4-test-setup.sql` (not needed to match `92498a9`, but can be added separately after approval).
4. **Optional executable `SAVEPOINT` negative constraint tests** for all `CHECK`/`UNIQUE`/`FK` rules.
5. **Minor:** `member4-test-setup.sql` does not emit a `NOTICE` if `projects` is empty (safe because `project_id` FKs are nullable).

---

## 8. Approval Readiness

- **Proposed patch for `member4-test-setup.sql`:** **READY FOR APPROVAL**
- **Proposed patch for `member4-tables.sql`:** **READY FOR APPROVAL**
- **Phase 6 live execution (Tasks 6.10 & 6.11):** **STILL BLOCKED** until the `member4-test-setup.sql` patch is approved and applied, and Tasks 6.10 & 6.11 are executed live in your authenticated SQLTools connection.
