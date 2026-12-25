# Phase 3 – Requirements & Architecture Consistency Report

**Project:** Team Algebra – Club Tracking System  
**Workspace:** `C:\Algebra\Algebraaaa\database\`  
**Scope:** Cross-check Phase 1 (`BR-01`–`BR-18`), Group 1 approvals (`D-01`–`D-04`, `D-21`), Group 2 working recommendations (`D-05`–`D-08`), Member 2/3 reference drafts (`NOT STARTED`), and Member 4 verified 17-table design (`COMPLETED`).

---

## 1. Confirmed Business Rules Traceability (`BR-01`–`BR-18`)

*(Per approved **`D-01` Option A**, `BR-01`–`BR-18` are preserved verbatim without renumbering. New rules start at `BR-19` only with written stakeholder confirmation.)*

| Rule | Confirmed Statement ([business_rules.md](file:///C:/Algebra/Algebraaaa/database/database-docs/phase1/business_rules.md)) | Relevant Entities / Draft Refs | DB Enforcement Status |
|---|---|---|---|
| **BR-01** | Every student has an individual login account. | `users` (`email UNIQUE`), `members.user_id UNIQUE` (`D-04` **APPROVED**) | Drafted; awaits M2 implementation + `D-05` |
| **BR-02** | Each student belongs to only one team. **Approved `D-01` interpretation:** one *active* team membership at a time; team transfers permitted; historical team memberships retained. | `team_members` (partial unique active) vs. `members.team_id` | **`D-08` PENDING APPROVAL** *(working rec: Opt C)* |
| **BR-03** | Each team has `Frontend`, `Backend`, and `Database` sections. | PG enum (`D-07` Opt B rec) vs. `sections` table (`UNIQUE(team_id, name)`) | **`D-07` PENDING APPROVAL** *(working rec: Opt B)* |
| **BR-04** | Each student belongs to one section within their team. | Enum column on `members`/`team_members` OR composite FK `(team_id, section_id)` | **`D-07` / `D-08` PENDING APPROVAL** |
| **BR-05** | Admin and Project Manager can create projects. | `projects.created_by_user_id`, `roles`/`permissions` | **`D-05` / `D-20` PENDING APPROVAL** |
| **BR-06** | Project Manager and Team Leader can create and assign tasks. | `tasks.created_by_user_id`, `tasks.assigned_by_user_id` | **`D-05` / `D-20` PENDING APPROVAL** |
| **BR-07** | Each task is assigned to one student. | `tasks.assigned_to_member_id` (strictly N:1, NOT M:N) | Drafted; awaits M3 implementation + `D-11` |
| **BR-08** | A student can work on only one project at a time. | **No `student_projects` table exists in proposals** (NOT invented) | **`D-10` PENDING APPROVAL** *(structural gap!)* |
| **BR-09** | A student can have multiple tasks within their project. | `tasks` (no unique on `(project_id, assigned_to_member_id)`) | Drafted; awaits M3 implementation |
| **BR-10** | Students submit daily work updates. | `progress_updates` vs. `submissions` | **`D-12` PENDING APPROVAL** |
| **BR-11** | Only one daily work update allowed per student per task per day. | `UNIQUE(member_id, task_id, work_date)` on canonical table | **`D-12` & `D-19` (TZ) PENDING APPROVAL** |
| **BR-12** | Daily work updates cannot be edited after submission. | App check + proposed `BEFORE UPDATE OR DELETE` trigger | **`D-12` PENDING APPROVAL** |
| **BR-13** | Admin, Project Manager, and Team Leader can review and approve completed tasks. | `tasks.reviewed_*` vs. `submission_reviews` | **`D-13` & `D-20` PENDING APPROVAL** |
| **BR-14** | Only Admin can view all students' daily progress. | Scoped query / optional RLS | **`D-20` PENDING APPROVAL** |
| **BR-15** | Project Manager can view projects they manage and their progress. | `projects.manager_user_id` (+ `project_teams`) | **`D-09` & `D-20` PENDING APPROVAL** |
| **BR-16** | Team Leader can view students in their own team across all sections. | `teams.team_leader_id` / `team_members.is_leader` | **`D-08` & `D-20` PENDING APPROVAL** |
| **BR-17** | Students can view only their own progress. | `members.user_id = current_user` | **`D-20` PENDING APPROVAL** |
| **BR-18** | Students can upload project-related documents. | `documents` (`uploaded_by`, optional `project_id`, M4 verified) | M4 verified; **`D-14` PENDING APPROVAL** |

*(Unconfirmed rules note: No new `BR-19+` rules have been created. Member 4's 17 tables are formally included in MVP scope via approved **`D-21` Option B**, while specific attendance/leave/meeting business rules remain pending written stakeholder confirmation per `D-01` & `D-16`.)*

---

## 2. Analysis of the Seven Known Architecture Conflicts

### Conflict 1: `members.team_id` (M2) vs. `team_members` (M3)
- **Existing alternatives:** (M1) Direct `members.team_id`/`section_id` only; (M2) Both synchronized transactionally; (M3) `team_members` authoritative + partial unique active index.
- **Source files:** [member2-prisma-proposal.prisma](file:///C:/Algebra/Algebraaaa/database/modules/member2-prisma-proposal.prisma) L215–L216, [member3-prisma-proposal.prisma](file:///C:/Algebra/Algebraaaa/database/modules/member3-prisma-proposal.prisma) L136–L159, [teams.md](file:///C:/Algebra/Algebraaaa/database/modules/teams.md) §6–§7.
- **Requirement impact:** `BR-02` (**approved `D-01` interpretation: transfers permitted, history retained**) makes **M1 insufficient** unless history lives elsewhere.
- **Referential integrity impact:** Keeping both `members.team_id` and `team_members` risks divergent current-team records unless enforced transactionally.
- **Pros / Cons:** M3 = single source of truth + history + concurrency-safe partial unique, +1 join; M2 = fast direct read, dual-truth risk.
- **Decision dependency:** **`D-08`** *(working rec Option C retains `team_members`)* + **`D-07`**.
- **Recommended resolution *(NOT approved)*:** Make `team_members` authoritative for membership + history, removing duplicate `members.team_id`/`section_id` (or document strict transactional sync if both stay).
- **Implementation authorized?** **NO** (`D-08` pending team approval; M2/M3 `NOT STARTED`).

### Conflict 2: `teams.team_leader_id` vs. `team_members.is_leader`
- **Existing alternatives:** `teams.team_leader_id` only (`users` vs `members`); `team_members.is_leader` only; **both** (`D-08` working rec Option C).
- **Source files:** [member3-prisma-proposal.prisma](file:///C:/Algebra/Algebraaaa/database/modules/member3-prisma-proposal.prisma) L107 & L142, [teams.md](file:///C:/Algebra/Algebraaaa/database/modules/teams.md) §6.
- **Requirement impact:** `BR-16` (Team Leader views own team across all sections).
- **Referential integrity impact:** **High drift risk:** `teams.team_leader_id` can point to a user who left/transferred in `team_members`, or disagree with `team_members.is_leader = TRUE`.
- **Pros / Cons:** Dual columns give direct lookup + historical leader flags, but require an agreed consistency enforcement mechanism guaranteeing the leader is an active member of that team.
- **Decision dependency:** **`D-08`** *(working rec Option C — NOT approved)*.
- **Recommended resolution *(NOT approved)*:** Team must explicitly pick the `team_leader_id` target (`users` vs `members`), co-leader rule, and consistency mechanism before DDL.
- **Implementation authorized?** **NO** (`D-08` pending; do not invent enforcement mechanism).

### Conflict 3: `projects.manager_user_id` vs. `project_managers`
- **Existing alternatives:** `projects.manager_user_id` only; `project_managers` only (needs UNIQUE/partial unique); both.
- **Source files:** [member3-prisma-proposal.prisma](file:///C:/Algebra/Algebraaaa/database/modules/member3-prisma-proposal.prisma) L27 & L67–L80, [project-erd.md](file:///C:/Algebra/Algebraaaa/database/database-diagrams/project-erd.md), [projects.md](file:///C:/Algebra/Algebraaaa/database/modules/projects.md).
- **Requirement impact:** `BR-05`, `BR-15` (PM views projects they manage).
- **Referential integrity impact:** `project_managers` currently has **no UNIQUE or partial UNIQUE constraint** *(do NOT invent one until approved)*.
- **Pros / Cons:** Single column = zero duplication, fast `BR-15` query; table = multi-PM & history, +1 join.
- **Decision dependency:** **`D-09`** & **`D-21`**.
- **Recommended resolution *(NOT approved)*:** Keep `projects.manager_user_id` for MVP; defer `project_managers` unless multi-PM is confirmed.
- **Implementation authorized?** **NO** (`D-09` pending; M3 `NOT STARTED`).

### Conflict 4: `progress_updates` vs. `submissions`
- **Existing alternatives:** Clean split (`progress_updates` = immutable daily logs `BR-10`–`12`; `submissions` = final deliverables) vs. single unified table.
- **Source files:** [progress.md](file:///C:/Algebra/Algebraaaa/database/modules/progress.md) §4, [submissions.md](file:///C:/Algebra/Algebraaaa/database/modules/submissions.md) §3, [member3-prisma-proposal.prisma](file:///C:/Algebra/Algebraaaa/database/modules/member3-prisma-proposal.prisma) L243–L300, [progress-erd.md](file:///C:/Algebra/Algebraaaa/database/database-diagrams/progress-erd.md) L76.
- **Requirement impact:** `BR-10`, `BR-11`, `BR-12`, `BR-14`–`BR-17`.
- **Referential integrity impact:** Both currently carry `task_id`, `member_id`, `work_date`, `completion_percentage`, `work_description` — double-applying `BR-11`/`BR-12` causes contradictory schema rules.
- **Pros / Cons:** Split avoids trigger clash when updating review status; unified has 1 fewer table but clashes with `BR-12`.
- **Decision dependency:** **`D-12`** *(+ `D-11`, `D-19`)*.
- **Recommended resolution *(NOT approved)*:** Clean split + `BEFORE UPDATE OR DELETE` trigger on `progress_updates`.
- **Implementation authorized?** **NO** (`D-12` pending; M3 `NOT STARTED`).

### Conflict 5: `tasks.reviewed_*` vs. `submission_reviews`
- **Existing alternatives:** `tasks.reviewed_*` only; `submission_reviews` history only; lean combo (`submission_reviews` + `tasks.task_status`).
- **Source files:** [member3-prisma-proposal.prisma](file:///C:/Algebra/Algebraaaa/database/modules/member3-prisma-proposal.prisma) L178–L180 & L320–L338, [tasks.md](file:///C:/Algebra/Algebraaaa/database/modules/tasks.md) §6, [submissions.md](file:///C:/Algebra/Algebraaaa/database/modules/submissions.md) §6.
- **Requirement impact:** `BR-13` (Admin/PM/TL review and approve completed tasks).
- **Referential integrity impact:** Duplicating reviewer/remarks in both places risks conflicting approval outcomes.
- **Pros / Cons:** History table preserves reject→rework→approve cycles; single-row columns are simpler but overwrite prior remarks.
- **Decision dependency:** **`D-13`** *(+ `D-12`)*.
- **Recommended resolution *(NOT approved)*:** Lean combo (`submission_reviews` + `tasks.task_status`, dropping duplicate `tasks.reviewed_*`).
- **Implementation authorized?** **NO** (`D-13` pending; M3 `NOT STARTED`).

### Conflict 6: `project_history` vs. `audit_logs`
- **Existing alternatives:** Unified `audit_logs` (M4 verified, `JSONB`, polymorphic) vs. keeping both.
- **Source files:** [member3-prisma-proposal.prisma](file:///C:/Algebra/Algebraaaa/database/modules/member3-prisma-proposal.prisma) L82–L95, [member4-tables.sql](file:///C:/Algebra/Algebraaaa/database/database-scripts/member4-tables.sql) L455–L465.
- **Requirement impact:** Auditability across MVP (`D-21` **APPROVED** keeps `audit_logs` in MVP!).
- **Referential integrity impact:** `project_history` has a real FK to `projects`; `audit_logs` intentionally decouples via polymorphic `entity_type`/`entity_id` so audit logs survive parent changes.
- **Pros / Cons:** Unified `audit_logs` avoids duplicate `TEXT` vs `JSONB` systems; separate `project_history` enforces FK existence on project events only.
- **Decision dependency:** **`D-15`** *(M4 `audit_logs` confirmed in MVP by `D-21`)*.
- **Recommended resolution *(NOT approved)*:** Drop `project_history` and use unified `audit_logs`.
- **Implementation authorized?** **NO** (`D-15` pending).

### Conflict 7: `documents` (M4) vs. `submission_files` (M3)
- **Existing alternatives:** Separate tables (M4 preserved verbatim); shared `file_assets` table; merged into `documents`.
- **Source files:** [documents.md](file:///C:/Algebra/Algebraaaa/database/modules/documents.md) §3, [submissions.md](file:///C:/Algebra/Algebraaaa/database/modules/submissions.md) §7, [member4-tables.sql](file:///C:/Algebra/Algebraaaa/database/database-scripts/member4-tables.sql) L256–L278, [member3-prisma-proposal.prisma](file:///C:/Algebra/Algebraaaa/database/modules/member3-prisma-proposal.prisma) L302–L318.
- **Requirement impact:** `BR-18` (students upload project-related documents) — satisfied by M4 `documents`.
- **Referential integrity impact:** M4 `documents` has `file_location` (no `file_size_bytes`); M3 `submission_files` has `file_url` + `file_size_bytes BIGINT`.
- **Pros / Cons:** Separate preserves M4 verified baseline (`D-21`) and isolates ACL/immutability lifecycles; shared centralizes checksums/cleanup but alters M4 DDL.
- **Decision dependency:** **`D-14`** *(+ `D-22` `BigInt`)*.
- **Recommended resolution *(NOT approved)*:** Keep separate (optionally add `file_size_bytes BIGINT` to `documents` if upload caps apply).
- **Implementation authorized?** **NO** (`D-14` pending).

---

## 3. Preserved Constraints & Non-Invention Verification

Confirmed **NOT invented** anywhere in Member 1 deliverables:
1. **No `student_projects` table** added for `BR-08` (flagged as open gap under `D-10`).
2. **`member_skills.skill_id → skills.skill_id`** remains **conditional** until `D-06` is formally approved and Member 2 updates their proposal.
3. **No `UNIQUE` or partial `UNIQUE` constraint** invented on `project_managers`.
4. **No unsupported user FK** added to `project_teams` (erroneous line in `project-erd.md` L23 excluded).
5. **No FK invented** between `leave_requests` ↔ `attendance` or between `action_items` ↔ `tasks`.
6. **Polymorphic references** in `notifications.(reference_type, reference_id)`, `feedback.(target_type, target_id)`, `audit_logs.(entity_type, entity_id)`, and `analytics_records.(metric_scope, scope_id)` are explicitly documented as **non-FK columns**.

---

## 4. Stale Documentation Drift Log (Preserved — Do Not Overwrite Without Auth)

| File | Drift Observed | Action Taken |
|---|---|---|
| [database-hardening.md](file:///C:/Algebra/Algebraaaa/database/database-docs/database-hardening.md) | References old 11-table names (`meeting_attendees`, `messages`, `attendance_date`, `reviewed_by`, `reason`, `'excused'`) | Preserved untouched; logged under `D-16` |
| [member4_phase6_sqltools_execution_guide.md](file:///C:/Algebra/Algebraaaa/database/database-docs/member4_phase6_sqltools_execution_guide.md) | Still displays pre-repair `DO NOT EXECUTE` banner (Phase 6 later passed live 2026-12-25) | Preserved untouched (completed M4 artifact) |
| [member1_audit_report.md](file:///C:/Algebra/Algebraaaa/database/database-docs/member1_audit_report.md) & [member1_architecture_review.md](file:///C:/Algebra/Algebraaaa/database/database-docs/member1_architecture_review.md) | Dated 2026-12-12; reference 11 M4 tables, removed `Untitled-1.sql`, and starter M2/M3 docs | Preserved as historical records; superseded by Phase 1–10 reports |
| `database-docs/complete-erd.md` *(prompt mention)* | Actual repo path is [database-diagrams/complete-erd.md](file:///C:/Algebra/Algebraaaa/database/database-diagrams/complete-erd.md) | No duplicate file created in `database-docs/` |
