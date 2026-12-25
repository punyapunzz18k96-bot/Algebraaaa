# Phase 2 – Group 3 & Group 4 Technical Decision Brief (`D-09`–`D-20`, `D-22`)

**Project:** Team Algebra – Club Tracking System  
**Workspace:** `C:\Algebra\Algebraaaa\database\`  
**Companion To:** [member1_team_architecture_approval_pack.md](file:///C:/Algebra/Algebraaaa/database/database-docs/member1_team_architecture_approval_pack.md), [member1_team_architecture_meeting_record.md](file:///C:/Algebra/Algebraaaa/database/database-docs/member1_team_architecture_meeting_record.md), [member1_decision_register.md](file:///C:/Algebra/Algebraaaa/database/database-docs/member1_decision_register.md)

> [!IMPORTANT]
> **Status Notice**
> - **NO decision below is approved.** All **13** decisions (`D-09`–`D-15`, `D-16`–`D-20`, `D-22`) remain **`PENDING APPROVAL`** / **`NOT YET REVIEWED`**.
> - Formal approval count remains **`5 / 22`** (Group 1 only). Group 2 (`D-05`–`D-08`) holds **working recommendations only**.
> - Every recommendation below is labeled **`RECOMMENDATION ONLY — NOT APPROVED`**.

---

## Group 3 — Projects, Tasks, Progress, Reviews, Documents & Audit (`D-09`–`D-15`)

### D-09 — Project ↔ Team & Project Manager Relationships
- **Exact question:** Can one project span multiple teams? Can a project have multiple simultaneous Project Managers (or need PM assignment history)?
- **Real-life club example:** Suppose the club runs an annual *"Campus Portal"* project where Team Alpha handles backend APIs and Team Beta handles mobile UI. With `project_teams`, both teams attach cleanly to one project. If only one PM leads it, `projects.manager_user_id` answers *"which projects does Sarah manage?"* (`BR-15`) in one indexed lookup.
- **Options compared:**
  - *Project ↔ Team:* **PT1** `project_teams` M:N (`UNIQUE(project_id, team_id)`) — flexible multi-team collaboration + history (`assigned_at`/`removed_at`), +1 join, does **not** enforce `BR-08`. **PT2** `projects.team_id` — simpler, forbids multi-team projects.
  - *Project Manager:* **PM1** `projects.manager_user_id` only — simple `BR-15` query, max 1 PM/project. **PM2** `project_managers` (needs missing `UNIQUE`/partial unique!) — supports co-PMs & history, +1 table.
- **Schema impact:** Dropping `project_managers` removes 1 table & 2 FKs; **erroneous `users → project_teams` line in [project-erd.md](file:///C:/Algebra/Algebraaaa/database/database-diagrams/project-erd.md#L23) must be removed** unless `assigned_by_user_id` is added.
- **`RECOMMENDATION ONLY — NOT APPROVED`:** **PT1** (`project_teams`) + **PM1** (`projects.manager_user_id`).

### D-10 — One Active Project Per Student (`BR-08` Enforcement)
- **Exact question:** How is *"working on a project"* defined, can two teammates work on different projects, and which DB mechanism enforces `BR-08`?
- **Real-life club example:** Rahul is on Team Alpha building *Club Tracker*. Before assigning him a task on *Event Bot*, PostgreSQL should reject a second simultaneous active project assignment even if two admins click "Assign" at the same millisecond.
- **Options compared:**
  - **A.** New `student_projects` table with partial unique index `UNIQUE(member_id) WHERE assignment_status = 'active' AND ended_at IS NULL` — concurrency-safe, preserves history, allows teammates on different projects; +1 new table not yet in M2/M3 proposals. *(NOT invented in current ERD/schema.)*
  - **B.** Team-level partial unique `UNIQUE(team_id) WHERE removed_at IS NULL` on `project_teams` — zero new tables; **breaks** if two students on one team work on different projects.
  - **C.** Nullable `members.active_project_id` FK — zero new tables; loses project history.
  - **D.** App-layer check only — no DDL; vulnerable to race conditions & raw SQL bugs.
- **Schema impact:** Determines whether a new table (Option A), a partial unique index (Option B), a column (Option C), or app-only check (Option D) is added.
- **`RECOMMENDATION ONLY — NOT APPROVED`:** **Option A** if students can differ within a team or need project history; **Option B** only if strictly 1 active project per team.

### D-11 — Task Assignment (`task_assignments`) & `task_comments`
- **Exact question:** Do we need task reassignment history (`task_assignments`)? Should `deadline` be `DATE` or `TIMESTAMPTZ`? Are `task_comments` editable?
- **Real-life club example:** A Team Leader creates *"Build login API"* and assigns it to Priya (`BR-07`: strictly 1 student). If Priya goes on exam leave and the task moves to Arjun, `TA1` overwrites `tasks.assigned_to_member_id` (optionally logging the swap in `audit_logs`); `TA2` keeps an explicit reassignment row with `unassigned_at`.
- **Options compared:**
  - **TA1 (`tasks.assigned_to_member_id` only):** Matches `BR-07`, zero dual-truth risk, simpler `progress_updates` FKs; loses reassignment table history unless logged in `audit_logs`.
  - **TA2 (`task_assignments` history):** Drop `@@unique([task_id])` (M3 Prisma L217), add partial unique index `WHERE unassigned_at IS NULL`; full assignment history, +1 table & dual-truth risk if `tasks.assigned_to_member_id` stays.
  - **`deadline`:** `DATE` (simpler calendar day) vs. `TIMESTAMPTZ` (exact time-of-day cutoff).
  - **`task_comments`:** `comment_by_user_id → users.user_id` allows Admin/PM/TL/Student comments; `BR-12` immutability does not automatically apply to comments.
- **Schema impact:** Dropping `task_assignments` removes 1 table, 3 FKs, and `progress_updates.assignment_id`.
- **`RECOMMENDATION ONLY — NOT APPROVED`:** **TA1** for MVP + `comment_by_user_id → users.user_id`.

### D-12 — `progress_updates` vs. `submissions` (`BR-10`–`BR-12`)
- **Exact question:** Should daily updates (`progress_updates`) and completed-task submissions (`submissions`) be separate? Is `completion_percentage` (`0–100`) mandatory or optional? Should `BR-12` be enforced by a PostgreSQL trigger?
- **Real-life club example:** Every evening Priya logs *"Finished JWT middleware, 60%"* (`progress_updates`, immutable forever, max 1/day/task per `BR-11`/`BR-12`). On Friday when the task is done, she submits the final deliverable PR link + screenshot (`submissions` + `submission_files`), which a Team Leader may `reject` for fixes and later `approve` (mutable status!). Combining both in one table causes a trigger conflict when reviewers try to update `status`.
- **Options compared:**
  - **A (Clean split):** `progress_updates` = immutable daily logs (`BR-10`–`BR-12`, `UNIQUE(member_id, task_id, work_date)`, insert-only); `submissions` = final deliverables attaching `submission_files` & `submission_reviews` (drop duplicate daily columns from `submissions`). Zero lifecycle conflict; 2 tables.
  - **B (Unified table):** 1 table (`submissions` or `daily_work_updates`); fewer tables, **clashes** with `BR-12` immutability trigger when updating review `status`.
  - **Immutability:** **I1** PostgreSQL `BEFORE UPDATE OR DELETE` trigger + app check (strongest) vs. **I2** app-layer only.
- **Schema impact:** Decides which table owns `UNIQUE(member_id, task_id, work_date)`, `BR-12` trigger, and `BR-14`–`BR-17` progress queries.
- **`RECOMMENDATION ONLY — NOT APPROVED`:** **Option A** + **I1** (trigger on `progress_updates`).

### D-13 — Task Review/Approval Locus & Conditional `ai_reviews`
- **Exact question:** Must the DB store multiple approve/reject review rounds, and is AI evidence assessment (`ai_reviews`) in MVP?
- **Real-life club example:** Arjun submits *"Database schema"*. The Team Leader rejects it (*"Add index on foreign keys"*). Arjun resubmits; the PM approves it. With `submission_reviews`, both rounds remain preserved with actor, timestamp, and remarks.
- **Options compared:**
  - **R1 (`tasks.reviewed_*` only):** Drop `submission_reviews`; simple, loses prior rejection rounds.
  - **R2 (`submission_reviews` only) / R3 lean (`submission_reviews` history + `tasks.task_status` current state):** Preserves all rounds without duplicating `reviewed_by`/`reviewed_at`/`review_remarks` on `tasks`; +1 join for latest reviewer.
  - **AI-1 (defer `ai_reviews`)** vs. **AI-2 (include separately from human reviews)**.
- **Schema impact:** Dropping `ai_reviews` removes 1 speculative table & 1 FK; choosing R3 lean removes 3 duplicate columns on `tasks`.
- **`RECOMMENDATION ONLY — NOT APPROVED`:** **R3 (lean)** if rework loops apply (else **R1**) + **AI-1** (defer `ai_reviews`).

### D-14 — `documents` vs. `submission_files` (`BR-18`)
- **Exact question:** Keep Member 4 `documents` separate from Member 3 `submission_files`, or share a common file-storage table? Should `documents` add `file_size_bytes BIGINT`?
- **Real-life club example:** *"Club Code of Conduct.pdf"* and *"Architecture Spec v2.pdf"* belong in `documents` (visible club/project/meeting-wide, archivable). *"login_test_screenshot.png"* attached to a task submission belongs in `submission_files` (tied to task review evidence).
- **Options compared:**
  - **A (Separate):** Preserves M4 verified `documents` table verbatim; clean ACL/retention separation; slight metadata column duplication.
  - **B (Shared `file_assets`):** Single storage key/checksum/cleanup layer; alters M4 baseline + adds join.
  - **C (Merge into `documents`):** Nullable FK sprawl & mixed immutability/ACL rules.
- **Schema impact:** Option A keeps M4 `documents` (12 cols, 4 FKs, 6 explicit indexes) untouched.
- **`RECOMMENDATION ONLY — NOT APPROVED`:** **Option A** (optionally adding `file_size_bytes BIGINT CHECK (>= 0)` to `documents` if size caps apply).

### D-15 — Audit/History Consolidation (`project_history` vs. `audit_logs`)
- **Exact question:** Drop `project_history` in favor of Member 4's unified `audit_logs`, or keep both?
- **Real-life club example:** When a PM changes a project's `end_date`, `audit_logs` already records `actor_user_id`, `action='UPDATE'`, `entity_type='projects'`, `entity_id`, `old_values JSONB`, `new_values JSONB` — the same pattern used for leave approvals and attendance changes.
- **Options compared:**
  - **A (Single `audit_logs`):** Unified `JSONB` trail; preserves M4 verified table (`D-21`); drops redundant `project_history`; polymorphic `entity_id` has no DB FK (desirable so audit logs survive parent deletes).
  - **B (Keep both):** Real FK on `project_history.project_id`; duplicates audit logging & mixes `TEXT` vs `JSONB`.
- **Schema impact:** Dropping `project_history` removes 1 table & 2 FKs.
- **`RECOMMENDATION ONLY — NOT APPROVED`:** **Option A** (unified `audit_logs`).

---

## Group 4 — Member 4 Policies, Cross-Cutting Standards & Tooling (`D-16`–`D-20`, `D-22`)

### D-16 — Attendance & Leave Policies (Including `database-hardening.md`)
- **Exact question:** Confirm (1) session-based attendance, (2) leave overlap rule, (3) `>` vs `>=` on time windows, and (4) which adapted hardening CHECKs to add in central migration `0003`.
- **Real-life club example:** On Hackathon Saturday the club holds *two* sessions (morning check-in + afternoon demo). Session-based `attendance_sessions` + `attendance` handles both without conflict, unlike a single `attendance_date` row per day.
- **Options compared:** **A1** session-based (verified M4 baseline) vs **A2** daily-only; **L1** defer overlap vs **L2** `EXCLUDE USING gist` (`btree_gist`); **S1** no FK to `leave_requests` vs **S2** nullable `leave_id`; **H1** keep exact 11 CHECKs vs **H2** add targeted adapted CHECKs (`btrim()`, review-state pairing on `approved_by`/`reviewed_at`, read-state pairing on `notifications`/`communication`).
- **Schema impact:** Preserves M4 baseline cleanly; any adopted hardening CHECKs go into central migration SQL only (not Phase 6 artifacts).
- **`RECOMMENDATION ONLY — NOT APPROVED`:** **A1 + L1 + S1 + H2** (adapted to actual 17-table column names, **never** copied verbatim from stale `database-hardening.md`).

### D-17 — Canonical Status Enums, Naming & Casing
- **Exact question:** Standardize on lowercase `snake_case` everywhere, pick enum-vs-CHECK split, and approve exact allowed status values? *(Note `D-07` proposed uppercase `FRONTEND`/`BACKEND`/`DATABASE` — reconcile!)*
- **Real-life club example:** Right now `attendance.attendance_status` stores `'Present'`/`'On Leave'` (Title Case) while `leave_requests.approval_status` stores `'pending'`/`'approved'` (lowercase), and `meeting_attendance.attendance_status` has **no CHECK constraint** — forcing developers to remember per-table casing rules.
- **Options compared:** **E1** Prisma/PG `enum` (strong TS unions; harder to remove values) vs **E2** `VARCHAR` + `CHECK` (easy edits; matches M4 SQL) vs **E3** lookup tables (+1 join).
- **Schema impact:** Centralizes status governance across all 40 tables (note: changing M4 `'Present'` → `'present'` affects only the *new* central schema, not isolated `club_tracking_member4_test`).
- **`RECOMMENDATION ONLY — NOT APPROVED`:** Consistent casing across all modules + **E1** for fixed workflows / **E2** for extensible categories (*team must confirm exact value lists*).

### D-18 — Referential Action (`ON DELETE` / `ON UPDATE`) Policy
- **Exact question:** Approve tiered `RESTRICT` / `SET NULL` / `CASCADE` matrix (including switching M3 review/evidence FKs from `Cascade` to `Restrict`) and deactivation vs. hard-delete for users/members?
- **Real-life club example:** If a student graduates and someone mistakenly runs `DELETE FROM users WHERE user_id = 42`, `CASCADE` would silently erase their `BR-12` daily updates, attendance, leave history, documents, and messages. `RESTRICT` stops the delete and steers admins to deactivate (`account_status = 'inactive'`).
- **Options compared:** **A** tiered (`RESTRICT` on history/immutable/audit/parents; `SET NULL` on optional actor/context refs; `CASCADE` only on owned ephemeral/junction dependents like `notifications`, `meeting_*`, `activity_participants`); **B** `RESTRICT` everywhere; **C** broad `CASCADE` *(unsafe)*.
- **Schema impact:** Applies across all 76+ FKs; switches M3 `task_assignments`, `submission_files`, `submission_reviews`, `ai_reviews` from `Cascade` placeholder to `Restrict` if history must survive.
- **`RECOMMENDATION ONLY — NOT APPROVED`:** **Option A** (`ON UPDATE CASCADE` everywhere).

### D-19 — Naming Conventions & PostgreSQL Timezone Handling
- **Exact question:** What is the club's canonical IANA timezone (e.g., `Asia/Kolkata` or `UTC`)? Keep singular `communication` or rename to `communications`? Make all instant columns `TIMESTAMPTZ` (`@db.Timestamptz`)?
- **Real-life club example:** A student in India submits a daily update at **00:30 AM IST** (= 19:00 UTC previous day). Without one explicit club timezone, `BR-11` (`UNIQUE(member_id, task_id, work_date)`) locks the wrong calendar day.
- **Options compared:** **TZ1** `TIMESTAMPTZ` for all instants + `DATE` for calendar days + `TIME` only for scheduled clock windows + 1 confirmed IANA timezone; **TZ2** leave M2/M3 timezone-naive `TIMESTAMP(3)` *(silent shift bugs)*. **N1** uniform plural `snake_case` vs **N2** preserve `communication` singular as documented exception.
- **Schema impact:** Updates `8` plain M2 + `35` plain M3 `DateTime` fields to `@db.Timestamptz` and reconciles 3 nullable M4 `updated_at` columns (`leave_requests`, `meeting_minutes`, `action_items`).
- **`RECOMMENDATION ONLY — NOT APPROVED`:** **TZ1** + **N2** (preserving `communication` verbatim for M4 Phase 6 parity unless team approves renaming).

### D-20 — Access-Control Enforcement Locus (App Layer vs. PostgreSQL RLS)
- **Exact question:** Enforce `BR-05`, `BR-06`, `BR-13`, and `BR-14`–`BR-17` solely in the Node.js/Prisma backend for MVP, or add PostgreSQL Row-Level Security (RLS)?
- **Real-life club example:** When a Student requests `GET /progress`, the backend adds `WHERE member.user_id = currentUserId` (`BR-17`). RLS adds a second DB-layer wall that blocks leaking other students' rows even if a dev forgets that `WHERE` clause — at the cost of wrapping every pooled Prisma query in a `set_config` transaction.
- **Options compared:** **A** Backend/Prisma app layer + automated RBAC tests (idiomatic with Prisma pooling); **B** App layer + PG RLS (defense-in-depth; higher complexity).
- **Schema impact:** Determines whether migration `0003` contains RLS policies and guides `indexing-strategy.md`.
- **`RECOMMENDATION ONLY — NOT APPROVED`:** **Option A** for MVP with mandatory automated authorization tests for `BR-05`, `BR-06`, `BR-13`, `BR-14`–`BR-17`.

### D-22 — Prisma Major Version, Configuration & `BigInt` Handling
- **Exact question:** Which exact Prisma major/minor version will `backend/` and `database/` pin for PostgreSQL 18.7, where will `prisma.config.ts` (if Prisma 7) live, and how will `BigInt` (`file_size_bytes`) be serialized in JSON?
- **Real-life club example:** Inside `database/`, there is **no** `package.json`, lockfile, or `prisma.config.ts`. Prisma 6 puts `url = env("DATABASE_URL")` inside `schema.prisma`, whereas Prisma 7 moves it to `prisma.config.ts`. Writing the wrong block causes immediate `P1012` errors.
- **Options compared:** **V1 (Prisma 6.x)** matches existing `.env.example` & proposal files (verify PG 18.7 support); **V2 (Prisma 7.x)** uses `prisma.config.ts` & driver adapters (requires `backend/` alignment).
- **Schema impact:** Controls `generator` / `datasource` block of central [schema.prisma](file:///C:/Algebra/Algebraaaa/database/prisma/schema.prisma), `SERIAL` vs. `GENERATED BY DEFAULT AS IDENTITY` check (`D-03`), and `BigInt` API DTO contract (`D-14`).
- **`RECOMMENDATION ONLY — NOT APPROVED`:** Pin one shared version with `backend/` **before** editing `schema.prisma`.
