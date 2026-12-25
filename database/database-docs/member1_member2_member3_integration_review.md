# Phase 5 – Member 2 & Member 3 Integration Review (Reference Drafts Only)

**Project:** Team Algebra – Club Tracking System  
**Workspace:** `C:\Algebra\Algebraaaa\database\`  
**Author Role:** Member 1 – Database Team Leader  
**Mode:** **Read-only review.** Zero edits made to any Member 2 or Member 3 file.

> [!IMPORTANT]
> **Authoritative Status Update**
> - **Member 2 (Authentication & Member Management):** **`NOT STARTED`** — existing docs, ERDs, and [member2-prisma-proposal.prisma](file:///C:/Algebra/Algebraaaa/database/modules/member2-prisma-proposal.prisma) are **reference drafts only**, NOT completed implementation. Integration is **`BLOCKED — MEMBER DEPENDENCY`**.
> - **Member 3 (Projects, Teams, Tasks, Progress & Submissions):** **`NOT STARTED`** — existing docs, ERDs, and [member3-prisma-proposal.prisma](file:///C:/Algebra/Algebraaaa/database/modules/member3-prisma-proposal.prisma) are **reference drafts only**, NOT completed implementation. Integration is **`BLOCKED — MEMBER DEPENDENCY`**.

---

## Part A — Member 2 Reference Draft Review

**Files inspected:** [authentication.md](file:///C:/Algebra/Algebraaaa/database/modules/authentication.md), [members.md](file:///C:/Algebra/Algebraaaa/database/modules/members.md), [authentication-erd.md](file:///C:/Algebra/Algebraaaa/database/database-diagrams/authentication-erd.md), [member-erd.md](file:///C:/Algebra/Algebraaaa/database/database-diagrams/member-erd.md), [member2-prisma-proposal.prisma](file:///C:/Algebra/Algebraaaa/database/modules/member2-prisma-proposal.prisma) (`7` models, `6` wired `@relation`s, `3` unwired scalar FKs, `3` `@@unique`, `5` `@@index`).

### A.1 Verified Findings Classification
| Type | Finding | Exact Location | Decision / Action |
|---|---|---|---|
| **Verified defect** | Dual-mode clash inside `member_skills`: displays **both** `skill_id FK` (normalized) and `skill_name` (simple) simultaneously, and `skills` table is missing from Prisma proposal. | [member-erd.md](file:///C:/Algebra/Algebraaaa/database/database-diagrams/member-erd.md) L66–L74; [member2-prisma-proposal.prisma](file:///C:/Algebra/Algebraaaa/database/modules/member2-prisma-proposal.prisma) L252–L279 | `D-06` *(rec: Opt B `skills` + `member_skills.skill_id`)* — M2 to align once approved. |
| **Verified defect** | All `8` non-date `DateTime` fields (`9` total incl. `joining_date @db.Date`) **omit `@db.Timestamptz`**, defaulting to timezone-naive PostgreSQL `TIMESTAMP(3)` while docs specify `TIMESTAMPTZ`. | [member2-prisma-proposal.prisma](file:///C:/Algebra/Algebraaaa/database/modules/member2-prisma-proposal.prisma) L42–L43, L68–L69, L108, L151, L218–L219 | `D-19` — add `@db.Timestamptz` if approved. |
| **Verified defect** | `User.name` omits `@db.VarChar(255)` (unlike [authentication.md](file:///C:/Algebra/Algebraaaa/database/modules/authentication.md) §6). | [member2-prisma-proposal.prisma](file:///C:/Algebra/Algebraaaa/database/modules/member2-prisma-proposal.prisma) L38 | Standardize during integration. |
| **Potential defect** | `users.updated_at`, `roles.updated_at`, `members.updated_at` are `NOT NULL @updatedAt` in Prisma (no SQL `DEFAULT now()`), whereas docs mark `updated_at` NULL/pending. Raw SQL inserts omitting `updated_at` would fail. | [member2-prisma-proposal.prisma](file:///C:/Algebra/Algebraaaa/database/modules/member2-prisma-proposal.prisma) L43, L69, L219 | `D-19` — align `@updatedAt` + `DEFAULT now()`. |
| **Potential defect** | `account_status` and `member_status` have no `@default(...)` and no `CHECK`/enum allowlist. | [member2-prisma-proposal.prisma](file:///C:/Algebra/Algebraaaa/database/modules/member2-prisma-proposal.prisma) L41, L211 | `D-17` — confirm values & defaults. |
| **Missing requirement** | `members.team_id` (L215), `members.section_id` (L216), and `user_roles.assigned_by` (L112) are unwired scalar `Int` fields (no `@relation`). | [member2-prisma-proposal.prisma](file:///C:/Algebra/Algebraaaa/database/modules/member2-prisma-proposal.prisma) L112, L215–L216 | Wire after M3 delivery + `D-05`/`D-07`/`D-08`. |
| **Design question** | Canonical DB role strings (`'Project Manager'` vs `'project_manager'` vs `'ProjectManager'`) & agreed role-to-permission matrix. | [authentication.md](file:///C:/Algebra/Algebraaaa/database/modules/authentication.md) §3 | `D-05` + `D-17`. |
| **Pending team decision** | `student_usn` mandatory vs. optional + format; `skill_level` values; `D-05` multi-role + permissions; `D-06` normalized `skills`; `D-07` enum replacing `members.section_id`; `D-08` `team_members` replacing/syncing `members.team_id`. | — | Groups 2–4 (`D-05`–`D-08`, `D-17`–`D-19`). |
| **Recommendation** | Keep `members` / `member_id` (**already `APPROVED` `D-02`**), `users` `1:0..1` `members` (**already `APPROVED` `D-04`**), `INTEGER IDENTITY` (**already `APPROVED` `D-03`**), and fix the items above once M2 starts implementation. | — | Wait for Member 2 PR. |

*(No redundant `@@index` defects found in M2 Prisma proposal — `user_roles` indexes `[role_id]` only, `role_permissions` indexes `[permission_id]` only, `member_skills` omits redundant `[member_id]`!)*

### A.2 Member 2 Integration Placeholder Checklist (When M2 Delivers)
- [ ] Finalized `users` (`email UK`, `password_hash` hash-only, `account_status` allowlist, `@db.Timestamptz`, `@db.VarChar(255)` on `name`)
- [ ] Finalized `roles`, `user_roles` (incl. `assigned_by` FK decision), `permissions`, `role_permissions` (`D-05`)
- [ ] Finalized `members` (`member_id` PK, `user_id` FK UK, `student_usn`, `member_status`, alignment with `D-07`/`D-08`)
- [ ] Finalized `skills` + `member_skills` (`skill_id` FK vs. `skill_name`, `D-06`)
- [ ] Inverse `@relation` arrays coordinated with Member 3 & Member 4 (`17` M4 FKs → `users`, `7` M4 FKs → `members`)
- [ ] Member 2 sample data & negative constraint test cases (duplicate email, duplicate USN, duplicate `user_role`, duplicate `role_permission`, missing `user_id`)

---

## Part B — Member 3 Reference Draft Review

**Files inspected:** [projects.md](file:///C:/Algebra/Algebraaaa/database/modules/projects.md), [teams.md](file:///C:/Algebra/Algebraaaa/database/modules/teams.md), [tasks.md](file:///C:/Algebra/Algebraaaa/database/modules/tasks.md), [progress.md](file:///C:/Algebra/Algebraaaa/database/modules/progress.md), [submissions.md](file:///C:/Algebra/Algebraaaa/database/modules/submissions.md), [project-erd.md](file:///C:/Algebra/Algebraaaa/database/database-diagrams/project-erd.md), [task-erd.md](file:///C:/Algebra/Algebraaaa/database/database-diagrams/task-erd.md), [progress-erd.md](file:///C:/Algebra/Algebraaaa/database/database-diagrams/progress-erd.md), [member3-prisma-proposal.prisma](file:///C:/Algebra/Algebraaaa/database/modules/member3-prisma-proposal.prisma) (`15` models, `14` wired `@relation`s, `20` unwired scalar FKs, `4` `@@unique`, `48` `@@index`).

### B.1 Verified Findings Classification
| Type | Finding | Exact Location | Decision / Action |
|---|---|---|---|
| **Verified defect** | **Invalid Prisma DSL syntax:** single-line `generator client { ... }` and `datasource db { provider = "postgresql"; url = env("DATABASE_URL") }` with semicolon (`;` is invalid in Prisma schema). | [member3-prisma-proposal.prisma](file:///C:/Algebra/Algebraaaa/database/modules/member3-prisma-proposal.prisma) L15–L16 | Convert to multi-line blocks at integration (`D-22`). |
| **Verified defect** | **Erroneous ERD edge:** `users \|\|--o{ project_teams : "assigned"` has no backing user FK column on `project_teams`. | [project-erd.md](file:///C:/Algebra/Algebraaaa/database/database-diagrams/project-erd.md) L23, L46 | Remove edge unless `assigned_by_user_id` is explicitly approved (`D-09`). |
| **Verified defect** | **Aliased entity & unlinked box:** `assignments` used instead of `task_assignments`; `submissions` appears floating with zero relationship lines. | [progress-erd.md](file:///C:/Algebra/Algebraaaa/database/database-diagrams/progress-erd.md) L25, L55, L76 | Rename & wire once `D-11`/`D-12` approved. |
| **Verified defect** | **Redundant indexes overlapping `@@unique` leading columns:** `project_teams` (`@@index([project_id])`), `sections` (`@@index([team_id])`), `task_assignments` (`@@index([task_id])`), and `progress_updates` (`@@index([member_id])` & `@@index([member_id, task_id])`). | [member3-prisma-proposal.prisma](file:///C:/Algebra/Algebraaaa/database/modules/member3-prisma-proposal.prisma) L61–L62, L131–L132, L217–L218, L258/L261/L263 | Drop redundant indexes during central integration. |
| **Verified defect** | **All `35` non-date `DateTime` fields (`39` total incl. `4` `@db.Date`) omit `@db.Timestamptz`**, defaulting to timezone-naive `TIMESTAMP(3)`. | [member3-prisma-proposal.prisma](file:///C:/Algebra/Algebraaaa/database/modules/member3-prisma-proposal.prisma) (all models) | `D-19` — add `@db.Timestamptz` if approved. |
| **Verified defect** | **Missing `UNIQUE` on `project_managers`** — allows duplicate active `(project_id, manager_user_id)` rows. *(Do NOT invent one yet.)* | [member3-prisma-proposal.prisma](file:///C:/Algebra/Algebraaaa/database/modules/member3-prisma-proposal.prisma) L67–L80 | Resolve under `D-09` / `D-21`. |
| **Verified defect** | **Missing `BR-08` enforcement** — `project_teams` is team-level only; nothing enforces one active project per student. *(No `student_projects` invented.)* | [project-erd.md](file:///C:/Algebra/Algebraaaa/database/database-diagrams/project-erd.md) L17 | Resolve under `D-10`. |
| **Potential defect** | **Risky `onDelete: Cascade` placeholders** on `task_assignments` (L214), `submission_files` (L312), `submission_reviews` (L331), `ai_reviews` (L349) — risk wiping review/evidence history. | [member3-prisma-proposal.prisma](file:///C:/Algebra/Algebraaaa/database/modules/member3-prisma-proposal.prisma) L214, L312, L331, L349 | Review under `D-18` (rec: `Restrict`). |
| **Potential defect** | Cardinality discrepancy: `task-erd.md` L29 draws `tasks \|\|--o{ task_assignments` (`1:N`), while M3 Prisma L217 sets `@@unique([task_id])` (`1:0..1`). | [task-erd.md](file:///C:/Algebra/Algebraaaa/database/database-diagrams/task-erd.md) L29; M3 Prisma L217 | Align under `D-11`. |
| **Potential defect** | `20` unwired scalar FKs (`projects`, `project_managers`, `project_history`, `teams`, `team_members`, `tasks`, `task_assignments`, `task_comments`, `progress_updates`, `submissions`, `submission_files`, `submission_reviews`). | M3 Prisma L27–L323 | Wire with named `@relation`s once M2/M3 delivered. |
| **Conflicting relationship** | 6 overlapping areas: `members.team_id` vs `team_members`; `teams.team_leader_id` vs `is_leader`; `projects.manager_user_id` vs `project_managers`; `progress_updates` vs `submissions`; `tasks.reviewed_*` vs `submission_reviews`; `project_history` vs `audit_logs`. | M3 Prisma & docs | See [member1_architecture_consistency_report.md](file:///C:/Algebra/Algebraaaa/database/database-docs/member1_architecture_consistency_report.md) §2. |
| **Design question** | `tasks.deadline` (`DATE` vs `TIMESTAMPTZ`); `completion_percentage` required vs optional; `task_comments` editability; `file_size_bytes BIGINT` DTO contract (`D-22`). | `tasks.md`, `progress.md`, `submissions.md` | `D-11`, `D-12`, `D-22`. |
| **Recommendation** | Keep `BR-07` strictly `N:1` (never M:N); separate `ai_reviews` from human reviews if ever built; fix DSL/indexes/timestamps once M3 starts implementation and Groups 2–4 are approved. | — | Wait for Member 3 PR. |

### B.2 Member 3 Integration Placeholder Checklist (When M3 Delivers)
- [ ] Finalized `teams`, `team_members` (`BR-02` transfers + history per `D-01`), leader consistency (`D-08`), section enum/table (`D-07`)
- [ ] Finalized `projects`, `project_teams`, optional `project_managers` / `project_history` (`D-09`, `D-15`), `BR-08` enforcement (`D-10`)
- [ ] Finalized `tasks`, optional `task_assignments`, `task_comments` (`D-11`)
- [ ] Resolved `progress_updates` vs `submissions` (`BR-10`–`BR-12` + immutability trigger, `D-12`), `submission_files` (`D-14`), `submission_reviews` & conditional `ai_reviews` (`D-13`)
- [ ] Fixed Prisma multi-line blocks, `@db.Timestamptz`, redundant indexes, and `onDelete` policies (`D-18`, `D-19`, `D-22`)
- [ ] Inverse `@relation` arrays for Member 4 (`3` M4 FKs → `projects`: `documents`, `announcements`, `achievements`)
- [ ] Member 3 sample data & negative constraint test cases (`BR-02`, `BR-07`, `BR-08`, `BR-11`, `BR-12`, `0..100` pct, `file_size_bytes >= 0`, `end_date >= start_date`)
