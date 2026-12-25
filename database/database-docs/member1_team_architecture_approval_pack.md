# Gate 6 – Team Architecture Approval Pack (`D-01` through `D-22`)

**Project:** Team Algebra – Club Tracking System  
**Workspace:** `C:\Algebra\Algebraaaa\database\`  
**Prepared By:** Member 1 – Database Team Leader  
**Audience:** Members 1, 2, 3, 4 (plus Project Lead / Backend representative for `D-01`, `D-20`, `D-21`, `D-22`)  
**Status:** **FOR TEAM REVIEW & SIGN-OFF — 0 / 22 DECISIONS APPROVED**

> [!IMPORTANT]
> **Governance & Non-Approval Notice**
> - **Technical validation ≠ team approval.** Although [member1_complete_erd_blueprint.md](file:///C:/Algebra/Algebraaaa/database/database-docs/member1_complete_erd_blueprint.md) passed Gate 5 independent validation (`PASS`, zero blocking defects), **no decision in this pack is approved** until the team explicitly signs off in Section 4.
> - **No existing files were modified** by preparing this pack. [complete-erd.md](file:///C:/Algebra/Algebraaaa/database/database-diagrams/complete-erd.md), [schema.prisma](file:///C:/Algebra/Algebraaaa/database/prisma/schema.prisma), [ALL_FILES_MERGED.md](file:///C:/Algebra/Algebraaaa/database/ALL_FILES_MERGED.md), `prisma/migrations/`, and all Member 2, 3, and 4 files remain untouched.
> - All recommendations below are **Member 1 technical recommendations only — NOT approvals**.

---

## 1. Approval Meeting Overview

### 1.1 Project & Purpose
This pack consolidates all **22 open architecture decisions (`D-01`–`D-22`)** blocking central database integration for the **Team Algebra – Club Tracking System** (PostgreSQL 18 / 18.7 live-verified in isolated Member 4 test DB, Prisma ORM, Node.js, TypeScript). Its purpose is to let the database team review evidence, weigh trade-offs, and record explicit, dated sign-offs so Member 1 can proceed without guessing business rules or silently adopting provisional designs.

### 1.2 Why Architecture Approval Is Required Before Central Schema Integration
1. **Prevent rework & breaking migrations:** Decisions such as PK strategy (`D-03`), `members` vs. `students` (`D-02`), single vs. multi-role (`D-05`), `progress_updates` vs. `submissions` (`D-12`), and `TIMESTAMPTZ` / timezone (`D-19`) affect nearly every table and all 76+ foreign keys. Changing them after migrations and backend code exist is expensive.
2. **Eliminate overlapping sources of truth:** Seven duplicate/overlapping areas currently exist across Member 2, 3, and 4 proposals (see [member1_complete_erd_blueprint.md](file:///C:/Algebra/Algebraaaa/database/database-docs/member1_complete_erd_blueprint.md) §6 item 6).
3. **Protect confirmed requirements & data integrity:** `BR-01`–`BR-18` (including `BR-08` single active project, `BR-11` one update/student/task/day, `BR-12` immutability, and `BR-14`–`BR-17` visibility scoping) require deliberate structural enforcement rather than ad-hoc defaults.
4. **Honor team ownership:** Member 1 maintains central [schema.prisma](file:///C:/Algebra/Algebraaaa/database/prisma/schema.prisma) and `prisma/migrations/`, while Members 2–4 own module proposals. Formal approval ensures no member's work is silently overwritten (especially Member 4's verified 17-table Phase 6 baseline).

### 1.3 Current Validation Status of the Integrated ERD Blueprint
- **Gate 2:** Draft blueprint created at [member1_complete_erd_blueprint.md](file:///C:/Algebra/Algebraaaa/database/database-docs/member1_complete_erd_blueprint.md) (**40 candidate entities**, **77 unique FK edges**, **78 Mermaid `erDiagram` rel lines**, **12 subject areas**, **Member 4's 17-table baseline preserved verbatim**).
- **Gate 3:** Audited in [member1_erd_blueprint_validation_report.md](file:///C:/Algebra/Algebraaaa/database/database-docs/member1_erd_blueprint_validation_report.md) → **`PASS WITH CORRECTIONS`** (`C-01`–`C-10`).
- **Gate 4:** Corrections `C-01`–`C-10` applied to [member1_complete_erd_blueprint.md](file:///C:/Algebra/Algebraaaa/database/database-docs/member1_complete_erd_blueprint.md).
- **Gate 5:** Re-validated independently in [member1_erd_blueprint_final_validation_report.md](file:///C:/Algebra/Algebraaaa/database/database-docs/member1_erd_blueprint_final_validation_report.md) → **`PASS`** (`10/10` corrections verified, `0` syntax errors, `0` invented FKs, `0` blocking defects).

### 1.4 Technical Validation vs. Team Approval
Gate 5 `PASS` confirms **only** that the draft blueprint accurately reflects existing repo documents and is internally consistent with zero invented foreign keys or Mermaid errors. It does **not** confirm which competing alternatives to pick, which optional entities to keep or drop, or which business rules apply to unconfirmed modules. **Every `D-01`–`D-22` decision still requires explicit team sign-off.**

### 1.5 Key Missing Information Flagged Across Source Documents
- **Official "Final Responsibility & Work Allocation" PDF:** referenced in [member1_architecture_review.md](file:///C:/Algebra/Algebraaaa/database/database-docs/member1_architecture_review.md) §14, **absent** from `database/`.
- **Prisma package version & runtime config:** no `package.json` or `prisma.config.ts` exists inside `database/`; must be confirmed with `backend/` (`D-22`).
- **Canonical club IANA timezone:** not specified anywhere in `database/` (`D-12`, `D-16`, `D-19`).
- **Exact status allowlists / transitions:** unconfirmed for M2 (`account_status`, `member_status`, `skill_level`), M3 (`project_status`, `membership_status`, `task_status`, `priority`, `submissions.status`, `review_status`), and several M4 columns (`meeting_attendance.attendance_status`, `action_items.status`, `documents.document_status`, `notification_type`, `feedback.status`, `activity_status`).
- **Business confirmation for unconfirmed modules & rules:** Attendance, Leave (incl. overlap rule), Meetings, Communication, Supporting Modules (`D-01`, `D-16`, `D-21`), and whether AI evidence review (`ai_reviews`) is requested (`D-13`).

---

## 2. Decision Status Summary (`D-01` through `D-22`)

*(Statuses preserved verbatim from Gate 1 & [member1_decision_register.md](file:///C:/Algebra/Algebraaaa/database/database-docs/member1_decision_register.md). Passing Gate 5 validation did **not** promote any status.)*

| ID | Topic | Current Status | Confirmed Sub-Facts *(preserved, separate from open choice)* | Group |
|---|---|---|---|---|
| **D-01** | Confirmed rule list & provenance (`BR-01`–`BR-18` vs. 20 items) | **`PENDING APPROVAL`** | `BR-01`–`BR-18` are **`CONFIRMED`** in [business_rules.md](file:///C:/Algebra/Algebraaaa/database/database-docs/phase1/business_rules.md) | 1 |
| **D-02** | Canonical student table & PK (`members` vs. `students`) | **`PENDING APPROVAL`** | Every student has an individual login & profile (`BR-01`) | 1 |
| **D-03** | Primary-key strategy (`INTEGER IDENTITY` vs. `BIGINT` vs. `UUID`) | **`PROPOSED`** *(awaiting approval)* | Surrogate integer PK proposed in [member1_decision_register.md](file:///C:/Algebra/Algebraaaa/database/database-docs/member1_decision_register.md); **no approval date** | 1 |
| **D-04** | `users` ↔ `members` relationship & staff accounts | **`PENDING APPROVAL`** | `BR-01` individual login per student | 1 |
| **D-05** | Role strings & single-role vs. multi-role authentication | **`PENDING APPROVAL`** | 4 role names (`Admin`, `Project Manager`, `Team Leader`, `Student`) are **`CONFIRMED`** in prose | 2 |
| **D-06** | `members` profile attributes & `member_skills` modeling | **`PENDING APPROVAL`** | None for USN, department, phone, or skills | 2 |
| **D-07** | Team sections storage (`sections` table vs. enum) | **`PENDING APPROVAL`** | `BR-03` & `BR-04` (3 sections: `Frontend`, `Backend`, `Database`; 1/student) are **`CONFIRMED`** | 2 |
| **D-08** | Team membership, history & Team Leader assignment | **`PENDING APPROVAL`** | `BR-02` (1 team/student) & `BR-16` (TL own-team view) are **`CONFIRMED`** | 2 |
| **D-09** | Project ↔ Team & Project Manager relationships | **`PENDING APPROVAL`** | `BR-05` & `BR-15` (Admin/PM create; PM views managed) are **`CONFIRMED`** | 3 |
| **D-10** | One active project per student (`BR-08` enforcement) | **`PENDING APPROVAL`** | `BR-08` is **`CONFIRMED`**; DB mechanism unmodeled | 3 |
| **D-11** | Task assignment (`task_assignments`) & `task_comments` | **`PENDING APPROVAL`** | `BR-06`, `BR-07`, `BR-09` (PM/TL assign; 1 student/task; multi tasks/student) are **`CONFIRMED`** | 3 |
| **D-12** | `progress_updates` vs. `submissions` (`BR-10`–`BR-12`) | **`PENDING APPROVAL`** | `BR-10`, `BR-11`, `BR-12` (daily, 1/day, immutable) are **`CONFIRMED`** | 3 |
| **D-13** | Task review/approval locus & conditional `ai_reviews` | **`PENDING APPROVAL`** | `BR-13` (Admin/PM/TL review & approve completed tasks) is **`CONFIRMED`** | 3 |
| **D-14** | `documents` vs. `submission_files` (`BR-18`) | **`PENDING APPROVAL`** | `BR-18` (students upload project docs) is **`CONFIRMED`** | 3 |
| **D-15** | Audit/history consolidation (`project_history` vs. `audit_logs`) | **`PENDING APPROVAL`** | None | 3 |
| **D-16** | Attendance & Leave policies (incl. `database-hardening.md`) | **`PENDING APPROVAL`** | None in Phase 1 `BR-01`–`BR-18` (M4 17-table DDL verified in isolated test DB only) | 4 |
| **D-17** | Canonical status enums, naming & casing | **`PENDING APPROVAL`** | None | 4 |
| **D-18** | Referential action (`ON DELETE` / `ON UPDATE`) policy | **`PENDING APPROVAL`** | None approved centrally | 4 |
| **D-19** | Naming conventions & PostgreSQL timezone handling | **`PENDING APPROVAL`** | None approved centrally | 4 |
| **D-20** | Access-control enforcement locus (app layer vs. RLS) | **`PENDING APPROVAL`** | `BR-05`, `BR-06`, `BR-13`, `BR-14`–`BR-17` rules are **`CONFIRMED`**; enforcement layer open | 4 |
| **D-21** | Conditional & supporting modules scope (MVP vs. deferred) | **`PENDING APPROVAL`** | None | 1 |
| **D-22** | Prisma major version, configuration & `BigInt` handling | **`PENDING APPROVAL`** | Stack (`PostgreSQL 18`, `Prisma`, `Node.js`, `TypeScript`) is **`CONFIRMED`** | 4 |

---

## 3. Approval Sequence & Source-Supported Dependencies

Organize the approval meeting in this order so foundational decisions lock down before dependent design choices:

1. **Group 1 – Scope, Core Identity & Key Strategy (`D-01`, `D-02`, `D-03`, `D-04`, `D-21`)**
   - *Why first:* `D-01` & `D-21` define which modules/tables exist at all (especially whether Member 4's 17 tables are formally in scope beyond `BR-01`–`BR-18`). `D-02` fixes the canonical name referenced by **all** M2/M3/M4 tables (`member_id` vs `student_id`). `D-03` sets the PK/FK data type for every table and index. `D-04` governs whether every actor FK targets `users` vs. `members` across Groups 2–4.
2. **Group 2 – Authentication, Profiles & Team Organization (`D-05`, `D-06`, `D-07`, `D-08`)**
   - *Dependencies:* Depends on `D-02` (`members`) and `D-04` (`users` 1:0..1 `members`). `D-07` (`sections` table vs enum) and `D-08` (`team_members` vs `members.team_id/section_id` and TL model) directly shape `members`, `teams`, and `sections` needed by Group 3 (`BR-16` TL visibility, `BR-02`–`BR-04` constraints).
3. **Group 3 – Projects, Tasks, Progress, Reviews, Documents & Audit (`D-09`–`D-15`)**
   - *Dependencies:* Depends on `D-02` & `D-08` (`teams`/`members`). `D-10` (`BR-08` enforcement) interacts with `D-09` (`project_teams` cannot enforce per-student single active project alone). `D-12` (`progress_updates` vs `submissions`) depends partly on `D-11` (`task_assignments` / `assignment_id`) and determines whether `submission_reviews` (`D-13`) and `submission_files` (`D-14`) attach to a separate `submissions` table. `D-15` (`project_history` vs `audit_logs`) depends on `D-21` confirming `audit_logs` is in scope.
4. **Group 4 – Member 4 Policies, Cross-Cutting Standards & Tooling (`D-16`–`D-20`, `D-22`)**
   - *Dependencies:* `D-16` applies if `D-01`/`D-21` confirm Member 4 modules. `D-17` (status enums/casing) requires finalized table/module lists from Groups 1–3. `D-18` (`ON DELETE` matrix) requires final FK graph from Groups 2–3 (especially `task_assignments`, `submission_files`, `submission_reviews`, `BR-12` daily updates). `D-19` (naming + club timezone) governs `work_date` (`D-12`) and `session_date` (`D-16`). `D-20` (app vs RLS) locks down `BR-05`/`BR-06`/`BR-13`/`BR-14`–`BR-17` enforcement. `D-22` (Prisma version & runtime config) must be verified with `backend/` before Gate 7 schema authoring (`schema.prisma`).

---

## 4. Individual Decision Reviews (`D-01` through `D-22`)

### D-01. Confirmed Rule List & Provenance (`BR-01`–`BR-18` vs. 20 Items)
- **Requirement / Problem:** Phase 1 documents record 18 confirmed rules (`BR-01`–`BR-18`), while [member1_architecture_review.md](file:///C:/Algebra/Algebraaaa/database/database-docs/member1_architecture_review.md) checks against 20 items (adding "Attendance required" and "Meetings required"). Exact wording of `BR-02` ("only one team" vs. M3 "no multiple *active* teams") and `BR-13` ("review and approve" vs. "review completed tasks") also need written reconciliation.
- **Evidence & Sources:** [business_rules.md](file:///C:/Algebra/Algebraaaa/database/database-docs/phase1/business_rules.md), [requirements.md](file:///C:/Algebra/Algebraaaa/database/database-docs/phase1/requirements.md), [functional_requirements.md](file:///C:/Algebra/Algebraaaa/database/database-docs/phase1/functional_requirements.md), [phase1_summary.md](file:///C:/Algebra/Algebraaaa/database/database-docs/phase1/phase1_summary.md), [member1_architecture_review.md](file:///C:/Algebra/Algebraaaa/database/database-docs/member1_architecture_review.md) §3 & §14, [teams.md](file:///C:/Algebra/Algebraaaa/database/modules/teams.md). *Missing:* official allocation PDF not in repo.
- **Alternatives:**
  - **A.** Preserve `BR-01`–`BR-18` verbatim; append new numbered rules (`BR-19+`) only after written stakeholder confirmation.
  - **B.** Retroactively renumber Phase 1 to 20 items without provenance note.
  - **C.** Defer all unconfirmed Member 4 rules (attendance, leave, meetings, communication, supporting) out of Phase 1.
- **Pros / Cons:**
  - *A:* **Pros:** Preserves existing cross-references & audit trail; prevents inventing rules. **Cons:** Requires stakeholder confirmation step before editing Phase 1.
  - *B:* **Pros:** Immediately matches 20-item checklist. **Cons:** Breaks existing `BR-xx` references; hides provenance gap.
  - *C:* **Pros:** Strictly adheres to existing Phase 1 file. **Cons:** Leaves Member 4's verified 17-table design without formal rule backing.
- **Recommendation *(RECOMMENDATION ONLY — NOT APPROVED)*:** Option **A** — keep `BR-01`–`BR-18` intact and append confirmed rules (`BR-19+`) with source provenance.
- **Affected:** All 6 `database-docs/phase1/` files, [business_rules_constraint_mapping.md](file:///C:/Algebra/Algebraaaa/database/database-docs/phase2/business_rules_constraint_mapping.md), [member1_architecture_review.md](file:///C:/Algebra/Algebraaaa/database/database-docs/member1_architecture_review.md), [member1_audit_report.md](file:///C:/Algebra/Algebraaaa/database/database-docs/member1_audit_report.md); Member 4 tables (excluding `documents` which is `BR-18`).
- **Question for Team:** Which rules beyond `BR-01`–`BR-18` (Attendance, Leave, Meetings, Announcements, Notifications, Communication, Feedback, Achievements, Audit, Analytics, Activities) are officially confirmed, and is `BR-02` strict (no transfers) or active-only (history allowed)?
- **Current Approval Status:** `PENDING APPROVAL` (`BR-01`–`BR-18` are `CONFIRMED`)
- **Team Discussion Notes:** *(blank)*

---

### D-02. Canonical Student Table & PK (`members` vs. `students`)
- **Requirement / Problem:** Business rules use "student", while all 3 Prisma proposals, all 7 module ERDs, and Member 4's verified SQL use `members` / `member_id`.
- **Evidence & Sources:** [business_rules.md](file:///C:/Algebra/Algebraaaa/database/database-docs/phase1/business_rules.md), [system_users.md](file:///C:/Algebra/Algebraaaa/database/database-docs/phase1/system_users.md), [member1_decision_register.md](file:///C:/Algebra/Algebraaaa/database/database-docs/member1_decision_register.md) (illustrative `student_id`), [member2-prisma-proposal.prisma](file:///C:/Algebra/Algebraaaa/database/modules/member2-prisma-proposal.prisma), [member3-prisma-proposal.prisma](file:///C:/Algebra/Algebraaaa/database/modules/member3-prisma-proposal.prisma), [member4-tables.sql](file:///C:/Algebra/Algebraaaa/database/database-scripts/member4-tables.sql) (7 FKs to `members(member_id)`).
- **Alternatives:**
  - **A.** Standardize on `members` / `member_id` in DB/Prisma/ERDs and document mapping to "student".
  - **B.** Rename everything to `students` / `student_id` across all proposals, ERDs, and SQL.
  - **C.** Keep `members` table and add a read-only SQL view `students` aliasing it.
- **Pros / Cons:**
  - *A:* **Pros:** Zero churn across M2/M3/M4; preserves Member 4 Phase 6 baseline; extensible to non-student members. **Cons:** Minor naming gap vs. prose "student".
  - *B:* **Pros:** Literal match to `BR-01`–`BR-18` prose. **Cons:** Rewrites all 3 proposals, 6 ERDs, and invalidates Member 4's verified test scripts.
  - *C:* **Pros:** Satisfies both vocabularies. **Cons:** Adds unnecessary DB view and potential developer confusion.
- **Recommendation *(RECOMMENDATION ONLY — NOT APPROVED)*:** Option **A** (`members` / `member_id`).
- **Affected:** `members`, every table with `member_id` / `assigned_to_member_id` (M2/M3/M4), 6 ERDs, `BR-01`, `BR-02`, `BR-04`, `BR-07`–`BR-12`, `BR-14`–`BR-18`.
- **Question for Team:** Do we approve `members` (`member_id`) as the canonical table and key name across the central schema, docs, and API contracts?
- **Current Approval Status:** `PENDING APPROVAL`
- **Team Discussion Notes:** *(blank)*

---

### D-03. Primary-Key Strategy (`INTEGER IDENTITY` vs. `BIGINT` vs. `UUID`)
- **Requirement / Problem:** Select the global surrogate PK data type, generation mechanism, and naming pattern.
- **Evidence & Sources:** [member1_decision_register.md](file:///C:/Algebra/Algebraaaa/database/database-docs/member1_decision_register.md) (`Proposed – Awaiting Team Approval`: `INTEGER GENERATED BY DEFAULT AS IDENTITY`, `<entity>_id`, real integers, no zero-padded strings); [primary_key_identification.md](file:///C:/Algebra/Algebraaaa/database/database-docs/phase2/primary_key_identification.md); all 3 Prisma proposals (`Int @id @default(autoincrement())`); [member4-tables.sql](file:///C:/Algebra/Algebraaaa/database/database-scripts/member4-tables.sql) (17 verified identity PKs). *Note:* Prisma `@default(autoincrement())` can emit `SERIAL` instead of `IDENTITY` (verify under `D-22`).
- **Alternatives:**
  - **A.** `INTEGER` + PostgreSQL `GENERATED BY DEFAULT AS IDENTITY` (`<entity>_id`). *(Byte sizes like `file_size_bytes` remain `BIGINT`.)*
  - **B.** `BIGINT` + `GENERATED BY DEFAULT AS IDENTITY` (`BigInt` in Prisma).
  - **C.** `UUID` (`uuid` type, 16-byte keys, `@default(uuid())`).
  - **D.** Natural keys (e.g., `email`) or composite PKs on junction tables.
- **Pros / Cons:**
  - *A:* **Pros:** Compact (4 B), fast B-tree joins, sequential inserts, matches all M2/M3/M4 drafts & M4 baseline. **Cons:** ~2.1B row cap per table; reveals rough row counts if exposed publicly; hard to merge multi-DB inserts.
  - *B:* **Pros:** Eliminates 32-bit overflow risk (`audit_logs`). **Cons:** Double PK/FK width (8 B); requires `BigInt` JSON serialization handling across backend.
  - *C:* **Pros:** Globally unique; opaque; safe for offline/distributed generation. **Cons:** 4× larger keys (16 B); random v4 fragments B-tree inserts; harder debugging; rewrites all M2/M3/M4 drafts.
  - *D:* **Pros:** Saves surrogate column on junctions/natural entities. **Cons:** Natural values change; composite FKs complicate Prisma relations.
- **Recommendation *(RECOMMENDATION ONLY — NOT APPROVED)*:** Option **A** (`INTEGER GENERATED BY DEFAULT AS IDENTITY`, keeping separate `UNIQUE` constraints for business uniqueness; optionally evaluate `BIGINT` only for `audit_logs` if extreme scale is expected).
- **Affected:** All 40 candidate entities, all 77 FK edges, all ERDs, [primary_key_identification.md](file:///C:/Algebra/Algebraaaa/database/database-docs/phase2/primary_key_identification.md), [member1_decision_register.md](file:///C:/Algebra/Algebraaaa/database/database-docs/member1_decision_register.md).
- **Question for Team:** Do we approve `INTEGER GENERATED BY DEFAULT AS IDENTITY` (`<entity>_id`) globally (and require migration SQL customization if Prisma emits `SERIAL`), or select `BIGINT` / `UUID`?
- **Current Approval Status:** `PROPOSED` *(Member 1 decision register — awaiting team approval & date)*
- **Team Discussion Notes:** *(blank)*

---

### D-04. `users` ↔ `members` Relationship & Staff Accounts
- **Requirement / Problem:** Determine whether authentication (`users`) and student profiles (`members`) stay separated (`1:0..1` vs `1:1`) or merged, and whether Admin/PM/TL must also be students.
- **Evidence & Sources:** [system_users.md](file:///C:/Algebra/Algebraaaa/database/database-docs/phase1/system_users.md) (pending whether Admin/PM/TL are also students), [authentication-erd.md](file:///C:/Algebra/Algebraaaa/database/database-diagrams/authentication-erd.md), [member-erd.md](file:///C:/Algebra/Algebraaaa/database/database-diagrams/member-erd.md), [member2-prisma-proposal.prisma](file:///C:/Algebra/Algebraaaa/database/modules/member2-prisma-proposal.prisma) L46 & L199 (`members.user_id Int @unique`), [member4-tables.sql](file:///C:/Algebra/Algebraaaa/database/database-scripts/member4-tables.sql) (actor FKs → `users`; participation FKs → `members`).
- **Alternatives:**
  - **A.** `users` **1:0..1** `members` (`members.user_id NOT NULL UNIQUE`). Non-student Admins/PMs exist in `users` without requiring fake `team_id`/`section_id`.
  - **B.** Strict **1:1** (every `user` always has a `member` row).
  - **C.** Merge `users` and `members` into one table with nullable student fields.
- **Pros / Cons:**
  - *A:* **Pros:** Clean auth/profile separation; protects `password_hash` from profile queries; no dummy teams for staff; matches all 3 proposals. **Cons:** Extra join for display name/email; app must create `members` transactionally for `Student` role.
  - *B:* **Pros:** Simpler assumption that every user is a member. **Cons:** Forces dummy team/section assignments for non-student Admins/PMs (violating `BR-02`/`BR-04` intent).
  - *C:* **Pros:** Fewer joins. **Cons:** Wide nullable table; mixes credential security with academic profile; breaks all 3 proposals & M4 FKs.
- **Recommendation *(RECOMMENDATION ONLY — NOT APPROVED)*:** Option **A** (`users` 1:0..1 `members`).
- **Affected:** `users`, `members`, all M3/M4 actor & member FKs, [authentication-erd.md](file:///C:/Algebra/Algebraaaa/database/database-diagrams/authentication-erd.md), [member-erd.md](file:///C:/Algebra/Algebraaaa/database/database-diagrams/member-erd.md), `BR-01`, `BR-02`, `BR-04`.
- **Question for Team:** Can Admins, Project Managers, or Team Leaders be non-students (requiring `users` rows without `members` rows)?
- **Current Approval Status:** `PENDING APPROVAL`
- **Team Discussion Notes:** *(blank)*

---

### D-05. Role Strings & Single-Role vs. Multi-Role Authentication
- **Requirement / Problem:** Resolve role name DB strings (`'Project Manager'` vs `'ProjectManager'` vs `'project_manager'`), single-role (`users.role_id`) vs. multi-role (`user_roles`), inclusion of `permissions`/`role_permissions`, and whether `user_roles.assigned_by` has an FK.
- **Evidence & Sources:** [system_users.md](file:///C:/Algebra/Algebraaaa/database/database-docs/phase1/system_users.md), [member1_audit_report.md](file:///C:/Algebra/Algebraaaa/database/database-docs/member1_audit_report.md) §5 #1, [authentication.md](file:///C:/Algebra/Algebraaaa/database/modules/authentication.md) §3 (11 proposed permissions mapped to `BR-05`/`06`/`10`/`13`–`18`), [member2-prisma-proposal.prisma](file:///C:/Algebra/Algebraaaa/database/modules/member2-prisma-proposal.prisma) L64–L175 (`assigned_by Int?` unwired).
- **Alternatives:**
  - *Strings:* (S1) `'admin'`, `'student'`, `'project_manager'`, `'team_leader'`; (S2) `'Admin'`, `'Student'`, `'Project Manager'`, `'Team Leader'`; (S3) `'ProjectManager'`/`'TeamLeader'` (PascalCase).
  - *Cardinality:* (R1) Single-role `users.role_id → roles` (drop `user_roles`); (R2) Multi-role `user_roles` junction (`UNIQUE(user_id, role_id)`).
  - *Permissions:* (P1) Include `permissions` + `role_permissions`; (P2) Defer both tables and enforce roles in backend middleware.
- **Pros / Cons:**
  - *S1:* **Pros:** Matches lowercase snake_case DB conventions (`D-17`). **Cons:** Requires display label mapping in UI.
  - *S2:* **Pros:** Matches confirmed prose verbatim. **Cons:** Mixed case + spaces in SQL constants.
  - *S3:* **Pros:** No spaces. **Cons:** Matches neither prose nor SQL snake_case.
  - *R1:* **Pros:** Simpler JWT/queries; no role-precedence conflicts. **Cons:** Cannot give a `Student` the `Team Leader` role simultaneously without losing `Student` permissions or duplicating logins (violates `BR-01`).
  - *R2:* **Pros:** Supports dual-hat student leaders naturally + tracks `assigned_by`/`created_at`. **Cons:** Extra join; backend must combine visibility rules (`BR-14`–`BR-17`).
  - *P1:* **Pros:** Documents RBAC matrix in DB seed data; flexible. **Cons:** 2 extra tables to maintain if roles never change.
  - *P2:* **Pros:** Leaner schema for MVP. **Cons:** Permission logic lives solely in code.
- **Recommendation *(RECOMMENDATION ONLY — NOT APPROVED)*:** **S1** (or S2 if team prefers exact prose), **R2** *only if* a user can hold multiple roles (e.g., `Student` + `Team Leader`, wiring `assigned_by → users`), otherwise **R1**; **P1** if dynamic/auditable RBAC is wanted, else **P2**.
- **Affected:** `users`, `roles`, `user_roles`, `permissions`, `role_permissions`; [authentication-erd.md](file:///C:/Algebra/Algebraaaa/database/database-diagrams/authentication-erd.md), [authentication.md](file:///C:/Algebra/Algebraaaa/database/modules/authentication.md), [member2-prisma-proposal.prisma](file:///C:/Algebra/Algebraaaa/database/modules/member2-prisma-proposal.prisma).
- **Question for Team:** (1) Can a user hold multiple roles simultaneously? (2) Are `permissions` + `role_permissions` in MVP? (3) Which exact DB role strings do we standardize on? (4) Should `user_roles.assigned_by` have an FK to `users`?
- **Current Approval Status:** `PENDING APPROVAL` *(4 role names in prose are `CONFIRMED`)*
- **Team Discussion Notes:** *(blank)*

---

### D-06. `members` Profile Attributes & `member_skills` Modeling
- **Requirement / Problem:** Decide `student_usn` requiredness/format, optional profile fields (`department`, `phone`, `joining_date`), and resolve the dual-mode clash in [member-erd.md](file:///C:/Algebra/Algebraaaa/database/database-diagrams/member-erd.md) (`skill_id` + `skill_name` shown together).
- **Evidence & Sources:** [members.md](file:///C:/Algebra/Algebraaaa/database/modules/members.md) §3 & §6, [member-erd.md](file:///C:/Algebra/Algebraaaa/database/database-diagrams/member-erd.md) L66–L79, [member2-prisma-proposal.prisma](file:///C:/Algebra/Algebraaaa/database/modules/member2-prisma-proposal.prisma) L202–L280 (uses `student_usn String? @unique` and simple `skill_name`; omits `skills`). *Missing:* USN format & whether skills are required are not in `BR-01`–`BR-18`.
- **Alternatives:**
  - *USN & profile:* (U1) Keep `student_usn` nullable `UNIQUE`, `department`/`phone`/`joining_date` nullable; (U2) Make `student_usn` `NOT NULL UNIQUE`; (U3) Drop unconfirmed optional fields.
  - *Skills:* (K1) Simple `member_skills(member_id, skill_name, skill_level)`, drop `skills`; (K2) Normalized `skills` + `member_skills(member_id, skill_id, skill_level)`; (K3) Defer skills from MVP.
- **Pros / Cons:**
  - *U1:* **Pros:** Prevents duplicate USNs without blocking non-USN entries. **Cons:** Allows records with missing USN.
  - *U2:* **Pros:** Guarantees every student has a USN. **Cons:** Fails if any member lacks a USN or is pre-registered.
  - *U3:* **Pros:** Minimal schema. **Cons:** Loses useful profile fields later.
  - *K1:* **Pros:** Matches M2 Prisma proposal; fewer joins. **Cons:** Allows typo duplicates (`Postgres` vs `PostgreSQL`).
  - *K2:* **Pros:** Clean catalog & reliable skill filtering. **Cons:** Extra table & lookup UX; must be added to M2 Prisma proposal.
  - *K3:* **Pros:** Smallest MVP schema. **Cons:** Requires later additive migration if skill tracking is needed.
- **Recommendation *(RECOMMENDATION ONLY — NOT APPROVED)*:** **U1** + **K2** (if skill search/matching is planned) or **K1** (for minimal MVP); remove the dual `skill_id`/`skill_name` overlap in [member-erd.md](file:///C:/Algebra/Algebraaaa/database/database-diagrams/member-erd.md).
- **Affected:** `members`, `member_skills`, conditional `skills`; [member-erd.md](file:///C:/Algebra/Algebraaaa/database/database-diagrams/member-erd.md), [members.md](file:///C:/Algebra/Algebraaaa/database/modules/members.md), [member2-prisma-proposal.prisma](file:///C:/Algebra/Algebraaaa/database/modules/member2-prisma-proposal.prisma).
- **Question for Team:** Is `student_usn` mandatory or optional (and what format applies)? Should `member_skills` be simple (`skill_name`), normalized (`skills` + `skill_id`), or deferred?
- **Current Approval Status:** `PENDING APPROVAL`
- **Team Discussion Notes:** *(blank)*

---

### D-07. Team Sections Storage (`sections` Table vs. Enum)
- **Requirement / Problem:** Choose physical representation for `Frontend`, `Backend`, `Database` (`BR-03`) and how to enforce that a student's section belongs to their own team (`BR-04`).
- **Evidence & Sources:** [business_rules.md](file:///C:/Algebra/Algebraaaa/database/database-docs/phase1/business_rules.md) (`BR-03`, `BR-04`), [teams.md](file:///C:/Algebra/Algebraaaa/database/modules/teams.md), [member2-prisma-proposal.prisma](file:///C:/Algebra/Algebraaaa/database/modules/member2-prisma-proposal.prisma) L216 (`section_id Int`), [member3-prisma-proposal.prisma](file:///C:/Algebra/Algebraaaa/database/modules/member3-prisma-proposal.prisma) L120–L134 (`sections` table with `UNIQUE(team_id, name)`).
- **Alternatives:**
  - **A.** Keep `sections` table (`UNIQUE(team_id, name)` + `CHECK`/enum for 3 names) + `UNIQUE(team_id, section_id)` + composite FK `(team_id, section_id)` from `members` (and `team_members` if kept).
  - **B.** Drop `sections` table; use PostgreSQL `enum section_name` directly on `members` (and `team_members`).
- **Pros / Cons:**
  - *A:* **Pros:** Matches M2/M3 proposals; extensible for section-level metadata; composite FK enforces `BR-04` in DB. **Cons:** Requires creating/seeding 3 rows for every new team; extra join.
  - *B:* **Pros:** Cross-team mismatch is impossible; zero missing-section bugs; fewer joins. **Cons:** Rewrites `section_id` in M2/M3 drafts & ERDs; harder to attach section-specific columns later.
- **Recommendation *(RECOMMENDATION ONLY — NOT APPROVED)*:** Option **A** if per-section metadata could be added later (or to avoid rewriting M2/M3 drafts); Option **B** if sections will strictly remain the 3 fixed labels forever.
- **Affected:** `sections`, `teams`, `members`, `team_members`; [member-erd.md](file:///C:/Algebra/Algebraaaa/database/database-diagrams/member-erd.md), [progress-erd.md](file:///C:/Algebra/Algebraaaa/database/database-diagrams/progress-erd.md), [teams.md](file:///C:/Algebra/Algebraaaa/database/modules/teams.md), M2 & M3 Prisma proposals; `BR-03`, `BR-04`, `BR-16`.
- **Question for Team:** Should sections be stored as a relational `sections` table (with composite FK guarding `BR-04`) or as a fixed PostgreSQL `enum`?
- **Current Approval Status:** `PENDING APPROVAL` *(`BR-03` & `BR-04` are `CONFIRMED`)*
- **Team Discussion Notes:** *(blank)*

---

### D-08. Team Membership, History & Team Leader Assignment
- **Requirement / Problem:** Resolve the overlapping source of truth between `members.team_id`/`section_id` (M2) and `team_members` (M3), and between `teams.team_leader_id` and `team_members.is_leader`.
- **Evidence & Sources:** [business_rules.md](file:///C:/Algebra/Algebraaaa/database/database-docs/phase1/business_rules.md) (`BR-02`, `BR-16`), [member2-prisma-proposal.prisma](file:///C:/Algebra/Algebraaaa/database/modules/member2-prisma-proposal.prisma) L215–L216, [member3-prisma-proposal.prisma](file:///C:/Algebra/Algebraaaa/database/modules/member3-prisma-proposal.prisma) L103–L159, [teams.md](file:///C:/Algebra/Algebraaaa/database/modules/teams.md) §6–§7.
- **Alternatives:**
  - *Membership:* (M1) Direct `members.team_id`/`section_id` only (drop `team_members`); (M2) Both (`members.*` authoritative + `team_members` history log updated transactionally); (M3) `team_members` authoritative with partial unique index `UNIQUE(member_id) WHERE membership_status = 'active' AND left_at IS NULL` (drop `members.team_id`/`section_id`).
  - *Team Leader:* (L1) `teams.team_leader_id → users.user_id`; (L2) `teams.team_leader_id → members.member_id`; (L3) `team_members.is_leader = TRUE` (+ partial unique index if 1 leader/team).
- **Pros / Cons:**
  - *M1:* **Pros:** Structurally guarantees 1 team; zero joins. **Cons:** Loses transfer history.
  - *M2:* **Pros:** Fast reads + history. **Cons:** Dual truth — risk of out-of-sync data if updated separately.
  - *M3:* **Pros:** Single source of truth + full history + concurrency-safe DB guard. **Cons:** Extra join; needs custom SQL partial unique index; cannot require ≥1 active team via FK alone.
  - *L1:* **Pros:** Simple `BR-16` lookup; supports non-student TL (`D-04`). **Cons:** Max 1 TL per team.
  - *L2:* **Pros:** Guarantees TL is a member. **Cons:** Blocks non-student TL; max 1 TL/team.
  - *L3:* **Pros:** Supports TL history & co-leaders. **Cons:** Requires `team_members` (M3) + extra partial unique index.
- **Recommendation *(RECOMMENDATION ONLY — NOT APPROVED)*:** **M3** if transfer history is needed (otherwise **M1**, avoiding dual truth M2), paired with **L1** (`teams.team_leader_id → users.user_id`) unless co-leaders per team are required.
- **Affected:** `members`, `teams`, `team_members`; [member-erd.md](file:///C:/Algebra/Algebraaaa/database/database-diagrams/member-erd.md), [project-erd.md](file:///C:/Algebra/Algebraaaa/database/database-diagrams/project-erd.md), [progress-erd.md](file:///C:/Algebra/Algebraaaa/database/database-diagrams/progress-erd.md), [teams.md](file:///C:/Algebra/Algebraaaa/database/modules/teams.md), M2 & M3 proposals; `BR-02`, `BR-04`, `BR-16`.
- **Question for Team:** Do we need team transfer history (`team_members`), and can a team have more than one Team Leader or a non-student Team Leader?
- **Current Approval Status:** `PENDING APPROVAL`
- **Team Discussion Notes:** *(blank)*

---

### D-09. Project ↔ Team & Project Manager Relationships
- **Requirement / Problem:** Confirm `projects ↔ teams` cardinality (`project_teams` M:N vs `projects.team_id`), resolve `projects.manager_user_id` vs `project_managers` (which currently lacks a `UNIQUE` constraint), and note the erroneous `users → project_teams` line in [project-erd.md](file:///C:/Algebra/Algebraaaa/database/database-diagrams/project-erd.md#L23).
- **Evidence & Sources:** [project-erd.md](file:///C:/Algebra/Algebraaaa/database/database-diagrams/project-erd.md) L17, L23, L46; [projects.md](file:///C:/Algebra/Algebraaaa/database/modules/projects.md); [member3-prisma-proposal.prisma](file:///C:/Algebra/Algebraaaa/database/modules/member3-prisma-proposal.prisma) L23–L80.
- **Alternatives:**
  - *Project ↔ Team:* (PT1) Keep `project_teams` M:N (`UNIQUE(project_id, team_id)`); (PT2) Direct FK `projects.team_id` (1 team/project only).
  - *Project Manager:* (PM1) `projects.manager_user_id` only (drop `project_managers`); (PM2) `project_managers` with partial unique index (drop `projects.manager_user_id`).
- **Pros / Cons:**
  - *PT1:* **Pros:** Supports cross-team projects & history (`assigned_at`/`removed_at`). **Cons:** Extra join; does **not** enforce `BR-08`.
  - *PT2:* **Pros:** Simpler model. **Cons:** Forbids multi-team collaboration on a single project.
  - *PM1:* **Pros:** Simple `BR-15` query; zero duplication. **Cons:** Only 1 active PM per project; prior PM overwrites unless logged in `audit_logs`.
  - *PM2:* **Pros:** Supports co-PMs & PM reassignment history. **Cons:** Extra table & partial unique index.
- **Recommendation *(RECOMMENDATION ONLY — NOT APPROVED)*:** **PT1** (`project_teams`) + **PM1** (`projects.manager_user_id`), removing the erroneous `users → project_teams` line from `project-erd.md` (unless `assigned_by_user_id` is explicitly approved).
- **Affected:** `projects`, `project_teams`, `project_managers`; [project-erd.md](file:///C:/Algebra/Algebraaaa/database/database-diagrams/project-erd.md), [projects.md](file:///C:/Algebra/Algebraaaa/database/modules/projects.md), [member3-prisma-proposal.prisma](file:///C:/Algebra/Algebraaaa/database/modules/member3-prisma-proposal.prisma); `BR-05`, `BR-08`, `BR-15`.
- **Question for Team:** Can a project span multiple teams? Can a project have multiple simultaneous Project Managers (or need PM assignment history)?
- **Current Approval Status:** `PENDING APPROVAL`
- **Team Discussion Notes:** *(blank)*

---

### D-10. One Active Project Per Student (`BR-08` Enforcement)
- **Requirement / Problem:** `BR-08` (*"A student can work on only one project at a time"*) is `CONFIRMED`, yet **no existing proposal enforces it**. `project_teams` is team-level only.
- **Evidence & Sources:** [business_rules.md](file:///C:/Algebra/Algebraaaa/database/database-docs/phase1/business_rules.md) (`BR-08`), [project-erd.md](file:///C:/Algebra/Algebraaaa/database/database-diagrams/project-erd.md) L17, [projects.md](file:///C:/Algebra/Algebraaaa/database/modules/projects.md) §10, [member1_complete_erd_blueprint.md](file:///C:/Algebra/Algebraaaa/database/database-docs/member1_complete_erd_blueprint.md) §6 item 5. *Missing:* exact definition of "active" vs. "closed" project assignment.
- **Alternatives:**
  - **A.** Add a dedicated `student_projects` table with partial unique index `UNIQUE(member_id) WHERE assignment_status = 'active' AND ended_at IS NULL`.
  - **B.** Enforce at team level (`UNIQUE(team_id) WHERE removed_at IS NULL` on `project_teams`) — valid **only if** every member of a team always shares the team's single active project.
  - **C.** Add nullable `members.active_project_id` FK → `projects.project_id` (no history).
  - **D.** Enforce only via backend transaction checks before creating/assigning tasks.
- **Pros / Cons:**
  - *A:* **Pros:** Concurrency-safe DB enforcement; preserves history; works when teammates have different projects. **Cons:** Adds 1 new table not yet in M2/M3 proposals + custom migration SQL.
  - *B:* **Pros:** Reuses `project_teams`. **Cons:** Breaks if two students on one team work on different projects (unconfirmed!).
  - *C:* **Pros:** Zero extra tables. **Cons:** Overwrites project history.
  - *D:* **Pros:** No schema change. **Cons:** Vulnerable to race conditions & raw SQL bugs; weak guarantee for a `CONFIRMED` rule.
- **Recommendation *(RECOMMENDATION ONLY — NOT APPROVED)*:** Option **A** (`student_projects` + partial unique index) if students can differ within a team or need project history; Option **B** only if the team explicitly confirms 1-active-project-per-team.
- **Affected:** Potential new `student_projects` (or `project_teams` constraint / `members.active_project_id`), `tasks`, `projects`, `members`; [project-erd.md](file:///C:/Algebra/Algebraaaa/database/database-diagrams/project-erd.md), [business_rules_constraint_mapping.md](file:///C:/Algebra/Algebraaaa/database/database-docs/phase2/business_rules_constraint_mapping.md); `BR-08`, `BR-09`.
- **Question for Team:** How is "working on a project" defined (active enrollment vs. open task), can teammates be on different projects, and which DB mechanism enforces `BR-08`?
- **Current Approval Status:** `PENDING APPROVAL` *(`BR-08` itself is `CONFIRMED`)*
- **Team Discussion Notes:** *(blank)*

---

### D-11. Task Assignment (`task_assignments`) & `task_comments`
- **Requirement / Problem:** Decide whether `tasks.assigned_to_member_id` suffices vs. adding `task_assignments` (and resolve `task-erd.md` L29 `1:N` vs. M3 Prisma L217 `UNIQUE(task_id)`), confirm `deadline` type (`DATE` vs `TIMESTAMPTZ`), and confirm `task_comments` mutability & author FK (`users` vs `members`).
- **Evidence & Sources:** [business_rules.md](file:///C:/Algebra/Algebraaaa/database/database-docs/phase1/business_rules.md) (`BR-06`, `BR-07`, `BR-09`), [task-erd.md](file:///C:/Algebra/Algebraaaa/database/database-diagrams/task-erd.md) L29, [progress-erd.md](file:///C:/Algebra/Algebraaaa/database/database-diagrams/progress-erd.md) L25 & L55 (`assignments` alias), [tasks.md](file:///C:/Algebra/Algebraaaa/database/modules/tasks.md), [member3-prisma-proposal.prisma](file:///C:/Algebra/Algebraaaa/database/modules/member3-prisma-proposal.prisma) L166–L238.
- **Alternatives:**
  - *Assignment:* (TA1) `tasks.assigned_to_member_id` only (drop `task_assignments`); (TA2) Keep `task_assignments` for reassignment history (drop `UNIQUE(task_id)`, add partial unique index `WHERE unassigned_at IS NULL`).
  - *Deadline:* `DATE` vs. `TIMESTAMPTZ`.
  - *Comments:* `comment_by_user_id → users` vs. `members`; editable (`edited_at`) vs. immutable.
- **Pros / Cons:**
  - *TA1:* **Pros:** Matches `BR-07` directly; eliminates dual-truth risk; simpler `progress_updates` FKs. **Cons:** Overwrites previous assignee on reassignment (unless logged in `audit_logs`).
  - *TA2:* **Pros:** Full reassignment audit trail. **Cons:** Extra table & partial unique index; dual truth if `tasks.assigned_to_member_id` remains.
  - *`DATE` vs `TIMESTAMPTZ`:* `DATE` is simple for calendar deadlines; `TIMESTAMPTZ` handles exact cutoff times.
  - *Comments `users`:* Allows Admin/PM/TL/Student comments cleanly (matches `D-04`).
- **Recommendation *(RECOMMENDATION ONLY — NOT APPROVED)*:** **TA1** for MVP (switch to TA2 only if reassignment history beyond `audit_logs` is required), `comment_by_user_id → users.user_id`, and confirm `DATE` vs `TIMESTAMPTZ` for `deadline`.
- **Affected:** `tasks`, `task_assignments`, `task_comments`, `progress_updates`; [task-erd.md](file:///C:/Algebra/Algebraaaa/database/database-diagrams/task-erd.md), [progress-erd.md](file:///C:/Algebra/Algebraaaa/database/database-diagrams/progress-erd.md), [tasks.md](file:///C:/Algebra/Algebraaaa/database/modules/tasks.md), [member3-prisma-proposal.prisma](file:///C:/Algebra/Algebraaaa/database/modules/member3-prisma-proposal.prisma).
- **Question for Team:** Do we need task reassignment history (`task_assignments`)? Should `deadline` be a calendar `DATE` or exact `TIMESTAMPTZ`? Are `task_comments` editable?
- **Current Approval Status:** `PENDING APPROVAL`
- **Team Discussion Notes:** *(blank)*

---

### D-12. `progress_updates` vs. `submissions` (`BR-10`–`BR-12`)
- **Requirement / Problem:** Both `progress_updates` and `submissions` currently carry overlapping daily-update columns (`member_id`, `task_id`, `work_date`, `completion_percentage`, `work_description`). `BR-11` (one/student/task/day) and `BR-12` (no edit after submit) must apply to **one** canonical table. Also open: `completion_percentage` requiredness, `work_date` timezone boundary, and DB trigger vs. app-only immutability.
- **Evidence & Sources:** [business_rules.md](file:///C:/Algebra/Algebraaaa/database/database-docs/phase1/business_rules.md) (`BR-10`–`BR-12`), [progress.md](file:///C:/Algebra/Algebraaaa/database/modules/progress.md) §4, [submissions.md](file:///C:/Algebra/Algebraaaa/database/modules/submissions.md) §3, [progress-erd.md](file:///C:/Algebra/Algebraaaa/database/database-diagrams/progress-erd.md) L76 (unlinked `submissions`), [member3-prisma-proposal.prisma](file:///C:/Algebra/Algebraaaa/database/modules/member3-prisma-proposal.prisma) L243–L300.
- **Alternatives:**
  - **A (Clean split):** `progress_updates` = immutable daily work updates (`BR-10`–`BR-12`, `UNIQUE(member_id, task_id, work_date)`, insert-only); `submissions` = completed-task milestone deliverables (attaching `submission_files` & `submission_reviews`, removing duplicate daily fields).
  - **B (Unified table):** Single table (`submissions` or `daily_work_updates`) holding both daily updates and reviewable submissions.
  - *Immutability:* (I1) App check + PostgreSQL `BEFORE UPDATE OR DELETE` trigger; (I2) App-layer only.
- **Pros / Cons:**
  - *A:* **Pros:** Clean lifecycle separation (immutable daily log vs. mutable review status); zero double-enforcement; fast `BR-14`–`BR-17` queries. **Cons:** Two tables to maintain.
  - *B:* **Pros:** One fewer table. **Cons:** Conflicts with `BR-12` trigger if review `status` must be updated on the same row.
  - *I1 (trigger):* **Pros:** Ironclad `BR-12` enforcement even against raw SQL/bugs. **Cons:** Requires custom migration SQL & rollback-safe test habits.
  - *I2 (app only):* **Pros:** Simpler migrations. **Cons:** Vulnerable to accidental Prisma `update()`/`delete()`.
- **Recommendation *(RECOMMENDATION ONLY — NOT APPROVED)*:** Option **A** + **I1** (trigger on `progress_updates`), using direct `(member_id, task_id, work_date)` (unless `task_assignments` is approved as canonical in `D-11`), with `work_date` derived in the canonical club timezone (`D-19`).
- **Affected:** `progress_updates`, `submissions`, `submission_files`, `submission_reviews`, `tasks`; [progress-erd.md](file:///C:/Algebra/Algebraaaa/database/database-diagrams/progress-erd.md), [task-erd.md](file:///C:/Algebra/Algebraaaa/database/database-diagrams/task-erd.md), [progress.md](file:///C:/Algebra/Algebraaaa/database/modules/progress.md), [submissions.md](file:///C:/Algebra/Algebraaaa/database/modules/submissions.md), [member3-prisma-proposal.prisma](file:///C:/Algebra/Algebraaaa/database/modules/member3-prisma-proposal.prisma); `BR-10`–`BR-12`, `BR-14`–`BR-17`.
- **Question for Team:** Should daily updates (`progress_updates`) and completed-task submissions (`submissions`) be separate? Is `completion_percentage` (`0–100`) mandatory or optional? Should `BR-12` be enforced by a PostgreSQL trigger?
- **Current Approval Status:** `PENDING APPROVAL` *(`BR-10`–`BR-12` are `CONFIRMED`; table ownership pending)*
- **Team Discussion Notes:** *(blank)*

---

### D-13. Task Review/Approval Locus & Conditional `ai_reviews`
- **Requirement / Problem:** Decide whether task approval lives on `tasks.reviewed_*`, in `submission_reviews` (supporting rejection/re-review history), or lean combination; decide whether `ai_reviews` is in MVP or deferred.
- **Evidence & Sources:** [business_rules.md](file:///C:/Algebra/Algebraaaa/database/database-docs/phase1/business_rules.md) (`BR-13`), [tasks.md](file:///C:/Algebra/Algebraaaa/database/modules/tasks.md) §6, [submissions.md](file:///C:/Algebra/Algebraaaa/database/modules/submissions.md) §6, [member3-prisma-proposal.prisma](file:///C:/Algebra/Algebraaaa/database/modules/member3-prisma-proposal.prisma) L178–L180, L320–L353. *Missing:* no confirmed requirement for AI evidence assessment yet.
- **Alternatives:**
  - *Human review:* (R1) `tasks.reviewed_*` columns only (drop `submission_reviews`); (R2) `submission_reviews` history rows only (remove `reviewed_*` from `tasks`); (R3) Lean combo: `submission_reviews` for history + `tasks.task_status` for current state (no duplicate `reviewed_by`/`reviewed_at`/`review_remarks` on `tasks`).
  - *AI review:* (AI-1) Defer `ai_reviews` from initial migration; (AI-2) Include `ai_reviews` separately from human reviews.
- **Pros / Cons:**
  - *R1:* **Pros:** Simple, no extra join. **Cons:** Loses prior rejection/re-review history.
  - *R2 / R3:* **Pros:** Full multi-round review audit trail across Admin/PM/TL; single source of remarks. **Cons:** Extra join to read latest reviewer.
  - *AI-1:* **Pros:** Avoids unused speculative schema & unverified `ai_score` range. **Cons:** Requires additive migration if AI feature is approved later.
  - *AI-2:* **Pros:** Ready for AI assessment. **Cons:** Dead table if feature isn't built.
- **Recommendation *(RECOMMENDATION ONLY — NOT APPROVED)*:** **R3 (lean)** if rework/rejection cycles exist (else **R1**) + **AI-1** (defer `ai_reviews`).
- **Affected:** `tasks`, `submissions`, `submission_reviews`, `ai_reviews`; [task-erd.md](file:///C:/Algebra/Algebraaaa/database/database-diagrams/task-erd.md), [tasks.md](file:///C:/Algebra/Algebraaaa/database/modules/tasks.md), [submissions.md](file:///C:/Algebra/Algebraaaa/database/modules/submissions.md), [member3-prisma-proposal.prisma](file:///C:/Algebra/Algebraaaa/database/modules/member3-prisma-proposal.prisma); `BR-13`.
- **Question for Team:** Must the database keep multiple approve/reject review rounds per task/submission, and is AI evidence assessment (`ai_reviews`) approved for MVP?
- **Current Approval Status:** `PENDING APPROVAL` *(`BR-13` reviewer roles are `CONFIRMED`)*
- **Team Discussion Notes:** *(blank)*

---

### D-14. `documents` vs. `submission_files` (`BR-18`)
- **Requirement / Problem:** Decide whether Member 4's `documents` (club/project/meeting docs, `file_location`, no `file_size_bytes`) stays separate from Member 3's `submission_files` (`file_url`, `file_size_bytes BIGINT`), or shares a common storage metadata table.
- **Evidence & Sources:** [business_rules.md](file:///C:/Algebra/Algebraaaa/database/database-docs/phase1/business_rules.md) (`BR-18`), [documents.md](file:///C:/Algebra/Algebraaaa/database/modules/documents.md) §3, [submissions.md](file:///C:/Algebra/Algebraaaa/database/modules/submissions.md) §7, [member4-tables.sql](file:///C:/Algebra/Algebraaaa/database/database-scripts/member4-tables.sql) L256–L278, [member3-prisma-proposal.prisma](file:///C:/Algebra/Algebraaaa/database/modules/member3-prisma-proposal.prisma) L302–L318.
- **Alternatives:**
  - **A.** Keep `documents` and `submission_files` separate (optionally adding `file_size_bytes BIGINT CHECK (>= 0)` to `documents` and aligning `file_location`/`file_url`).
  - **B.** Introduce a shared `file_assets` table referenced by both `documents` and `submission_files`.
  - **C.** Merge `submission_files` into `documents` via nullable `submission_id`.
- **Pros / Cons:**
  - *A:* **Pros:** Preserves M4 verified `documents` table; separates ACL/retention lifecycles; matches both M3 & M4 docs. **Cons:** Minor metadata column duplication.
  - *B:* **Pros:** Centralizes storage keys, checksums, deduplication & cleanup. **Cons:** Extra join; alters M4 baseline.
  - *C:* **Pros:** One fewer table. **Cons:** Nullable FK sprawl & tangled ACL/immutability rules.
- **Recommendation *(RECOMMENDATION ONLY — NOT APPROVED)*:** Option **A** for MVP (keeping M4's `documents` untouched in baseline, optionally adding `file_size_bytes BIGINT` if upload size caps are defined).
- **Affected:** `documents`, `submission_files`; [activities-erd.md](file:///C:/Algebra/Algebraaaa/database/database-diagrams/activities-erd.md), [documents.md](file:///C:/Algebra/Algebraaaa/database/modules/documents.md), [submissions.md](file:///C:/Algebra/Algebraaaa/database/modules/submissions.md), M3 & M4 proposals; `BR-18`.
- **Question for Team:** Should `documents` and `submission_files` stay separate (and add `file_size_bytes BIGINT` to `documents`?) or share a common file metadata table?
- **Current Approval Status:** `PENDING APPROVAL` *(`BR-18` upload capability is `CONFIRMED`)*
- **Team Discussion Notes:** *(blank)*

---

### D-15. Audit/History Consolidation (`project_history` vs. `audit_logs`)
- **Requirement / Problem:** Resolve overlapping audit/change tracking between Member 3's optional `project_history` (`TEXT` values, real FK to `projects`) and Member 4's verified `audit_logs` (`JSONB` values, polymorphic `entity_type`/`entity_id`).
- **Evidence & Sources:** [projects.md](file:///C:/Algebra/Algebraaaa/database/modules/projects.md) §6, [supporting-modules.md](file:///C:/Algebra/Algebraaaa/database/modules/supporting-modules.md) §3.3, [member3-prisma-proposal.prisma](file:///C:/Algebra/Algebraaaa/database/modules/member3-prisma-proposal.prisma) L82–L95, [member4-tables.sql](file:///C:/Algebra/Algebraaaa/database/database-scripts/member4-tables.sql) L455–L465.
- **Alternatives:**
  - **A.** Drop `project_history`; use `audit_logs` (`entity_type = 'projects'`, `JSONB` diffs) as the single audit trail.
  - **B.** Keep both (`project_history` for FK-enforced project timeline; `audit_logs` for system-wide auditing).
- **Pros / Cons:**
  - *A:* **Pros:** One unified audit system; structured `JSONB`; preserves M4 verified table. **Cons:** No DB FK on `entity_id` (though decoupled logs survive parent deletion).
  - *B:* **Pros:** FK-validated project history. **Cons:** Duplicate logging logic & divergent `TEXT` vs `JSONB` schemas.
- **Recommendation *(RECOMMENDATION ONLY — NOT APPROVED)*:** Option **A** (single `audit_logs`), unless a distinct user-facing project timeline table is explicitly required.
- **Affected:** `project_history`, `audit_logs`; [project-erd.md](file:///C:/Algebra/Algebraaaa/database/database-diagrams/project-erd.md), [activities-erd.md](file:///C:/Algebra/Algebraaaa/database/database-diagrams/activities-erd.md), M3 & M4 proposals.
- **Question for Team:** Should `project_history` be dropped in favor of Member 4's unified `audit_logs`, or retained separately?
- **Current Approval Status:** `PENDING APPROVAL`
- **Team Discussion Notes:** *(blank)*

---

### D-16. Attendance & Leave Policies (Including `database-hardening.md`)
- **Requirement / Problem:** Confirm session-based attendance (`attendance_sessions` + `attendance`) vs. daily-only, leave overlap prevention, approved-leave ↔ `'On Leave'` linkage, and which hardening CHECKs from stale [database-hardening.md](file:///C:/Algebra/Algebraaaa/database/database-docs/database-hardening.md) (adapted to real 17-table column names!) to adopt.
- **Evidence & Sources:** [member4-tables.sql](file:///C:/Algebra/Algebraaaa/database/database-scripts/member4-tables.sql) (17-table, 11-CHECK verified baseline), [member4_phase6_final_verification_report.md](file:///C:/Algebra/Algebraaaa/database/database-docs/member4_phase6_final_verification_report.md) §7.2, [database-hardening.md](file:///C:/Algebra/Algebraaaa/database/database-docs/database-hardening.md) *(stale 11-table refs flagged)*, [attendance-erd.md](file:///C:/Algebra/Algebraaaa/database/database-diagrams/attendance-erd.md). *Missing:* leave overlap rule & GPS/check-in rules are unconfirmed.
- **Alternatives:**
  - *Granularity:* (A1) Session-based (`UNIQUE(member_id, session_id)`); (A2) Daily-only (`attendance_date`, `UNIQUE(member_id, attendance_date)`).
  - *Leave overlap:* (L1) App-layer check only / deferred; (L2) PostgreSQL `EXCLUDE USING gist` range guard (needs `btree_gist`).
  - *Leave ↔ Attendance:* (S1) Backend lookup only (no DB FK); (S2) Add nullable `leave_id` FK on `attendance`.
  - *Hardening CHECKs:* (H1) Keep exact 11-CHECK baseline; (H2) Add targeted adapted CHECKs (`btrim() <> ''`, review-state pairing on `approved_by`/`reviewed_at`, read-state pairing on `notifications`/`communication`, `>` vs `>=` on time windows).
- **Pros / Cons:**
  - *A1:* **Pros:** Live-verified in Phase 6; supports multiple sessions/day. **Cons:** Requires creating a session row first.
  - *A2:* **Pros:** Simpler for once-daily clubs. **Cons:** Rewrites M4 verified baseline; breaks multi-session days.
  - *L2:* **Pros:** Blocks overlapping leaves in DB. **Cons:** Unconfirmed business rule; adds `btree_gist` extension.
  - *H2:* **Pros:** Prevents blank text & contradictory state rows in DB. **Cons:** Diverges from Phase 6 11-CHECK baseline (must add via migration `0003` + negative `SAVEPOINT` tests).
- **Recommendation *(RECOMMENDATION ONLY — NOT APPROVED)*:** **A1** (preserve M4 session-based design) + **L1** (defer overlap rule until confirmed) + **S1** + **H2** (adopt targeted bug-prevention CHECKs adapted to actual 17-table column names inside central migration `0003`, leaving Phase 6 artifacts untouched).
- **Affected:** `attendance_sessions`, `attendance`, `leave_requests`, `meetings`, `meeting_attendance`, `notifications`, `communication`, `activities`, `activity_participants`; [database-hardening.md](file:///C:/Algebra/Algebraaaa/database/database-docs/database-hardening.md).
- **Question for Team:** Confirm (1) session-based attendance, (2) whether overlapping leave requests must be blocked, (3) whether `>` or `>=` governs time windows, and (4) which adapted hardening CHECKs to include in central migrations?
- **Current Approval Status:** `PENDING APPROVAL`
- **Team Discussion Notes:** *(blank)*

---

### D-17. Canonical Status Enums, Naming & Casing
- **Requirement / Problem:** Status values are unconfirmed across M2/M3 and several M4 columns (`meeting_attendance.attendance_status` has no `CHECK` constraint), and M4 itself mixes Title Case (`'Present'`, `'On Leave'`) with lowercase (`'pending'`, `'approved'`, `'scheduled'`, `'open'`, `'published'`, `'submitted'`).
- **Evidence & Sources:** [member4-tables.sql](file:///C:/Algebra/Algebraaaa/database/database-scripts/member4-tables.sql) L75 vs. L113/L158/L230/L315/L404/L520; [member4_phase6_final_verification_report.md](file:///C:/Algebra/Algebraaaa/database/database-docs/member4_phase6_final_verification_report.md) §7.2; [member1_complete_erd_blueprint.md](file:///C:/Algebra/Algebraaaa/database/database-docs/member1_complete_erd_blueprint.md) §3 `8.2` & §6 item 9.
- **Alternatives:**
  - *Storage:* (E1) Prisma/PostgreSQL `enum`; (E2) `VARCHAR(50)` + `CHECK (col IN (...))`; (E3) Lookup tables.
  - *Casing:* Standardize lowercase `snake_case` everywhere vs. keep per-module mixed casing.
- **Pros / Cons:**
  - *E1 (`enum`):* **Pros:** Strong Prisma TypeScript unions; compact 4-byte storage. **Cons:** Removing/renaming values requires multi-step PG migrations; differs from M4 SQL `VARCHAR`.
  - *E2 (`VARCHAR` + `CHECK`):* **Pros:** Matches M4 baseline verbatim; easy migration updates. **Cons:** Plain `string` in Prisma TS unless wrapped in Zod/union types.
  - *E3 (Lookup table):* **Pros:** No DDL needed to add values. **Cons:** Extra join on every status query.
- **Recommendation *(RECOMMENDATION ONLY — NOT APPROVED)*:** Lowercase `snake_case` everywhere (formatting display labels in UI), using **E1** for stable state-machine workflows (`TaskStatus`, `LeaveApprovalStatus`, `AttendanceStatus`, `AnnouncementStatus`) and **E2** for extensible categories (`session_type`, `leave_type`, `notification_type`, `achievement_type`, `target_type`). *Team must supply/approve the exact allowed values for each M2/M3/unconstrained M4 status.*
- **Affected:** All status/type/priority columns across M2, M3, M4; `BR-13` approval workflow; [member4-test-setup.sql](file:///C:/Algebra/Algebraaaa/database/database-scripts/member4-test-setup.sql) *(isolated test DB unaffected unless re-run against new central schema)*.
- **Question for Team:** Do we approve lowercase `snake_case` everywhere, enum-vs-CHECK split, and the exact allowed values + transitions for every status column?
- **Current Approval Status:** `PENDING APPROVAL`
- **Team Discussion Notes:** *(blank)*

---

### D-18. Referential Action (`ON DELETE` / `ON UPDATE`) Policy
- **Requirement / Problem:** Establish an approved `ON DELETE` / `ON UPDATE` policy across all **77** FK edges. Currently M2 uses `Restrict` placeholder, M3 uses **`Cascade`** placeholders on `task_assignments`, `submission_files`, `submission_reviews`, and `ai_reviews`, and M4 SQL uses `15 RESTRICT` / `13 SET NULL` / `5 CASCADE` (all `ON UPDATE CASCADE`).
- **Evidence & Sources:** [member1_architecture_review.md](file:///C:/Algebra/Algebraaaa/database/database-docs/member1_architecture_review.md) §6, [foreign_key_identification.md](file:///C:/Algebra/Algebraaaa/database/database-docs/phase2/foreign_key_identification.md), [member2-prisma-proposal.prisma](file:///C:/Algebra/Algebraaaa/database/modules/member2-prisma-proposal.prisma), [member3-prisma-proposal.prisma](file:///C:/Algebra/Algebraaaa/database/modules/member3-prisma-proposal.prisma), [member4-tables.sql](file:///C:/Algebra/Algebraaaa/database/database-scripts/member4-tables.sql).
- **Alternatives:**
  - **A (Tiered history-preserving policy):** `RESTRICT` on history/immutable/audit/required parents; `SET NULL` on nullable optional actor/context refs; `CASCADE` **only** on ephemeral/strictly owned dependents (`notifications`, meeting child records, `activity_participants`, role/skill junctions); `ON UPDATE CASCADE` everywhere.
  - **B (`RESTRICT` everywhere):** Maximum safety; requires manual child cleanup even for notifications or cancelled draft meetings.
  - **C (Broad `CASCADE`):** **Risk:** accidental parent deletion wipes `BR-12` daily updates, reviews, attendance, documents, and messages.
- **Pros / Cons:**
  - *A:* **Pros:** Protects `BR-12` & audit history; matches M4's 15/13/5 split; prevents review loss if M3 `submission_reviews`/`submission_files`/`task_assignments` switch from `Cascade` to `Restrict`. **Cons:** Hard-deleting users/members/projects requires deactivation or cleanup flow.
  - *B:* **Pros:** Simple uniform policy. **Cons:** Friction deleting ephemeral rows.
  - *C:* **Pros:** Easy deletes. **Cons:** High accidental data-loss risk.
- **Recommendation *(RECOMMENDATION ONLY — NOT APPROVED)*:** Option **A**, explicitly switching Member 3's `submission_reviews`, `submission_files`, `ai_reviews`, and `task_assignments` from `Cascade` to `Restrict` (or confirming hard-delete is disallowed and users deactivate via `account_status`).
- **Affected:** All 77 FK edges, `BR-12`, [foreign_key_identification.md](file:///C:/Algebra/Algebraaaa/database/database-docs/phase2/foreign_key_identification.md), [relationships.md](file:///C:/Algebra/Algebraaaa/database/database-docs/relationships.md).
- **Question for Team:** Do we approve the tiered `RESTRICT` / `SET NULL` / `CASCADE` matrix (including switching M3 review/evidence FKs to `RESTRICT`), and should users/members be deactivated rather than hard-deleted?
- **Current Approval Status:** `PENDING APPROVAL`
- **Team Discussion Notes:** *(blank)*

---

### D-19. Naming Conventions & PostgreSQL Timezone Handling
- **Requirement / Problem:** Standardize inconsistent naming (`communication` singular vs. plural, `name` vs. `<entity>_name`, `created_by` vs. `created_by_user_id`, `file_location` vs. `file_url`), fix `updated_at` nullability drift (M2/M3 NN `@updatedAt` vs. M4 nullable SQL `TIMESTAMPTZ` / `DateTime? @updatedAt`), and resolve missing `@db.Timestamptz` on M2 (`9` `DateTime`, `8` plain) and M3 (`39` `DateTime`, `35` plain) plus **canonical club IANA timezone** for `work_date` (`BR-11`) & `session_date`.
- **Evidence & Sources:** [member2-prisma-proposal.prisma](file:///C:/Algebra/Algebraaaa/database/modules/member2-prisma-proposal.prisma), [member3-prisma-proposal.prisma](file:///C:/Algebra/Algebraaaa/database/modules/member3-prisma-proposal.prisma), [member4-prisma-proposal.prisma](file:///C:/Algebra/Algebraaaa/database/modules/member4-prisma-proposal.prisma) L93/L154/L172, [member4-tables.sql](file:///C:/Algebra/Algebraaaa/database/database-scripts/member4-tables.sql) L120/L212/L235, [database-hardening.md](file:///C:/Algebra/Algebraaaa/database/database-docs/database-hardening.md) L12 & L31. *Missing:* canonical club IANA timezone is unspecified.
- **Alternatives:**
  - *Naming:* (N1) Enforce strict plural `snake_case`, uniform constraint prefixes (`pk_`/`fk_`/`uq_`/`chk_`/`idx_`), and decide `communication` vs `communications`; (N2) Leave existing names untouched (document `communication` as exception).
  - *Timestamps:* (TZ1) **`TIMESTAMPTZ` (`@db.Timestamptz`)** for all instants, **`DATE`** for calendar days (`work_date`, `session_date`, etc.), **`TIME`** only for scheduled clock windows, **one confirmed club IANA timezone** in app config for deriving `work_date`; (TZ2) Keep M2/M3 as timezone-naive `TIMESTAMP(3)`.
- **Pros / Cons:**
  - *N1:* **Pros:** Consistent SQL/Prisma API. **Cons:** Minor rename churn (`communications` diverges from M4 Phase 6 baseline).
  - *TZ1:* **Pros:** Immune to dev-laptop vs server TZ drift; prevents midnight `BR-11` day-boundary bugs; matches M4 DDL. **Cons:** Minor edits to M2/M3 Prisma proposals + backend TZ helper.
  - *TZ2:* **Pros:** Zero proposal edits. **Cons:** Silent timestamp shift bugs across environments.
- **Recommendation *(RECOMMENDATION ONLY — NOT APPROVED)*:** **TZ1** (`TIMESTAMPTZ` everywhere + explicit club IANA timezone + `updated_at TIMESTAMPTZ NOT NULL DEFAULT now()` with `@updatedAt` if raw SQL inserts are expected), and **N1** (documenting `communication` as accepted exception if preserving M4 Phase 6 name verbatim).
- **Affected:** All tables with timestamps/dates (48 M2/M3 `DateTime` fields + 3 M4 `updated_at`), `BR-11` `work_date`, [table-documentation.md](file:///C:/Algebra/Algebraaaa/database/database-docs/table-documentation.md), [database-hardening.md](file:///C:/Algebra/Algebraaaa/database/database-docs/database-hardening.md).
- **Question for Team:** (1) What is the club's canonical IANA timezone (e.g., `Asia/Kolkata` or `UTC`) for deriving `work_date` & validating `session_date`? (2) Keep `communication` (singular) or rename to `communications`? (3) Make all `TIMESTAMPTZ` uniform with `@db.Timestamptz`?
- **Current Approval Status:** `PENDING APPROVAL`
- **Team Discussion Notes:** *(blank)*

---

### D-20. Access-Control Enforcement Locus (Application Layer vs. PostgreSQL RLS)
- **Requirement / Problem:** Decide where write/review rules (`BR-05`, `BR-06`, `BR-13`) and read visibility rules (`BR-14`–`BR-17`) are enforced.
- **Evidence & Sources:** [business_rules_constraint_mapping.md](file:///C:/Algebra/Algebraaaa/database/database-docs/phase2/business_rules_constraint_mapping.md), [requirements.md](file:///C:/Algebra/Algebraaaa/database/database-docs/phase1/requirements.md), [authentication.md](file:///C:/Algebra/Algebraaaa/database/modules/authentication.md) §4, [member1_complete_erd_blueprint.md](file:///C:/Algebra/Algebraaaa/database/database-docs/member1_complete_erd_blueprint.md) §5 (`D-20`).
- **Alternatives:**
  - **A.** Backend/Prisma application layer only (auth middleware + scoped `where` clauses + automated authorization tests).
  - **B.** Defense-in-depth: App layer **plus** PostgreSQL Row-Level Security (RLS) policies via per-transaction `set_config`.
- **Pros / Cons:**
  - *A:* **Pros:** Idiomatic with Prisma pooling; easy TS testing/debugging. **Cons:** A missing `where` filter in backend code could leak progress rows.
  - *B:* **Pros:** DB-enforced isolation even against query bugs. **Cons:** High operational complexity with Prisma pooling, transactions, seeding, and migrations.
- **Recommendation *(RECOMMENDATION ONLY — NOT APPROVED)*:** Option **A** for MVP (with mandatory automated tests covering every role × rule in `BR-05`, `BR-06`, `BR-13`, `BR-14`–`BR-17` and supporting indexes).
- **Affected:** [business_rules_constraint_mapping.md](file:///C:/Algebra/Algebraaaa/database/database-docs/phase2/business_rules_constraint_mapping.md), [indexing-strategy.md](file:///C:/Algebra/Algebraaaa/database/database-docs/indexing-strategy.md), future `0003` migration (only if B); `BR-05`, `BR-06`, `BR-13`, `BR-14`–`BR-17`.
- **Question for Team:** Are `BR-05`, `BR-06`, `BR-13`, and `BR-14`–`BR-17` enforced solely in the Node.js/Prisma backend for MVP, or do we require PostgreSQL RLS policies?
- **Current Approval Status:** `PENDING APPROVAL`
- **Team Discussion Notes:** *(blank)*

---

### D-21. Conditional & Supporting Modules Scope (MVP vs. Deferred)
- **Requirement / Problem:** Choose which of the 40 candidate entities enter the **initial** central [schema.prisma](file:///C:/Algebra/Algebraaaa/database/prisma/schema.prisma) migration vs. wait for later additive migrations.
- **Evidence & Sources:** [scope.md](file:///C:/Algebra/Algebraaaa/database/database-docs/phase1/scope.md), [member1_complete_erd_blueprint.md](file:///C:/Algebra/Algebraaaa/database/database-docs/member1_complete_erd_blueprint.md) §1 & §3, [member4_phase6_final_verification_report.md](file:///C:/Algebra/Algebraaaa/database/database-docs/member4_phase6_final_verification_report.md).
- **Alternatives:**
  - **A (Minimal MVP):** Core `BR-01`–`BR-18` tables only; defer supporting/optional M4 & M2/M3 tables.
  - **B (Core + verified M4 17-table baseline):** Include approved M2/M3 core **plus** all 17 verified Member 4 tables (if `D-01` confirms them); defer speculative unbuilt tables (`ai_reviews`, `project_history`, `project_managers`, optional `skills`, redundant `task_assignments`).
  - **C (All 40 candidate tables):** Include every proposed table upfront.
- **Pros / Cons:**
  - *A:* **Pros:** Smallest initial migration. **Cons:** Sets aside verified Member 4 work.
  - *B:* **Pros:** Honors Member 4's verified Phase 6 baseline while avoiding dead speculative tables. **Cons:** Larger initial migration than A.
  - *C:* **Pros:** Everything exists day 1. **Cons:** Unused tables & maintenance overhead before requirements exist.
- **Recommendation *(RECOMMENDATION ONLY — NOT APPROVED)*:** Option **B** *(pending `D-01` confirming Member 4 scope)*.
- **Affected:** [complete-erd.md](file:///C:/Algebra/Algebraaaa/database/database-diagrams/complete-erd.md), [schema.prisma](file:///C:/Algebra/Algebraaaa/database/prisma/schema.prisma), `prisma/migrations/`, [scope.md](file:///C:/Algebra/Algebraaaa/database/database-docs/phase1/scope.md), [README.md](file:///C:/Algebra/Algebraaaa/database/README.md).
- **Question for Team:** Exactly which conditional/supporting tables (`announcements`, `feedback`, `achievements`, `audit_logs`, `analytics_records`, `activities`, `activity_participants`, `skills`, `project_managers`, `project_history`, `task_assignments`, `team_members`, `ai_reviews`) belong in Migration `0001` vs. deferred?
- **Current Approval Status:** `PENDING APPROVAL`
- **Team Discussion Notes:** *(blank)*

---

### D-22. Prisma Major Version, Configuration & `BigInt` Handling
- **Requirement / Problem:** Confirm the exact Prisma ORM major/minor version shared with `backend/` (against **PostgreSQL 18.7**), `datasource` / `generator` config layout, `SERIAL` vs. `IDENTITY` SQL output, and JSON serialization contract for `BigInt` (`submission_files.file_size_bytes`).
- **Evidence & Sources:** [schema.prisma](file:///C:/Algebra/Algebraaaa/database/prisma/schema.prisma), [.env.example](file:///C:/Algebra/Algebraaaa/database/.env.example), all 3 `.prisma` proposals (Prisma v5/v6 `url = env("DATABASE_URL")` style; invalid semicolons in [member3-prisma-proposal.prisma](file:///C:/Algebra/Algebraaaa/database/modules/member3-prisma-proposal.prisma#L15-L16)), [submissions.md](file:///C:/Algebra/Algebraaaa/database/modules/submissions.md) §6 (`BigInt` JSON note). *Missing:* no `package.json`, lockfile, or `prisma.config.ts` exists inside `database/`.
- **Alternatives:**
  - **V1 (Prisma 6.x):** Keeps `url = env("DATABASE_URL")` inside `datasource db` and `provider = "prisma-client-js"` (matches `.env.example` & all 3 proposals); verify PostgreSQL 18.7 compatibility.
  - **V2 (Prisma 7.x):** Uses `prisma.config.ts` and driver adapter / updated generator conventions; coordinate exact layout with `backend/`.
- **Pros / Cons:**
  - *V1:* **Pros:** Matches existing `.env.example` and all 3 proposal files. **Cons:** Must verify PG 18.7 support on pinned minor version.
  - *V2:* **Pros:** Current major line & explicit config separation. **Cons:** Breaks v6 `datasource url` syntax in proposals; requires `backend/` alignment & `prisma.config.ts`.
- **Recommendation *(RECOMMENDATION ONLY — NOT APPROVED)*:** Confirm the exact installed/target Prisma version with `backend/` **before** authoring [schema.prisma](file:///C:/Algebra/Algebraaaa/database/prisma/schema.prisma), pin one shared version for PG 18.7, document where the single central schema lives at runtime, and serialize `BigInt` (`file_size_bytes`) as string/safe number in API DTOs.
- **Affected:** [schema.prisma](file:///C:/Algebra/Algebraaaa/database/prisma/schema.prisma), [.env.example](file:///C:/Algebra/Algebraaaa/database/.env.example), potential `prisma.config.ts` (if V2), `submission_files`, [scope.md](file:///C:/Algebra/Algebraaaa/database/database-docs/phase1/scope.md).
- **Question for Team & Backend:** Which exact Prisma major/minor version will `backend/` and `database/` pin for PostgreSQL 18.7, where will `prisma.config.ts` (if Prisma 7) and generated client live, and how will `BigInt` be serialized in JSON?
- **Current Approval Status:** `PENDING APPROVAL`
- **Team Discussion Notes:** *(blank)*

---

## 5. Team Decision Record (Blank — Complete During Approval Meeting)

*(Leave blank until the team formally votes and approves. Do not fill in pre-decided outcomes.)*

### D-01 — Confirmed Rule List & Provenance
- **Final team decision:**
- **Outcome (Approved / Rejected / Deferred):**
- **Reason for decision:**
- **Approving members:**
- **Decision date:**
- **Follow-up work required:**

### D-02 — Canonical Student Table & PK (`members` vs. `students`)
- **Final team decision:**
- **Outcome (Approved / Rejected / Deferred):**
- **Reason for decision:**
- **Approving members:**
- **Decision date:**
- **Follow-up work required:**

### D-03 — Primary-Key Strategy
- **Final team decision:**
- **Outcome (Approved / Rejected / Deferred):**
- **Reason for decision:**
- **Approving members:**
- **Decision date:**
- **Follow-up work required:**

### D-04 — `users` ↔ `members` Relationship & Staff Accounts
- **Final team decision:**
- **Outcome (Approved / Rejected / Deferred):**
- **Reason for decision:**
- **Approving members:**
- **Decision date:**
- **Follow-up work required:**

### D-05 — Role Strings & Single-Role vs. Multi-Role Authentication
- **Final team decision:**
- **Outcome (Approved / Rejected / Deferred):**
- **Reason for decision:**
- **Approving members:**
- **Decision date:**
- **Follow-up work required:**

### D-06 — `members` Profile Attributes & `member_skills` Modeling
- **Final team decision:**
- **Outcome (Approved / Rejected / Deferred):**
- **Reason for decision:**
- **Approving members:**
- **Decision date:**
- **Follow-up work required:**

### D-07 — Team Sections Storage (`sections` Table vs. Enum)
- **Final team decision:**
- **Outcome (Approved / Rejected / Deferred):**
- **Reason for decision:**
- **Approving members:**
- **Decision date:**
- **Follow-up work required:**

### D-08 — Team Membership, History & Team Leader Assignment
- **Final team decision:**
- **Outcome (Approved / Rejected / Deferred):**
- **Reason for decision:**
- **Approving members:**
- **Decision date:**
- **Follow-up work required:**

### D-09 — Project ↔ Team & Project Manager Relationships
- **Final team decision:**
- **Outcome (Approved / Rejected / Deferred):**
- **Reason for decision:**
- **Approving members:**
- **Decision date:**
- **Follow-up work required:**

### D-10 — One Active Project Per Student (`BR-08` Enforcement)
- **Final team decision:**
- **Outcome (Approved / Rejected / Deferred):**
- **Reason for decision:**
- **Approving members:**
- **Decision date:**
- **Follow-up work required:**

### D-11 — Task Assignment (`task_assignments`) & `task_comments`
- **Final team decision:**
- **Outcome (Approved / Rejected / Deferred):**
- **Reason for decision:**
- **Approving members:**
- **Decision date:**
- **Follow-up work required:**

### D-12 — `progress_updates` vs. `submissions` (`BR-10`–`BR-12`)
- **Final team decision:**
- **Outcome (Approved / Rejected / Deferred):**
- **Reason for decision:**
- **Approving members:**
- **Decision date:**
- **Follow-up work required:**

### D-13 — Task Review/Approval Locus & Conditional `ai_reviews`
- **Final team decision:**
- **Outcome (Approved / Rejected / Deferred):**
- **Reason for decision:**
- **Approving members:**
- **Decision date:**
- **Follow-up work required:**

### D-14 — `documents` vs. `submission_files` (`BR-18`)
- **Final team decision:**
- **Outcome (Approved / Rejected / Deferred):**
- **Reason for decision:**
- **Approving members:**
- **Decision date:**
- **Follow-up work required:**

### D-15 — Audit/History Consolidation (`project_history` vs. `audit_logs`)
- **Final team decision:**
- **Outcome (Approved / Rejected / Deferred):**
- **Reason for decision:**
- **Approving members:**
- **Decision date:**
- **Follow-up work required:**

### D-16 — Attendance & Leave Policies (Including `database-hardening.md`)
- **Final team decision:**
- **Outcome (Approved / Rejected / Deferred):**
- **Reason for decision:**
- **Approving members:**
- **Decision date:**
- **Follow-up work required:**

### D-17 — Canonical Status Enums, Naming & Casing
- **Final team decision:**
- **Outcome (Approved / Rejected / Deferred):**
- **Reason for decision:**
- **Approving members:**
- **Decision date:**
- **Follow-up work required:**

### D-18 — Referential Action (`ON DELETE` / `ON UPDATE`) Policy
- **Final team decision:**
- **Outcome (Approved / Rejected / Deferred):**
- **Reason for decision:**
- **Approving members:**
- **Decision date:**
- **Follow-up work required:**

### D-19 — Naming Conventions & PostgreSQL Timezone Handling
- **Final team decision:**
- **Outcome (Approved / Rejected / Deferred):**
- **Reason for decision:**
- **Approving members:**
- **Decision date:**
- **Follow-up work required:**

### D-20 — Access-Control Enforcement Locus (App Layer vs. RLS)
- **Final team decision:**
- **Outcome (Approved / Rejected / Deferred):**
- **Reason for decision:**
- **Approving members:**
- **Decision date:**
- **Follow-up work required:**

### D-21 — Conditional & Supporting Modules Scope (MVP vs. Deferred)
- **Final team decision:**
- **Outcome (Approved / Rejected / Deferred):**
- **Reason for decision:**
- **Approving members:**
- **Decision date:**
- **Follow-up work required:**

### D-22 — Prisma Major Version, Configuration & `BigInt` Handling
- **Final team decision:**
- **Outcome (Approved / Rejected / Deferred):**
- **Reason for decision:**
- **Approving members:**
- **Decision date:**
- **Follow-up work required:**

---

## 6. Post-Approval Workflow

Once Section 5 is completed and signed off by the team, execute strictly in this order:

1. **Update the decision register:** Record every signed-off decision, outcome (`Approved` / `Rejected` / `Deferred`), approving members, and approval date in [member1_decision_register.md](file:///C:/Algebra/Algebraaaa/database/database-docs/member1_decision_register.md) (plus update stale Phase 1/2 docs as authorized).
2. **Update the separate integrated ERD blueprint:** Apply all approved changes (e.g., removing dropped optional tables, adding `student_projects` if `D-10` approves it, finalizing `member_skills`, `progress_updates`/`submissions`, enums, `TIMESTAMPTZ`, `ON DELETE`) to [member1_complete_erd_blueprint.md](file:///C:/Algebra/Algebraaaa/database/database-docs/member1_complete_erd_blueprint.md) (and have Members 2–4 align their module ERDs/proposals in separate PRs).
3. **Conduct another validation:** Independently verify the updated blueprint matches every signed-off decision, has valid Mermaid syntax, zero invented edges, zero redundant indexes, and consistent types/constraints.
4. **Promote the approved design into [complete-erd.md](file:///C:/Algebra/Algebraaaa/database/database-diagrams/complete-erd.md):** Replace the placeholder with the validated, approved complete Mermaid ERD and sign-off reference.
5. **Integrate approved models into central [schema.prisma](file:///C:/Algebra/Algebraaaa/database/prisma/schema.prisma):** Member 1 replaces the stub using the pinned Prisma version (`D-22`), wiring all approved FKs with named `@relation("...")` attributes, standardizing `@db.Timestamptz` / `@db.VarChar` / defaults / enums, deduplicating indexes, and running static checks (`prisma format`, `prisma validate`).
6. **Prepare migrations only after schema review and explicit authorization:** Generate reviewed migration SQL (`prisma migrate dev --create-only`), append approved non-DSL PostgreSQL SQL (`IDENTITY` if needed, `CHECK`s, partial unique indexes, optional composite FK, `BR-12` trigger, optional RLS), and test on a **clean disposable PostgreSQL 18 database** before seeding or backend handoff.

---

*Prepared by Member 1 as a standalone review document. Zero existing files were modified and zero decisions were approved on behalf of the team.*
