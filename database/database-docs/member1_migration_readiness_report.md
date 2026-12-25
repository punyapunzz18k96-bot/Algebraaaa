# Member 1 – Migration Readiness & Seed/Test Data Readiness Report (Phases 8 & 9)

**Project:** Team Algebra – Club Tracking System  
**Workspace:** `C:\Algebra\Algebraaaa\database\`  
**Author Role:** Member 1 – Database Team Leader  
**Status:** **`PLANNING ONLY — ZERO MIGRATIONS CREATED · ZERO SQL EXECUTED · ZERO DATA INSERTED`**  
**Date:** 2026-12-25  
**Target PostgreSQL Version:** `PostgreSQL 18.7` *(verified live in isolated `club_tracking_member4_test` during Member 4 Phase 6)*

> **Safety Notice:** No files in `database/prisma/migrations/` were created. [schema.prisma](file:///C:/Algebra/Algebraaaa/database/prisma/schema.prisma), [seed.ts](file:///C:/Algebra/Algebraaaa/database/prisma/seed.ts), [sample-data.sql](file:///C:/Algebra/Algebraaaa/database/database-scripts/sample-data.sql), and [test-queries.sql](file:///C:/Algebra/Algebraaaa/database/database-scripts/test-queries.sql) remain untouched stubs.

---

## PART A — PHASE 8: MIGRATION READINESS PLAN

### 1. Pre-Migration Approval Gates (Must ALL Clear First)

| Gate | Blocker | Current State |
|---:|---|---|
| **G1** | Team approves remaining **17 / 22** architecture decisions (`D-05`–`D-20`, `D-22`) | **BLOCKED** (`5 / 22` approved — Group 1 only) |
| **G2** | Member 2 delivers finalized Auth & Member module | **BLOCKED** (Member 2 `NOT STARTED`) |
| **G3** | Member 3 delivers finalized Projects/Teams/Tasks/Progress/Submissions module | **BLOCKED** (Member 3 `NOT STARTED`) |
| **G4** | `D-22` pins Prisma version (`6.x` vs `7.x`) & `package.json` / `prisma.config.ts` setup | **BLOCKED** (no `package.json` in `database/`) |
| **G5** | Provisional [complete-erd.md](file:///C:/Algebra/Algebraaaa/database/database-diagrams/complete-erd.md) promoted to approved ERD after re-validation | **BLOCKED** |
| **G6** | Central [schema.prisma](file:///C:/Algebra/Algebraaaa/database/prisma/schema.prisma) authored & passes `prisma validate` | **BLOCKED** |
| **G7** | Explicit written authorization to create/apply migrations on a clean disposable PG 18.7 DB | **NOT GRANTED** |

---

### 2. Topological Entity Creation & FK Dependency Waves

When authorized, DDL must execute strictly in parent-before-child order so every foreign key resolves immediately:

#### Wave 0 — PostgreSQL Types / Enums *(Subject to `D-07`, `D-17`)*
- Create approved PostgreSQL `ENUM` types (only those confirmed under `D-07` — e.g., proposed `FRONTEND`, `BACKEND`, `DATABASE` — and `D-17` status enums).
- **Important:** Do NOT alter Member 4's existing `CHECK`-constrained `VARCHAR(50)` columns unless team explicitly approves migrating them from `CHECK` to `ENUM` (`D-16`/`D-17`).

#### Wave 1 — Independent Root Parents (No Outbound FKs)
1. `users` *(Member 2 — target for 17 M4 FKs + M3 refs)*
2. `roles` *(Member 2 — conditional on `D-05`)*
3. `permissions` *(Member 2 — conditional on `D-05` Opt C)*
4. `skills` *(Member 2 — conditional on `D-06` Opt B)*
5. `teams` *(Member 3 — note: `team_leader_id` FK added via `ALTER TABLE` in Wave 5 if it targets `members` or `users` with deferred cycle check)*

#### Wave 2 — Core Auth, Org & Project Parents
6. `user_roles` *(FKs: `users`, `roles`, optional `assigned_by -> users`)*
7. `role_permissions` *(FKs: `roles`, `permissions`)*
8. `sections` *(conditional on `D-07` Opt A; FK: `teams`)*
9. `members` *(FKs: `users` UNIQUE NOT NULL per `D-04`, plus `teams` & optional `sections` depending on `D-07`/`D-08`)*
10. `member_skills` *(FKs: `members`, conditional `skills` per `D-06` Opt B)*
11. `team_members` *(FKs: `members`, `teams`, optional `sections`)*
12. `projects` *(FKs: optional `manager_user_id -> users`, optional `created_by_user_id -> users`)*
13. `project_teams` *(FKs: `projects`, `teams`)*
14. `project_managers` *(conditional on `D-09`; FKs: `projects`, `users`)*
15. `project_history` *(conditional on `D-15`; FKs: `projects`, optional `users`)*

#### Wave 3 — Tasks, Comments, Progress & Submissions (Member 3)
16. `tasks` *(FKs: `projects`, `members`, optional `created_by`/`assigned_by`/`reviewed_by -> users`)*
17. `task_assignments` *(conditional on `D-11`; FKs: `tasks`, `members`, optional `users`)*
18. `task_comments` *(FKs: `tasks`, optional `users`)*
19. `progress_updates` *(conditional on `D-12`; FKs: `tasks`, `members`, optional `task_assignments`, optional `users`)*
20. `submissions` *(conditional on `D-12`; FKs: `tasks`, optional `members`)*
21. `submission_files` *(FKs: `submissions`, optional `users`; `file_size_bytes BIGINT`)*
22. `submission_reviews` *(FKs: `submissions`, optional `users`)*
23. `ai_reviews` *(conditional on `D-13`; FK: `submissions`)*

#### Wave 4 — Member 4 Verified 17 Tables *(Exact Dependency Order From [member4-tables.sql](file:///C:/Algebra/Algebraaaa/database/database-scripts/member4-tables.sql))*
24. `attendance_sessions` *(FK: `users`)*
25. `attendance` *(FKs: `members`, `attendance_sessions`, `users`)*
26. `leave_requests` *(FKs: `members`, `users`)*
27. `meetings` *(FK: `users`)*
28. `meeting_attendance` *(FKs: `meetings`, `members`, `users`)*
29. `meeting_minutes` *(FKs: `meetings` UNIQUE, `users`)*
30. `action_items` *(FKs: `meetings`, `members`, `users`)*
31. `documents` *(FKs: `users`, `projects`, `meetings`, `members`)*
32. `announcements` *(FKs: `users`, `projects`)*
33. `notifications` *(FK: `users`)*
34. `communication` *(FKs: `users` × 2)*
35. `feedback` *(FK: `users`)*
36. `achievements` *(FKs: `members`, `users`, `projects`)*
37. `audit_logs` *(FK: `users`)*
38. `analytics_records` *(FK: `users`)*
39. `activities` *(FK: `users`)*
40. `activity_participants` *(FKs: `activities`, `members`)*

#### Wave 5 — Post-DDL Custom PostgreSQL SQL *(Not Representable in Prisma DSL)*
1. **Identity check (`D-03`):** Inspect Prisma-generated SQL. If Prisma emits `SERIAL` instead of `INTEGER GENERATED BY DEFAULT AS IDENTITY`, rewrite PK defaults in migration SQL before applying (`--create-only` review workflow).
2. **All 11 Member 4 `CHECK` constraints** (preserved verbatim — §3 below).
3. **Approved Member 3 `CHECK` constraints** (only once approved): e.g., `projects.end_date >= start_date`, `progress_updates.completion_percentage BETWEEN 0 AND 100`, `submission_files.file_size_bytes >= 0`.
4. **Approved partial `UNIQUE` indexes** (SQL-only): e.g., `team_members(member_id)` WHERE active & `left_at IS NULL` per approved `BR-02`/`D-01`.
5. **Approved immutability trigger (`BR-12` / `D-12`):** Prevent `UPDATE`/`DELETE` on whichever table is approved as canonical daily work log (`progress_updates` vs. `submissions` — do NOT double-apply).
6. **Optional deferred cycle FKs:** e.g., `teams.team_leader_id` if pointing to `members` (since `members` may reference `teams`).

---

### 3. All 11 Member 4 `CHECK` Constraints to Preserve Verbatim

| # | Table | Constraint Name | Exact SQL Expression |
|---:|---|---|---|
| 1 | `attendance_sessions` | `chk_attendance_session_times` | `CHECK (end_time IS NULL OR start_time IS NULL OR end_time >= start_time)` |
| 2 | `attendance` | `chk_attendance_status` | `CHECK (attendance_status IN ('Present', 'Absent', 'Late', 'On Leave'))` |
| 3 | `attendance` | `chk_attendance_checkout` | `CHECK (check_out_at IS NULL OR check_in_at IS NULL OR check_out_at >= check_in_at)` |
| 4 | `leave_requests` | `chk_leave_dates` | `CHECK (end_date >= start_date)` |
| 5 | `leave_requests` | `chk_leave_approval_status` | `CHECK (approval_status IN ('pending', 'approved', 'rejected'))` |
| 6 | `meetings` | `chk_meeting_times` | `CHECK (end_time IS NULL OR end_time >= start_time)` |
| 7 | `announcements` | `chk_announcements_status` | `CHECK (announcement_status IN ('draft', 'published', 'archived'))` |
| 8 | `communication` | `chk_communication_distinct_users` | `CHECK (sender_id <> receiver_id)` |
| 9 | `feedback` | `chk_feedback_rating` | `CHECK (rating IS NULL OR (rating >= 1 AND rating <= 5))` |
| 10 | `analytics_records` | `chk_analytics_period` | `CHECK (period_end >= period_start)` |
| 11 | `activities` | `chk_activity_times` | `CHECK (end_time IS NULL OR start_time IS NULL OR end_time >= start_time)` |

> **Preserved Gap (No Silent Fix):** `meeting_attendance.attendance_status` has **no** `CHECK` constraint in Member 4's verified SQL baseline. Do NOT add one during migration unless team approves under `D-16`/`D-17`.

---

### 4. Key `UNIQUE`, Index, Default & Referential-Action Summary

- **Member 4 `UNIQUE` constraints (`4`):** `uq_attendance_member_session (member_id, session_id)`, `uq_meeting_attendance_member (meeting_id, member_id)`, inline `meeting_minutes(meeting_id)`, `uq_activity_participant (activity_id, member_id)`.
- **Member 4 Indexes (`77` total):** `17` PK + `4` UNIQUE + `56` explicit non-unique `CREATE INDEX` statements (all verified live valid/ready in PG 18.7).
- **Member 2/3 Redundant Index Cleanup Before Migration:** Drop 5 redundant single/prefix indexes overlapping leading columns of `UNIQUE` constraints in Member 3's draft (`project_teams.project_id`, `sections.team_id`, `task_assignments.task_id`, `progress_updates.member_id`, `progress_updates(member_id, task_id)`).
- **Member 4 Column Defaults (`27`):** `now()` timestamps, `'pending'` (`leave_requests`), `'scheduled'` (`meetings`, `activities`), `'all'` (`announcements.target_audience`), `'published'` (`announcements.announcement_status`), `'open'` (`action_items`), `'submitted'` (`feedback`), `FALSE` (`is_pinned`, `is_read`).
- **Member 4 Referential Actions (`33` FKs):** `ON DELETE`: `15 RESTRICT`, `13 SET NULL`, `5 CASCADE`. `ON UPDATE`: all `33 CASCADE`.
- **Member 2/3 Referential Actions (`D-18`):** Review and finalize the 4 placeholder `Cascade` policies in M3 (`task_assignments`, `submission_files`, `submission_reviews`, `ai_reviews`) and confirm all `ON DELETE` rules before migration.

---

### 5. Rollback & Recovery Considerations

1. **Migration authoring workflow:** Always use `--create-only`, inspect SQL line-by-line (especially `IDENTITY` vs `SERIAL`, `CHECK`s, `ON DELETE`/`ON UPDATE`, partial uniques, and `DROP` absence), test first on a clean **disposable** PG 18.7 database.
2. **Member 4 existing test DB protection:** Never run central migrations against `club_tracking_member4_test` (leave Member 4's isolated verification database intact or clone/create a separate integration test DB).
3. **Down-migration / rollback order:** Drop in exact reverse wave order (Wave 5 triggers/constraints → Wave 4 M4 tables → Wave 3 M3 tasks/progress/submissions → Wave 2 M2/M3 org → Wave 1 root parents → Wave 0 enums). Note: PostgreSQL `IDENTITY` sequences advance non-transactionally even inside rolled-back transactions.
4. **Prisma drift protection:** Because Wave 5 custom SQL (`CHECK`s, partial uniques, triggers) lives outside Prisma DSL, verify `prisma migrate diff` understands/ignores them cleanly so subsequent migrations do not accidentally drop custom constraints.

---

## PART B — PHASE 9: SEED DATA, SAMPLE DATA & TEST QUERIES READINESS PLAN

### 1. Verified Stub States (All Untouched)

| File | Size | Current Contents | Status |
|---|---:|---|---|
| [seed.ts](file:///C:/Algebra/Algebraaaa/database/prisma/seed.ts) | `207 B` | 3-line TODO comment warning not to run while `schema.prisma` is a stub | **UNTOUCHED STUB** |
| [sample-data.sql](file:///C:/Algebra/Algebraaaa/database/database-scripts/sample-data.sql) | `617 B` | 10-line TODO + safety notes (isolated DB, `BEGIN/ROLLBACK`, fake data, FK order) | **UNTOUCHED STUB** |
| [test-queries.sql](file:///C:/Algebra/Algebraaaa/database/database-scripts/test-queries.sql) | `717 B` | 11-line TODO + read-only `SELECT` coverage checklist | **UNTOUCHED STUB** |

> **No assumptions made:** Zero passwords, password-hash formats, permission matrices, canonical role strings, or unapproved status values are assumed or inserted here.

---

### 2. Planned FK-Safe Seed / Sample Data Insertion Order

*(To be implemented ONLY after schema approval, Member 2/3 delivery, and migration execution.)*

| Step | Tables | Data Requirements & Safety Notes |
|---:|---|---|
| **1** | `roles`, `permissions`, `role_permissions` *(if `D-05` Opt C)* | Seed only **team-approved** role strings and **team-approved** permission matrix. No invented permissions. |
| **2** | `users` | Obviously fake test accounts only (`example.test` emails, placeholder non-secret password hashes — never real credentials). Include at least 1 non-member staff/admin user to verify `D-04` (`1:0..1`). |
| **3** | `teams`, `sections` *(if `D-07` Opt A)* | Sample club team(s) + approved section classifications (`FRONTEND`/`BACKEND`/`DATABASE` once casing approved in `D-07`/`D-17`). |
| **4** | `skills` *(if `D-06` Opt B)* | Master skill rows only if normalized option approved. |
| **5** | `members`, `member_skills` | Link student `users` (`1:1`), populate unique fake `student_usn` only per approved nullability/format (`D-06`). Verify non-member admin has NO `members` row (`D-04`). |
| **6** | `team_members` | Active membership row + historical ended membership row (after transfer) to verify approved `BR-02`/`D-01`. |
| **7** | `projects`, `project_teams`, `project_managers` *(if `D-09`)* | Project linked to team & creator/manager user; valid `start_date <= end_date`. |
| **8** | `tasks`, `task_assignments` *(if `D-11`)*, `task_comments` | Multiple tasks per member within one active project (`BR-08`/`BR-09`), assigned to valid `members.member_id`. |
| **9** | `progress_updates` / `submissions` *(canonical per `D-12`)*, `submission_files`, `submission_reviews`, `ai_reviews` *(if `D-13`)* | Valid `work_date`, `completion_percentage` (`0`, `50`, `100`), fake storage URLs (no secrets), human review separate from optional AI review. |
| **10** | Member 4 Wave 4 (`attendance_sessions` → `attendance`, `leave_requests`, `meetings` → `meeting_attendance`/`meeting_minutes`/`action_items`, `documents`, `announcements`, `notifications`, `communication`, `feedback`, `achievements`, `audit_logs`, `analytics_records`, `activities` → `activity_participants`) | Follow exact Member 4 tested dependency pattern (`BEGIN ... ROLLBACK` dry-run first, deterministic `M4_TEST_`-style tags). Note `communication.sender_id <> receiver_id`. |

---

### 3. Planned Read-Only Test Query & Negative Constraint Verification Matrix

For future `test-queries.sql` (read-only `SELECT`s) and disposable-DB `SAVEPOINT` negative tests:

| Area | Test Cases to Cover | Expected Result |
|---|---|---|
| **Group 1 Approved Rules** | `D-04`: staff `users` row with zero `members` row; duplicate `members.user_id` rejected. `D-01`/`BR-02`: member transfer retains historical `team_members` row while second concurrent active row is rejected. `D-03`: all PKs integer identity, no string IDs like `'001'`. | 0 orphans; duplicate active rejected; history retained |
| **Auth / RBAC (`D-05`)** | Duplicate `(user_id, role_id)` and `(role_id, permission_id)` rejected. | `UNIQUE` violation |
| **Tasks & Progress (`BR-09`–`BR-12`)** | Multiple tasks same member & project allowed; duplicate daily update `(member_id, task_id, work_date)` rejected; `completion_percentage = -1` / `101` rejected; `UPDATE`/`DELETE` on canonical daily log rejected (`BR-12`). | `UNIQUE` / `CHECK` / trigger errors |
| **Member 4 `CHECK`s (all 11)** | Invalid `attendance_status` (`'present'` lowercase vs `'Present'`), `end_time < start_time`, `check_out_at < check_in_at`, `leave.end_date < start_date`, invalid `leave.approval_status`, invalid `announcement_status`, `sender_id = receiver_id`, `feedback.rating = 0` or `6`, `analytics.period_end < period_start`. | All 11 rejected by PG `CHECK` |
| **Member 4 `UNIQUE`s (all 4)** | Duplicate `(member_id, session_id)` in `attendance`, `(meeting_id, member_id)` in `meeting_attendance`, second `meeting_minutes` for same `meeting_id`, duplicate `(activity_id, member_id)` in `activity_participants`. | All 4 rejected by PG `UNIQUE` |
| **Member 4 `FK`s & Cascades** | Delete parent `meetings` cascades to `meeting_attendance`/`meeting_minutes`/`action_items` and sets `documents.meeting_id = NULL`; delete `users` with `RESTRICT` child rejected; delete `users` cascades `notifications`. | Exact `ON DELETE` behavior confirmed |
| **Polymorphic & Hardening Checks** | Orphan/mismatched `reference_type/id`, `target_type/id`, `entity_type/id`, `metric_scope/id`; blank strings; `is_read = true AND read_at IS NULL`; `approval_status = 'approved' AND approved_by IS NULL`; unhashed/test-only credential audit. | Read-only `SELECT` returns expected diagnostics |
| **`BigInt` JSON Serialization** | Query `submission_files.file_size_bytes` (`> 2^31-1`) via Prisma/Node.js without raw `JSON.stringify` crash. | Safe string/number conversion verified |

---

## 4. What Must Be Approved Before Seed/Test Scripts Become Executable

- `D-05`: exact role strings & permission matrix
- `D-06`: `student_usn` requiredness/format, `skills` normalized table & `skill_level` values
- `D-07` & `D-17`: exact status/enum value sets & casing (incl. Member 4 Title Case vs lowercase)
- `D-12` & `D-13`: canonical daily log (`progress_updates` vs `submissions`) & review workflow
- `D-19`: timezone convention (UTC `TIMESTAMPTZ` vs local club TZ) for `work_date` day boundaries
- Member 2 & Member 3 finalized schemas + explicit authorization to create/seed a disposable integration DB.
