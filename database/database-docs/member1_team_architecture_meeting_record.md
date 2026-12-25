# Gate 7 – Team Architecture Approval Meeting Record (`D-01` through `D-22`)

**Project:** Team Algebra – Club Tracking System  
**Workspace:** `C:\Algebra\Algebraaaa\database\`  
**Sources Cross-Checked:**
- [member1_team_architecture_approval_pack.md](file:///C:/Algebra/Algebraaaa/database/database-docs/member1_team_architecture_approval_pack.md)
- [member1_decision_register.md](file:///C:/Algebra/Algebraaaa/database/database-docs/member1_decision_register.md)

**Meeting Metadata (Blank — Fill During Live Meeting):**
- **Meeting Date / Time:**
- **Meeting Location / Link:**
- **Chair:** *(Member 1 – Database Team Leader)*
- **Attendees Present:**
- **Absentees:**
- **Recorder:**

> [!IMPORTANT]
> **Evidence & Integrity Notice**
> - **Formal approvals recorded:** **5 / 22 (`Group 1`: `D-01`, `D-02`, `D-03`, `D-04`, `D-21`).** User confirmed team agreement on all five Group 1 decisions. **Individual approving member names and approval date were not provided and are intentionally left blank.**
> - **Group 2 working recommendations recorded (NOT formally approved):** **`D-05` (Option C), `D-06` (Option B), `D-07` (Option B), `D-08` (Option C).** These are **Member 1 working recommendations only** and remain **`PENDING TEAM APPROVAL`** / **`NOT YET APPROVED`**.
> - **Remaining decisions (`D-09`–`D-20`, `D-22`):** **13 / 22** remain **`PENDING APPROVAL`** / **`NOT YET REVIEWED`**.
> - **Recommendations ≠ Team Decisions.** Formal approval count remains **5 / 22**. All approver names and approval dates remain blank.
> - Only [member1_team_architecture_meeting_record.md](file:///C:/Algebra/Algebraaaa/database/database-docs/member1_team_architecture_meeting_record.md) and [member1_decision_register.md](file:///C:/Algebra/Algebraaaa/database/database-docs/member1_decision_register.md) were updated for Group 1 approval recording.

---

## Summary Register (22 Decisions — **5 Approved / 17 Pending**)

| Group | ID | Topic | Current Status | Review State | Outcome |
|---:|---|---|---|---|---|
| 1 | **D-01** | Confirmed rule list & provenance (`BR-01`–`BR-18` vs. 20 items) | **`APPROVED`** *(Option A + `BR-02` clarification)* | `FORMALLY APPROVED` | **Approved** |
| 1 | **D-02** | Canonical student table & PK (`members` vs. `students`) | **`APPROVED`** *(Option A)* | `FORMALLY APPROVED` | **Approved** |
| 1 | **D-03** | Primary-key strategy (`INTEGER IDENTITY` vs. `BIGINT` vs. `UUID`) | **`APPROVED`** *(Option A)* | `FORMALLY APPROVED` | **Approved** |
| 1 | **D-04** | `users` ↔ `members` relationship & staff accounts | **`APPROVED`** *(Option A)* | `FORMALLY APPROVED` | **Approved** |
| 1 | **D-21** | Conditional & supporting modules scope (MVP vs. deferred) | **`APPROVED`** *(Option B — core + 17 M4 tables)* | `FORMALLY APPROVED` | **Approved** |
| 2 | **D-05** | Role strings & single-role vs. multi-role authentication | `PENDING TEAM APPROVAL` *(working rec: **Option C**)* | `NOT YET APPROVED` | |
| 2 | **D-06** | `members` profile attributes & `member_skills` modeling | `PENDING TEAM APPROVAL` *(working rec: **Option B**)* | `NOT YET APPROVED` | |
| 2 | **D-07** | Team sections storage (`sections` table vs. enum) | `PENDING TEAM APPROVAL` *(working rec: **Option B**)* | `NOT YET APPROVED` | |
| 2 | **D-08** | Team membership, history & Team Leader assignment | `PENDING TEAM APPROVAL` *(working rec: **Option C**)* | `NOT YET APPROVED` | |
| 3 | **D-09** | Project ↔ Team & Project Manager relationships | `PENDING APPROVAL` | `NOT YET REVIEWED` | |
| 3 | **D-10** | One active project per student (`BR-08` enforcement) | `PENDING APPROVAL` | `NOT YET REVIEWED` | |
| 3 | **D-11** | Task assignment (`task_assignments`) & `task_comments` | `PENDING APPROVAL` | `NOT YET REVIEWED` | |
| 3 | **D-12** | `progress_updates` vs. `submissions` (`BR-10`–`BR-12`) | `PENDING APPROVAL` | `NOT YET REVIEWED` | |
| 3 | **D-13** | Task review/approval locus & conditional `ai_reviews` | `PENDING APPROVAL` | `NOT YET REVIEWED` | |
| 3 | **D-14** | `documents` vs. `submission_files` (`BR-18`) | `PENDING APPROVAL` | `NOT YET REVIEWED` | |
| 3 | **D-15** | Audit/history consolidation (`project_history` vs. `audit_logs`) | `PENDING APPROVAL` | `NOT YET REVIEWED` | |
| 4 | **D-16** | Attendance & Leave policies (incl. `database-hardening.md`) | `PENDING APPROVAL` | `NOT YET REVIEWED` | |
| 4 | **D-17** | Canonical status enums, naming & casing | `PENDING APPROVAL` | `NOT YET REVIEWED` | |
| 4 | **D-18** | Referential action (`ON DELETE` / `ON UPDATE`) policy | `PENDING APPROVAL` | `NOT YET REVIEWED` | |
| 4 | **D-19** | Naming conventions & PostgreSQL timezone handling | `PENDING APPROVAL` | `NOT YET REVIEWED` | |
| 4 | **D-20** | Access-control enforcement locus (app layer vs. RLS) | `PENDING APPROVAL` | `NOT YET REVIEWED` | |
| 4 | **D-22** | Prisma major version, configuration & `BigInt` handling | `PENDING APPROVAL` | `NOT YET REVIEWED` | |

---

## Group 1 – Scope, Core Identity & Key Strategy (`D-01`, `D-02`, `D-03`, `D-04`, `D-21`)

*Documented sequence rationale ([member1_team_architecture_approval_pack.md](file:///C:/Algebra/Algebraaaa/database/database-docs/member1_team_architecture_approval_pack.md) §3): `D-01` and `D-21` define which modules/tables exist (incl. Member 4's 17 tables); `D-02` fixes the canonical name referenced across M2/M3/M4; `D-03` sets global PK/FK types; `D-04` governs whether actor FKs target `users` vs. `members` across Groups 2–4.*

### D-01 — Confirmed Rule List & Provenance (`BR-01`–`BR-18` vs. 20 Items)
- **Current status:** **`APPROVED`** *(Option A + agreed `BR-02` interpretation)*
- **Review state:** `FORMALLY APPROVED BY TEAM`
- **Documented dependencies:** Feeds `D-08` (`BR-02` history context), `D-16`, `D-21`, and Phase 1/2 reconciliation.
- **Recommendation Only *(original pre-approval context)*:** Option A — preserve `BR-01`–`BR-18` verbatim; append confirmed rules (`BR-19+`) only with source provenance.
- **Final team decision:** **APPROVED — Option A**
  - Preserve `BR-01` through `BR-18` exactly as documented.
  - Add new confirmed rules sequentially, beginning with `BR-19`.
  - Require written stakeholder confirmation before adding new rules.
  - Preserve rule provenance.
  - Do not renumber existing rules.
  - **Agreed `BR-02` interpretation:** A student can have only one active team membership at a time; team transfers are permitted; historical team memberships must be retained.
- **Approved / Rejected / Deferred:** **Approved**
- **Reason:** Protects existing `BR-xx` cross-references and audit provenance while formally clarifying `BR-02` so transfers and historical membership retention are unambiguous without inventing unconfirmed rules.
- **Approving members:**
- **Decision date:**
- **Discussion notes:**
- **Follow-up actions:** Update Phase 1 `BR-02` wording note and append newly confirmed rules sequentially from `BR-19` once written stakeholder confirmation is recorded; account for historical team membership retention when reviewing `D-08` (Group 2).

### D-02 — Canonical Student Table & PK (`members` vs. `students`)
- **Current status:** **`APPROVED`** *(Option A)*
- **Review state:** `FORMALLY APPROVED BY TEAM`
- **Documented dependencies:** Referenced across Groups 2–4 (`member_id` vs. `student_id`).
- **Recommendation Only *(original pre-approval context)*:** Option A — standardize on `members` / `member_id`.
- **Final team decision:** **APPROVED — Option A**
  - `members` remains the canonical student-profile table.
  - `member_id` remains its primary key name.
  - Avoid unnecessary renaming across existing module proposals and Member 4 SQL.
- **Approved / Rejected / Deferred:** **Approved**
- **Reason:** Matches all three Prisma proposals, all seven module ERDs, and Member 4's verified 17-table SQL baseline (avoiding disruptive renames across 7 `members(member_id)` FKs).
- **Approving members:**
- **Decision date:**
- **Discussion notes:**
- **Follow-up actions:** Keep `members` / `member_id` canonical across Group 2–4 reviews, updated blueprint, `complete-erd.md`, and central `schema.prisma` (documenting its mapping to "student" in prose docs).

### D-03 — Primary-Key Strategy (`INTEGER IDENTITY` vs. `BIGINT` vs. `UUID`)
- **Current status:** **`APPROVED`** *(Option A)*
- **Review state:** `FORMALLY APPROVED BY TEAM`
- **Documented dependencies:** Global PK/FK type for all entities; interacts with `D-22` (`SERIAL` vs. `IDENTITY` migration SQL output).
- **Recommendation Only *(original pre-approval context)*:** Option A — `INTEGER GENERATED BY DEFAULT AS IDENTITY` (`<entity>_id`).
- **Final team decision:** **APPROVED — Option A**
  - Standard entity primary keys use `INTEGER GENERATED BY DEFAULT AS IDENTITY`.
  - Use names such as `user_id`, `member_id`, and `team_id`.
  - Use separate `UNIQUE` constraints for business identifiers.
  - Retain `BIGINT` only where genuinely necessary.
  - Verify Prisma-generated SQL before central implementation.
- **Approved / Rejected / Deferred:** **Approved**
- **Reason:** Compact 4-byte integer keys with SQL-standard PostgreSQL `IDENTITY` generation provide optimal B-tree index size, sequential inserts, readable debugging IDs, and full compatibility across Member 2, 3, and 4 proposals (with Member 4's 17 identity PKs already verified).
- **Approving members:**
- **Decision date:**
- **Discussion notes:**
- **Follow-up actions:** Verify during `D-22` / central migration review whether Prisma emits `SERIAL` vs. `GENERATED BY DEFAULT AS IDENTITY` and adjust migration SQL before central implementation if required.

### D-04 — `users` ↔ `members` Relationship & Staff Accounts
- **Current status:** **`APPROVED`** *(Option A)*
- **Review state:** `FORMALLY APPROVED BY TEAM`
- **Documented dependencies:** Governs actor FKs across Groups 2–4 (incl. `D-08`, `D-11`).
- **Recommendation Only *(original pre-approval context)*:** Option A — `users` `1:0..1` `members` (`members.user_id NOT NULL UNIQUE`).
- **Final team decision:** **APPROVED — Option A**
  - A user account may have zero or one member profile.
  - Every member profile belongs to exactly one user account.
  - Staff and admin accounts do not require member profiles.
  - Keep authentication and student-profile responsibilities separate.
- **Approved / Rejected / Deferred:** **Approved**
- **Reason:** Keeps credential data (`password_hash`, `account_status`) isolated from academic/club profile attributes, avoids dummy team/section assignments for non-student staff/admin accounts, and aligns with all three proposals (`members.user_id NOT NULL UNIQUE`).
- **Approving members:**
- **Decision date:**
- **Discussion notes:**
- **Follow-up actions:** Maintain `users` `1:0..1` `members` during Group 2–4 reviews; ensure backend onboarding creates a `members` row transactionally when assigning the `Student` role.

### D-21 — Conditional & Supporting Modules Scope (MVP vs. Deferred)
- **Current status:** **`APPROVED`** *(Option B — core MVP + all 17 Member 4 tables)*
- **Review state:** `FORMALLY APPROVED BY TEAM`
- **Documented dependencies:** Interacts with `D-01` (confirmed rules / provenance), `D-15` (`audit_logs`), and `D-16` (attendance/leave policies).
- **Recommendation Only *(original pre-approval context)*:** Option B — M2/M3 core + Member 4's verified 17-table baseline (if `D-01` confirms scope); defer speculative unbuilt tables.
- **Final team decision:** **APPROVED — Option B**
  - Implement the core MVP scope.
  - Include all 17 Member 4 attendance and club-activity tables (`attendance_sessions`, `attendance`, `leave_requests`, `meetings`, `meeting_attendance`, `meeting_minutes`, `action_items`, `documents`, `announcements`, `notifications`, `communication`, `feedback`, `achievements`, `audit_logs`, `analytics_records`, `activities`, `activity_participants`).
  - Preserve the Member 4 approved design and constraints.
  - Ensure the scope remains consistent with the confirmed requirements and `D-01` rules.
- **Approved / Rejected / Deferred:** **Approved**
- **Reason:** Preserves Member 4's completed, live-verified 17-table Phase 6 baseline (`157` cols, `17` PKs, `33` FKs, `11` CHECKs, `4` UNIQUEs, `77` indexes) without forcing speculative unbuilt tables into the core MVP scope.
- **Approving members:**
- **Decision date:**
- **Discussion notes:**
- **Follow-up actions:** Confirm remaining conditional M2/M3 entities (`skills`, `project_managers`, `project_history`, `task_assignments`, `ai_reviews`, `user_roles`, `permissions`, `role_permissions`) during Groups 2–3; keep scope aligned with `D-01` rule provenance.

---

## Group 2 – Authentication, Profiles & Team Organization (`D-05`, `D-06`, `D-07`, `D-08`)

*Documented sequence rationale ([member1_team_architecture_approval_pack.md](file:///C:/Algebra/Algebraaaa/database/database-docs/member1_team_architecture_approval_pack.md) §3): depends on `D-02` (`members`) and `D-04` (`users` 1:0..1 `members`). `D-07` and `D-08` shape `members`, `teams`, and `sections` needed by Group 3.*

### D-05 — Role Strings & Single-Role vs. Multi-Role Authentication
- **Current status:** `PENDING TEAM APPROVAL` *(4 role names in prose are `CONFIRMED` sub-facts; **Member 1 working recommendation: Option C** — NOT formally approved)*
- **Review state:** `NOT YET APPROVED` *(working recommendation recorded)*
- **Documented dependencies:** Depends on `D-04` (`APPROVED`); interacts with `D-17` (casing convention).
- **Member 1 Working Recommendation *(NOT a team decision)* — Option C:**
  - Use roles and permissions as separate concepts.
  - Proposed tables: `roles`, `user_roles`, `permissions`, `role_permissions`.
  - Users can receive roles through `user_roles`.
  - Roles receive permissions through `role_permissions`.
  - Avoid assuming a specific permission matrix until agreed.
- **Rationale & trade-offs:**
  - *Rationale:* Supports dual-hat club members (e.g., a `Student` also acting as `Team Leader`) without duplicating accounts (`BR-01`) and keeps RBAC extensible via `permissions`/`role_permissions`.
  - *Trade-offs:* Adds joins (`user_roles`, `role_permissions`) and requires backend logic to combine visibility scopes (`BR-14`–`BR-17`) and an agreed permission matrix before seeding.
  - *Original alternatives preserved:* Single-role `users.role_id` vs. multi-role `user_roles`; including vs. deferring `permissions`/`role_permissions`; role string casing (`'admin'`/`'Admin'`/`'Project Manager'`/`'ProjectManager'`).
- **Final team decision:** **PENDING TEAM APPROVAL**
- **Approved / Rejected / Deferred:** **NOT YET APPROVED**
- **Reason:**
- **Approving members:**
- **Decision date:**
- **Discussion notes:**
- **Follow-up actions:** Confirm canonical DB role strings, whether `user_roles.assigned_by` receives an FK to `users`, and the agreed role-to-permission matrix (without assuming unconfirmed permissions).

### D-06 — `members` Profile Attributes & `member_skills` Modeling
- **Current status:** `PENDING TEAM APPROVAL` *(**Member 1 working recommendation: Option B** — NOT formally approved)*
- **Review state:** `NOT YET APPROVED` *(working recommendation recorded)*
- **Documented dependencies:** Depends on `D-02` (`APPROVED` — `members`) and `D-21` (`APPROVED`).
- **Member 1 Working Recommendation *(NOT a team decision)* — Option B:**
  - Retain `members` for student profiles.
  - Use `skills` as the master skills table.
  - Use `member_skills` as the many-to-many relationship table.
  - Preserve the existing conditional FK discussion for `member_skills.skill_id` to `skills.skill_id`.
  - Do not silently introduce implementation changes.
- **Rationale & trade-offs:**
  - *Rationale:* Normalizes reusable skills into a canonical catalog (avoiding typo duplicates such as `'Postgres'` vs. `'PostgreSQL'`) and enables consistent skill filtering/matching.
  - *Trade-offs:* Adds one extra table (`skills`, currently in [member-erd.md](file:///C:/Algebra/Algebraaaa/database/database-diagrams/member-erd.md) & [members.md](file:///C:/Algebra/Algebraaaa/database/modules/members.md) only — absent from [member2-prisma-proposal.prisma](file:///C:/Algebra/Algebraaaa/database/modules/member2-prisma-proposal.prisma)), plus one extra join and catalog lookup UI; `student_usn` requiredness/format remains unconfirmed.
  - *Original alternatives preserved:* Simple inline `member_skills.skill_name` (drop `skills`) vs. normalized `skills` + `member_skills.skill_id` vs. deferring skills from MVP.
- **Final team decision:** **PENDING TEAM APPROVAL**
- **Approved / Rejected / Deferred:** **NOT YET APPROVED**
- **Reason:**
- **Approving members:**
- **Decision date:**
- **Discussion notes:**
- **Follow-up actions:** Team must approve adding `skills` to the central schema (removing the dual `skill_id` + `skill_name` clash in `member-erd.md`) and confirm `student_usn` nullability/format and `skill_level` values.

### D-07 — Team Sections Storage (`sections` Table vs. Enum)
- **Current status:** `PENDING TEAM APPROVAL` *(`BR-03` & `BR-04` are `CONFIRMED` sub-facts; **Member 1 working recommendation: Option B** — NOT formally approved)*
- **Review state:** `NOT YET APPROVED` *(working recommendation recorded)*
- **Documented dependencies:** Depends on `D-02` (`APPROVED`); interacts with `D-08` (`members` / `team_members`) and `D-17` (enum casing).
- **Member 1 Working Recommendation *(NOT a team decision)* — Option B:**
  - Use a PostgreSQL enum for section classification.
  - Proposed values: `FRONTEND`, `BACKEND`, `DATABASE`.
  - Record that future section additions require a database enum update.
  - Preserve the existing alternative of a separate `sections` table.
- **Rationale & trade-offs:**
  - *Rationale:* `BR-03` fixes sections to `Frontend`, `Backend`, and `Database`, so a PostgreSQL enum eliminates cross-team `section_id` mismatches (`BR-04`), avoids seeding 3 section rows for every new team, and removes a table join.
  - *Trade-offs:* Future section additions require a database enum update (migration); cannot attach per-section attributes (e.g., section lead or capacity) without migrating back to a table; impacts existing M2/M3 `section_id` proposals & ERDs; uppercase values (`FRONTEND`, `BACKEND`, `DATABASE`) must be reconciled with `D-17` lowercase casing review.
  - *Original alternatives preserved:* Separate `sections` table (`UNIQUE(team_id, name)` + composite FK `(team_id, section_id)` for `BR-04`).
- **Final team decision:** **PENDING TEAM APPROVAL**
- **Approved / Rejected / Deferred:** **NOT YET APPROVED**
- **Reason:**
- **Approving members:**
- **Decision date:**
- **Discussion notes:**
- **Follow-up actions:** Confirm Option B (enum) vs. keeping `sections` table, align enum casing with `D-17`, and plan replacement of `section_id` FKs in the blueprint/central schema only after formal team approval.

### D-08 — Team Membership, History & Team Leader Assignment
- **Current status:** `PENDING TEAM APPROVAL` *(`BR-02` & `BR-16` are `CONFIRMED` sub-facts; **Member 1 working recommendation: Option C** — NOT formally approved)*
- **Review state:** `NOT YET APPROVED` *(working recommendation recorded)*
- **Documented dependencies:** Depends on `D-01` (`APPROVED` — `BR-02` transfers permitted & history retained), `D-02` (`APPROVED`), `D-04` (`APPROVED`), and `D-07`.
- **Member 1 Working Recommendation *(NOT a team decision)* — Option C:**
  - Retain `team_members` for membership history.
  - Retain `team_members.is_leader`.
  - Also retain `teams.team_leader_id` for direct current-leader lookup.
  - Record the requirement for consistency enforcement between both representations.
  - Ensure the current team leader must be an active member of that team.
  - Document the risk of duplicated leadership information.
  - Do not invent a specific enforcement mechanism without team agreement.
- **Rationale & trade-offs:**
  - *Rationale:* Satisfies `D-01`'s approved `BR-02` interpretation (one active team at a time, transfers permitted, full membership history retained) while giving fast direct current-leader lookups (`teams.team_leader_id`) for `BR-16` queries and historical leader flags (`team_members.is_leader`).
  - *Trade-offs & Consistency Risk:* **Duplicated leadership information** — `teams.team_leader_id` and `team_members.is_leader` can drift out of sync if updated independently (e.g., leader changed in one place without updating the other, or leader transferred/deactivated while still referenced by `teams.team_leader_id`). Requires an explicit team-approved consistency mechanism ensuring the current team leader is always an active member of that team.
  - *Original alternatives preserved:* Direct `members.team_id`/`section_id` only (`M1`); dual `members.*` + `team_members` (`M2`); `team_members` only (`M3`); `teams.team_leader_id` targeting `users` (`L1`) vs. `members` (`L2`) vs. `team_members.is_leader` only (`L3`).
- **Final team decision:** **PENDING TEAM APPROVAL**
- **Approved / Rejected / Deferred:** **NOT YET APPROVED**
- **Reason:**
- **Approving members:**
- **Decision date:**
- **Discussion notes:**
- **Follow-up actions:** Team must approve (1) the exact `teams.team_leader_id` FK target (`users.user_id` vs. `members.member_id`), (2) whether co-leaders are allowed, and (3) the specific consistency enforcement mechanism keeping `teams.team_leader_id` synchronized with active `team_members` (`is_leader`).

---

## Group 3 – Projects, Tasks, Progress, Reviews, Documents & Audit (`D-09` through `D-15`)

*Documented sequence rationale ([member1_team_architecture_approval_pack.md](file:///C:/Algebra/Algebraaaa/database/database-docs/member1_team_architecture_approval_pack.md) §3): depends on `D-02` and `D-08`. `D-10` interacts with `D-09`. `D-12` interacts with `D-11`, `D-13`, and `D-14`. `D-15` depends on `D-21` confirming `audit_logs`.*

### D-09 — Project ↔ Team & Project Manager Relationships
- **Current status:** `PENDING APPROVAL` *(`BR-05` & `BR-15` are `CONFIRMED` sub-facts)*
- **Review state:** `NOT YET REVIEWED`
- **Documented dependencies:** Depends on `D-08`; interacts with `D-10` (`BR-08`) and `D-21` (`project_managers`).
- **Recommendation Only *(NOT a team decision)*:** `PT1` (`project_teams`) + `PM1` (`projects.manager_user_id`); remove erroneous `users → project_teams` line in [project-erd.md](file:///C:/Algebra/Algebraaaa/database/database-diagrams/project-erd.md#L23).
- **Final team decision:**
- **Approved / Rejected / Deferred:**
- **Reason:**
- **Approving members:**
- **Decision date:**
- **Discussion notes:**
- **Follow-up actions:**

### D-10 — One Active Project Per Student (`BR-08` Enforcement)
- **Current status:** `PENDING APPROVAL` *(`BR-08` itself is a `CONFIRMED` sub-fact)*
- **Review state:** `NOT YET REVIEWED`
- **Documented dependencies:** Interacts with `D-09` (`project_teams` cannot enforce per-student rule alone) and `D-02`.
- **Recommendation Only *(NOT a team decision)*:** Option A (`student_projects` + partial unique index) if students differ within a team or need history; Option B only if strictly 1 active project per team.
- **Final team decision:**
- **Approved / Rejected / Deferred:**
- **Reason:**
- **Approving members:**
- **Decision date:**
- **Discussion notes:**
- **Follow-up actions:**

### D-11 — Task Assignment (`task_assignments`) & `task_comments`
- **Current status:** `PENDING APPROVAL` *(`BR-06`, `BR-07`, `BR-09` are `CONFIRMED` sub-facts)*
- **Review state:** `NOT YET REVIEWED`
- **Documented dependencies:** Depends on `D-02` & `D-04`; affects `D-12` (`assignment_id` on `progress_updates`).
- **Recommendation Only *(NOT a team decision)*:** `TA1` (`tasks.assigned_to_member_id` only for MVP); `comment_by_user_id → users.user_id`; confirm `DATE` vs. `TIMESTAMPTZ` for `deadline`.
- **Final team decision:**
- **Approved / Rejected / Deferred:**
- **Reason:**
- **Approving members:**
- **Decision date:**
- **Discussion notes:**
- **Follow-up actions:**

### D-12 — `progress_updates` vs. `submissions` (`BR-10`–`BR-12`)
- **Current status:** `PENDING APPROVAL` *(`BR-10`–`BR-12` are `CONFIRMED` sub-facts; table ownership open)*
- **Review state:** `NOT YET REVIEWED`
- **Documented dependencies:** Interacts with `D-11` (`assignment_id`), `D-13` (`submission_reviews`), `D-14` (`submission_files`), and `D-19` (`work_date` timezone).
- **Recommendation Only *(NOT a team decision)*:** Option A (clean split: `progress_updates` immutable daily updates + `submissions` deliverables) + `I1` (PostgreSQL `BEFORE UPDATE OR DELETE` trigger on daily updates).
- **Final team decision:**
- **Approved / Rejected / Deferred:**
- **Reason:**
- **Approving members:**
- **Decision date:**
- **Discussion notes:**
- **Follow-up actions:**

### D-13 — Task Review/Approval Locus & Conditional `ai_reviews`
- **Current status:** `PENDING APPROVAL` *(`BR-13` reviewer roles are `CONFIRMED` sub-facts)*
- **Review state:** `NOT YET REVIEWED`
- **Documented dependencies:** Interacts with `D-12` (`submissions`) and `D-21` (`ai_reviews`).
- **Recommendation Only *(NOT a team decision)*:** `R3 (lean)` if multi-round review history is needed (else `R1`) + `AI-1` (defer `ai_reviews`).
- **Final team decision:**
- **Approved / Rejected / Deferred:**
- **Reason:**
- **Approving members:**
- **Decision date:**
- **Discussion notes:**
- **Follow-up actions:**

### D-14 — `documents` vs. `submission_files` (`BR-18`)
- **Current status:** `PENDING APPROVAL` *(`BR-18` upload capability is a `CONFIRMED` sub-fact)*
- **Review state:** `NOT YET REVIEWED`
- **Documented dependencies:** Interacts with `D-12` (`submissions`) and `D-22` (`BigInt` `file_size_bytes`).
- **Recommendation Only *(NOT a team decision)*:** Option A (keep separate; preserve M4 `documents` baseline, optionally add `file_size_bytes BIGINT` if upload caps apply).
- **Final team decision:**
- **Approved / Rejected / Deferred:**
- **Reason:**
- **Approving members:**
- **Decision date:**
- **Discussion notes:**
- **Follow-up actions:**

### D-15 — Audit/History Consolidation (`project_history` vs. `audit_logs`)
- **Current status:** `PENDING APPROVAL`
- **Review state:** `NOT YET REVIEWED`
- **Documented dependencies:** Depends on `D-21` confirming `audit_logs` is in scope.
- **Recommendation Only *(NOT a team decision)*:** Option A (drop `project_history`; use unified Member 4 `audit_logs`).
- **Final team decision:**
- **Approved / Rejected / Deferred:**
- **Reason:**
- **Approving members:**
- **Decision date:**
- **Discussion notes:**
- **Follow-up actions:**

---

## Group 4 – Member 4 Policies, Cross-Cutting Standards & Tooling (`D-16` through `D-20` and `D-22`)

*Documented sequence rationale ([member1_team_architecture_approval_pack.md](file:///C:/Algebra/Algebraaaa/database/database-docs/member1_team_architecture_approval_pack.md) §3): `D-16` applies if `D-01`/`D-21` confirm M4 scope; `D-17` requires finalized tables from Groups 1–3; `D-18` requires finalized FK graph from Groups 2–3; `D-19` governs `work_date` (`D-12`) and `session_date` (`D-16`); `D-20` locks down `BR-05`/`06`/`13`/`14`–`17` enforcement; `D-22` must be confirmed with `backend/` before authoring `schema.prisma`.*

### D-16 — Attendance & Leave Policies (Including `database-hardening.md`)
- **Current status:** `PENDING APPROVAL` *(M4 17-table baseline is verified in isolated test DB only, not centrally approved)*
- **Review state:** `NOT YET REVIEWED`
- **Documented dependencies:** Depends on `D-01`/`D-21` confirming Member 4 scope; interacts with `D-19` (timezone).
- **Recommendation Only *(NOT a team decision)*:** `A1` (session-based) + `L1` (defer leave overlap rule) + `S1` (no FK to `leave_requests`) + `H2` (targeted adapted CHECKs in central migration `0003`, leaving Phase 6 artifacts untouched).
- **Final team decision:**
- **Approved / Rejected / Deferred:**
- **Reason:**
- **Approving members:**
- **Decision date:**
- **Discussion notes:**
- **Follow-up actions:**

### D-17 — Canonical Status Enums, Naming & Casing
- **Current status:** `PENDING APPROVAL`
- **Review state:** `NOT YET REVIEWED`
- **Documented dependencies:** Requires finalized table/module list from Groups 1–3; interacts with `D-05` (role strings) and `D-16` (`meeting_attendance.attendance_status`).
- **Recommendation Only *(NOT a team decision)*:** Lowercase `snake_case` everywhere; `E1` (Prisma `enum`) for stable state machines and `E2` (`VARCHAR` + `CHECK`) for extensible categories (exact value sets to be supplied by team).
- **Final team decision:**
- **Approved / Rejected / Deferred:**
- **Reason:**
- **Approving members:**
- **Decision date:**
- **Discussion notes:**
- **Follow-up actions:**

### D-18 — Referential Action (`ON DELETE` / `ON UPDATE`) Policy
- **Current status:** `PENDING APPROVAL`
- **Review state:** `NOT YET REVIEWED`
- **Documented dependencies:** Requires final FK graph from Groups 2–3 (especially `task_assignments`, `submission_files`, `submission_reviews`, `BR-12` daily updates).
- **Recommendation Only *(NOT a team decision)*:** Option A — tiered `RESTRICT` / `SET NULL` / `CASCADE` (switching M3 review/evidence/assignment FKs from `Cascade` to `Restrict`), `ON UPDATE CASCADE` everywhere.
- **Final team decision:**
- **Approved / Rejected / Deferred:**
- **Reason:**
- **Approving members:**
- **Decision date:**
- **Discussion notes:**
- **Follow-up actions:**

### D-19 — Naming Conventions & PostgreSQL Timezone Handling
- **Current status:** `PENDING APPROVAL`
- **Review state:** `NOT YET REVIEWED`
- **Documented dependencies:** Governs `work_date` (`D-12`) and `session_date` (`D-16`).
- **Recommendation Only *(NOT a team decision)*:** `TZ1` (`TIMESTAMPTZ` everywhere + confirmed club IANA timezone + `updated_at` consistency) and `N1` (plural `snake_case`, documenting `communication` as exception if preserving M4 Phase 6 name verbatim).
- **Final team decision:**
- **Approved / Rejected / Deferred:**
- **Reason:**
- **Approving members:**
- **Decision date:**
- **Discussion notes:**
- **Follow-up actions:**

### D-20 — Access-Control Enforcement Locus (Application Layer vs. PostgreSQL RLS)
- **Current status:** `PENDING APPROVAL` *(`BR-05`, `BR-06`, `BR-13`, `BR-14`–`BR-17` rules are `CONFIRMED` sub-facts)*
- **Review state:** `NOT YET REVIEWED`
- **Documented dependencies:** Affects backend authorization design and `indexing-strategy.md`.
- **Recommendation Only *(NOT a team decision)*:** Option A (backend/Prisma app layer + automated tests for MVP).
- **Final team decision:**
- **Approved / Rejected / Deferred:**
- **Reason:**
- **Approving members:**
- **Decision date:**
- **Discussion notes:**
- **Follow-up actions:**

### D-22 — Prisma Major Version, Configuration & `BigInt` Handling
- **Current status:** `PENDING APPROVAL` *(stack `PostgreSQL 18` / `Prisma` / `Node.js` / `TypeScript` is `CONFIRMED`)*
- **Review state:** `NOT YET REVIEWED`
- **Documented dependencies:** Interacts with `D-03` (`SERIAL` vs. `IDENTITY` SQL output) and `D-14` (`BigInt` `file_size_bytes`); must be confirmed with `backend/` before authoring [schema.prisma](file:///C:/Algebra/Algebraaaa/database/prisma/schema.prisma).
- **Recommendation Only *(NOT a team decision)*:** Confirm exact Prisma major/minor version with `backend/` for PostgreSQL 18.7, pin one shared version, and define `BigInt` JSON DTO serialization.
- **Final team decision:**
- **Approved / Rejected / Deferred:**
- **Reason:**
- **Approving members:**
- **Decision date:**
- **Discussion notes:**
- **Follow-up actions:**

---

## Overall Meeting Sign-Off (Blank)

- **Meeting concluded date:**
- **Total Approved / Rejected / Deferred:** **5 Approved** (`D-01`, `D-02`, `D-03`, `D-04`, `D-21`) / **0 Rejected** / **0 Deferred** / **17 Pending Approval** (`D-05`–`D-08` working recommendations recorded, NOT yet approved; `D-09`–`D-20`, `D-22` not yet reviewed)
- **Next Gate Authorized?:** *(Yes / No — update [member1_decision_register.md](file:///C:/Algebra/Algebraaaa/database/database-docs/member1_decision_register.md) only after explicit sign-off)*
- **Signatures / Confirmations (Members 1–4 + Project Lead / Backend as applicable):**
  - Member 1:
  - Member 2:
  - Member 3:
  - Member 4:
  - Project Lead / Backend:

---

*Prepared as a blank team meeting decision record. Zero existing files were modified and zero decisions were approved, rejected, or inferred.*
