# Member 1 – Database Architecture Review & Integration Planning

**Project:** Team Algebra – Club Tracking System
**Author role:** Member 1 – Database Team Leader (architecture, requirements validation, entity/relationship integration, PK/FK standards, complete ERD planning, documentation review, Member 2/3/4 integration, central Prisma planning)
**Technology:** PostgreSQL + Prisma ORM; backend Node.js + TypeScript
**Database:** shared database, **Member 1 owns** central `schema.prisma` + migration history
**Mode:** **READ-ONLY review.** No schema, SQL, ERD, module, Phase 1/2, Member 2/3/4, Prisma, migration, or config file was modified. **This report is the only file created.** No SQL/Prisma/DB commands run; no DB connection; no secrets.

## Finding tags

- **[CONFIRMED]** – verified in repo files, or an established/confirmed project requirement; not changed.
- **[PROPOSED]** – drafts/conventions in docs (incl. Member-4 detailed tables, Member-1 PK proposal); **not** officially approved.
- **[PENDING CONFIRMATION]** – open; needs team/Member confirmation; not invented.
- **[ISSUE FOUND]** – inconsistency, conflict, duplication, gap, or risk to resolve.

---

## 1. Executive summary

**Overall.** `database/` has a **correct, complete folder scaffold** (Phase 1 ×6, Phase 2 ×8, member1 docs, 8 module-area ERDs [6 placeholder + Member-4 `attendance-erd`/`activities-erd` diagrams], 13 module docs, `schema.prisma` TODO stub, empty `migrations/`, `seed.ts` TODO, `database-scripts`, `.env.example`, `README`). **Confirmed project rules** are recorded (my Phase-1 list BR-01..BR-18 verified; this review checks against the 20 confirmed items incl. Attendance + Meetings). **Member 4** has produced the most advanced member contribution: full proposed docs + Mermaid + **11-table PostgreSQL DDL `member4-tables.sql`** + **review-only `member4-test-setup.sql`** + test scaffolding. **Members 2 + 3** docs are **starter templates**, not finalized. **No member's design is `[CONFIRMED]` approved for integration.** **Complete ERD is empty**; central Prisma schema is a **stub**; **no migrations**; no contradictions with confirmed rules were *introduced*, but **cross-member naming/modeling conflicts + provenance gaps** (detailed in §12/§14) block integration. **Readiness: foundation ready; integration NOT ready.** Nothing new invented; all uncertainty tagged.

## 2. Existing database structure assessment

**[CONFIRMED] Present + correct:** folder tree per required structure; `modules/` 13; `database-diagrams/` 8; `database-docs/phase1/` 6 + `phase2/` 8 + `relationships`,`table-documentation`,`indexing-strategy`, `member1_audit_report`, `member1_decision_register`. `prisma/schema.prisma`, `seed.ts`, `migrations/` (empty). `.env.example` placeholders; no real `.env`. **`database-scripts/`:** `sample-data.sql`, `test-queries.sql`, **Member-4 `member4-tables.sql`, `member4-test-setup.sql`** + test scaffolding **`member4-test-parents.sql`, `create-member4-test-database.sql`, `Untitled-1.sql`** + `member4`-test DB name `club_tracking_member4_test`. 

**[ISSUE FOUND] Structure vs. authorization mismatches:** `Untitled-1.sql`, `create-member4-test-database.sql`, `member4-test-parents.sql` exist in `database-scripts`; not part of required baseline + not on any member's allowed list in my records; `Untitled-1.sql` name incorrect. Cannot verify authorship. No modify. 
**[ISSUE FOUND] Content completeness:** scaffolding complete; approved content incomplete. Phase1/Phase2 = starter; confirmed vs proposed vs pending explicitly marked in most; `phase1` list = my earlier recorded confirmed rules, **not** necessarily full official PDF (absent from repo). 
**[CONFIRMED] Git:** working tree has earlier session changes + untracked member4 test helpers; `schema.prisma`, `migrations`, frontend/backend untouched; branch name irrelevant here; no commits/pushes. 

## 3. Confirmed business rules validation

Checked docs against the **20 confirmed rules** (nothing changed; conflicts flagged, not silently fixed). **[CONFIRMED]** = supported by repo/confirmed; **[ISSUE FOUND]** = gap/conflict in current docs; phase1 repo currently lists 18 BR-xx (BR-01..18); mapping `member1_audit_report` + `business_rules_constraint_mapping` reference BR-18 numbering.

| # | Rule | Validation | Tag |
|---|------|-----------|-----|
| 1 | Individual login per student | `authentication` + `members`; BR-01; confirmed | CONFIRMED |
| 2 | One team per student | `members` + `teams`; BR-02; `uq`... confirmed | CONFIRMED |
| 3 | One section within team | `members` + `teams`; BR-04; confirmed | CONFIRMED |
| 4 | Sections Frontend/Backend/Database | `teams` + BR-03; confirmed; storage enum-vs-table pending | CONFIRMED |
| 5 | Admin + Project Manager create projects | `projects` + BR-05; confirmed | CONFIRMED |
| 6 | PM + Team Leader create + assign tasks | `tasks` + BR-06; confirmed | CONFIRMED |
| 7 | Task → one student | `tasks` + BR-07; confirmed; `task_assignments` suggested-but-unresolved | CONFIRMED |
| 8 | Daily work updates | `progress` + `submissions` + BR-10; confirmed | CONFIRMED |
| 9 | Admin + PM + TL review completed tasks | `tasks` + BR-13; **repo says review + approve**; confirmed | CONFIRMED |
| 10 | Attendance required | `attendance` module + `attendance` table + `attendance-erd`; BUT phase1 confirmed list doesn't explicitly say "attendance required"; member4 says no extra confirmed rules | **ISSUE FOUND** (provenance) |
| 11 | Meetings required | `meetings` + `meeting_attendees` + `meeting_minutes` + `meeting_action_items` + `activities-erd`; BUT phase1 confirmed list doesn't explicitly say "meetings required"; member4 says no extra confirmed rules | **ISSUE FOUND** (provenance) |
| 12 | Students upload project docs | `documents` + BR-18; confirmed; `project_id`; separate from task submission | CONFIRMED |
| 13 | Only Admin sees all daily progress | `progress` BR-14; confirmed | CONFIRMED |
| 14 | PM sees managed projects + progress | `progress` BR-15; confirmed | CONFIRMED |
| 15 | TL sees own-team across sections | `progress` BR-16; confirmed | CONFIRMED |
| 16 | Student sees own progress only | `progress` BR-17; confirmed | CONFIRMED |
| 17 | One project per student at a time | `projects` BR-08; confirmed; **enforcement pending** | CONFIRMED |
| 18 | Multiple tasks per student in project | `tasks` BR-09; confirmed | CONFIRMED |
| 19 | One daily update per student per task per day | `progress`/`submissions` BR-11; confirmed; **DB enforcement pending; exact `work_date` pending** | CONFIRMED |
| 20 | No editing after submission | `progress`/`submissions` BR-12; confirmed; **enforcement pending** | CONFIRMED |

**[ISSUE FOUND] Phrasing reconciliation:** my repo's BR-13 includes **approve**; this task says **review completed tasks**; both match; no rule changed. **[ISSUE FOUND] BR numbering:** repo BR-01..18 vs. task lists 20 items; mapping must be renumbered to 20 by Member 1 in a later approved edit; **not changed here**. 

## 4. Member-wise design review

### Member 1 – Central Architecture  [PROPOSED + PENDING; nothing approved]
- **Entity/relationship integration:** consolidated inventory in §5; conflicts in §12/§14; `member1_audit_report`, `member1_decision_register`. 
- **PK/FK standards:** proposal `INTEGER GENERATED BY DEFAULT AS IDENTITY`; per-table `<entity>_id`; integer-compatible FKs; **not approved**. 
- **Complete ERD:** `complete-erd.md` **placeholder**; member module ERDs to integrate; only Member-4 diagrams currently populated. 
- **Naming:** conventions proposed in §8; **not applied**. 
- **Prisma planning:** `schema.prisma` stub; integration plan in §13; **not implemented**. 
- **Issues:** attendance/meeting provenance; naming conflicts; no full official requirement PDF; confirmed rules count discrepancy. 

### Member 2 – Authentication & Member Management [PROPOSED suggestions + PENDING; starter docs]
- **users** (suggested `user_id`,`name`,`email`,`password_hash`,`account_status`,`created_at`,`updated_at`; unique email; hash-only; activation/deactivation) — pending; **no passwords/credentials in repo**. 
- **members/students** (`member_id`,`user_id`,`student_usn`,`department`,`phone`,`joining_date`,`member_status`,`member_skills`, `members`/`students` naming; confirmed each student individual login + team/section; **one team + one section**; `team_members` vs direct FK; extra member types pending). 
- **roles + permissions:** suggested `roles`,`permissions`,`user_roles`,`role_permissions`; **role-name conflict** `ProjectManager`/`TeamLeader` vs `Project Manager`/`Team Leader`; **confirmed roles** Admin/Project Manager/Team Leader/Student; permissions mapping (who creates/reviews/views per confirmed rules) pending; **app-level vs DB/RLS** pending. 
- **Auth relationships:** user↔member link; `users.user_id` referenced by Member-4 `created_by`/`uploaded_by`/`sender_id`/etc.; `members.member_id` referenced; types integer-conditional; **not created**. 
- **Corrections needed:** canonical table name; PK name; `users` vs `members`; section storage. 

### Member 3 – Projects/Teams/Tasks/Progress/Submissions [PROPOSED suggestions + PENDING; starter docs]
- **projects:** `project_id`,`project_name`,`description`,`manager_user_id`,`start_date`,`end_date`,`project_status`,`created_at`; Admin+PM create; PM managed view; one project per student; `project_id→members`?; `project_teams`; `manager_user_id`. 
- **teams + team sections:** `teams`,`team_members`,`project_teams`, team leader assignment, membership history; sections Frontend/Backend/Database; `team_id`; confirmed one team + one section per student; **"one team per student" vs "no multiple active teams"** reconcile. 
- **tasks:** suggested `tasks`,`task_assignments`,`task_comments`; title/description/due/priority/status/project; assigned date; **confirmed one student per task; multiple tasks; PM+TL create+assign; Admin+PM+TL review/approve**; `task→project`? `task→team/section`?; approval-state. 
- **progress + daily updates:** `progress` + `submissions`; confirmed **daily work update; one/student/task/day; immutable; no edit**; suggested `progress_updates` (`completion_percentage`,`work_description`,`work_date`,`assignment_id`, history-preserving) + `submissions`,`submission_files`,`submission_reviews`,`ai_reviews` (if implemented); **`progress` vs `submissions` vs `progress_updates` vs confirmed "daily work update" naming unresolved**; `progress_updates` history-preserving vs confirmed immutable+1/day; **must reconcile**. 
- **submission_files:** **NOT** created anywhere; `documents` separation pending. 

### Member 4 – Attendance & Club Activities [PROPOSED in full detail; pending approval; verified consistent within member4]
- `attendance`, `leave_requests`, `meetings`, `meeting_attendees`, `meeting_minutes`, `meeting_action_items`, `documents`, `notifications`, `messages`, `activities`, `activity_participants`. 
- Consistency verified within member4 SQL: `members.member_id`, `users.user_id`, `projects.project_id`, `meetings`, `activities`; integer; order; no `submission_files`. 
- `attendance-erd` + `activities-erd` match SQL. 
- `member4-tables.sql` + `member4-test-setup.sql` + `member4-test-parents.sql` (test-only; creates member1/2/3-owned `users`/`members`/`projects` in disposable test DB; conflicts flagged). 
- **Duplicates/extra test helpers** `Untitled-1.sql`, `create-member4-test-database.sql`, `member4-test-parents.sql`. 
- Confirmed rules incl. attendance/meetings/documents preserved; no confirmed attendance/leave/meeting/communication/activity rules invented. 

## 5. Complete entity inventory

### 5a. Confirmed facts implying entities; NOT final
- **User / Student / Member** (individual login; `users`+`members`; confirmed term "student"). 
- **Role** (Admin, Project Manager, Team Leader, Student; naming pending). 
- **Team** + **Section** (Frontend/Backend/Database; one team + one section/student). 
- **Project** + **project assignment** (one active project/student; created by Admin/PM; `project_teams` pending). 
- **Task** + **task assignment** (one task→one student; multi/student; PM+TL; `task_assignments` pending; `task_comments` pending). 
- **DailyWorkUpdate** / **submission** (one/student/task/day; immutable; exact name + `progress`/`submissions` split pending). 
- **Review / approval** on completed tasks (Admin/PM/TL; model pending). 
- **Document** (student project docs; `project_id`; pending; BR-18). 

### 5b. Proposed Member-4 tables [PROPOSED; not approved; not created centrally]
`attendance`, `leave_requests`, `meetings`, `meeting_attendees`, `meeting_minutes`, `meeting_action_items`, `documents`, `notifications`, `messages`, `activities`, `activity_participants`. 

### 5c. Proposed Member-2 tables [PROPOSED; not created]
`users`, `members`, `roles`, `permissions`, `user_roles`, `role_permissions`, `member_skills`. 

### 5d. Proposed Member-3 tables [PROPOSED; not created]
`projects`, `teams`, `team_members`, `project_teams`, `tasks`, `task_assignments`, `task_comments`, `progress`/`progress_updates`, `submissions`, `submission_files`, `submission_reviews`, `ai_reviews`. 

### 5e. Supporting / pending [PENDING; no confirmed rules; not added by Member4]
`attendance_sessions`, `leave_balances`, `announcements`, `feedback`, `achievements`, `audit_logs`, `analytics_records`. 

### 5f. External referenced parents (by Member-4 SQL; pending; not created)
`members(member_id)`, `users(user_id)`, `projects(project_id)`. 

## 6. Primary key and foreign key review

**Primary keys [PROPOSED]:** `INTEGER` + `GENERATED BY DEFAULT AS IDENTITY` (Member-1 register; not approved); per-table key; integer-compatible FKs; `<entity>_id`. **[PENDING]** official approval; final names; `INTEGER` vs `BIGINT` vs **UUID** (UUID evaluated; not chosen); natural keys; per-entity exceptions. **Junction tables:** `meeting_attendees`, `activity_participants` = surrogate identity PK + `UNIQUE` no-dup; alternative composite PK possible pending; `meeting_minutes.meeting_id` UNIQUE for 1:1; `leave_requests`, etc. single key. 

**Foreign keys [PROPOSED]; must reference existing PK/UNIQUE; integer-compatible.** Member-4 FKs verified to `members(member_id)`,`users(user_id)`,`projects(project_id)`,`meetings(meeting_id)`,`activities(activity_id)`. **Cross-member:** members→team/section; member→user; task→project/student; progress/submission→task + student; review→task+reviewer; documents→users/projects/members; Member-4→users/members/projects. **[ISSUE]** can't verify external column names + PK type + no unintended extra FKs until Member2/3 finalize. **[ISSUE]** `members` vs `students` + `member_id` vs `student_id`. **[ISSUE]** confirmed says student not member. 

**Referential actions [PROPOSED; NOT auto-approved].** Member-4 examples: attendance/leave member `RESTRICT`; meeting_attendees meeting `CASCADE`, member `RESTRICT`; meeting_minutes meeting `CASCADE`, created_by `SET NULL`; meeting_action_items meeting `CASCADE`, assignee `SET NULL`; documents uploader `RESTRICT`, project/member `SET NULL`; notifications recipient `CASCADE`; messages sender/receiver `RESTRICT`. Consider history preservation + confirmed no-edit/immutable + protect attendance/leave history + club doc retention + message retention; **final policy pending; no CASCADE/RESTRICT/SET NULL approved.** 

## 7. Relationship and cardinality review

- `members` 1:N attendance, leave_requests, meeting_attendees, meeting_action_items, activity_participants, documents.member_id; `users` 1:N documents.uploaded_by, leave.reviewed_by, meetings.created_by, meeting_minutes.created_by, notifications, messages.sender/receiver, activities.created_by; `projects` 1:N documents.project_id. 
- `meetings` 1:N meeting_attendees + meeting_action_items; `meetings` 1:1 meeting_minutes; **meeting↔member M:N**; `meetings` minutes **optional**; `meeting_action_items` **optional/if supported**. 
- `activities` 1:N activity_participants; **activity↔member M:N**; no duplicates. 
- Member-3 `meeting`... n/a. **Member-3 `projects`1:N tasks + teams/progress/submissions; `teams`1:N members; team membership M:N `team_members`; project M:N team `project_teams`; member→project one-active-at-a-time; task→student N:1; student→task N:M; daily update N:1 task + N:1 member + uniqueness (member,task,day).** [PROPOSED/PENDING]. 
- Member-2 users1:N member; roles/permissions M:N `user_roles` + `role_permissions`. 
- **Many-to-many** uses junction tables. **No-dup UNIQUE.** Participation mandatory vs optional per markings. 

## 8. Naming convention review  [PROPOSED recommendations; nothing applied]

- **Tables:** snake_case, **plural** (`members`,`projects`,`meetings`,`activities`, `activity_participants`, `leave_requests`, `meeting_action_items`); reconcile `members` vs `students`, `documents` vs `submission_files`, `progress` vs `submissions` vs `progress_updates`. Junction `<a>_<b>`. 
- **Columns:** snake_case; `<table>_id` FK name = referenced `<parent>_id` (`member_id`,`user_id`,`project_id`,`team_id`,`section_id`,`task_id`,`meeting_id`,`activity_id`,`document_id`,`notification_id`,`message_id`,`leave_id`,`minutes_id`,`action_item_id`); pick `member_id` OR `student_id`. 
- **PKs:** `<entity>_id` INTEGER identity. **FK names:** `fk_<table>_<column>` / `fk_<table>_<referenced>`. 
- **Constraints:** `uq_<table>_<cols>`; `chk_<table>_<rule>`; `pk_<table>`. 
- **Indexes:** `idx_<table>_<cols>`; avoid duplicating PK/UNIQUE auto-indexes. 
- **Status fields:** `<entity>_status` vs `approval_status` vs `is_read`; canonical enums pending. 

## 9. Constraint and indexing review

**Constraints [PROPOSED/PENDING].** `PRIMARY KEY`, `FOREIGN KEY`, `NOT NULL`, `UNIQUE`, `CHECK`, `DEFAULT`. Confirmed uniqueness candidates: unique login/email; one attendance per member+date/session; no duplicate meeting participant; no duplicate activity participant; `meeting_minutes` 1:1; **daily update `(student/member,task,day)`**; one team + one section per student; 3 sections per team; task/student rules. Confirmed `CHECK`s: date ranges; leave `end_date>=start_date`; meeting `end_time>=start_time`; attendance check-out≥check-in; one-project-at-a-time (DB mechanism pending); `approval_status` **proposed** set; BR-11 immutability (app-level + pending DB trigger); BR-12. **Defaults:** `created_at=now()`, `upload_date=now()`, `sent_at=now()`, `is_read=false`, `approval_status='pending'` (proposed); `updated_at` app-maintained pending. 

**Indexing [PROPOSED; none created].** FK indexes; uniqueness auto-indexes; query indexes: member+date (attendance), member (leave), leave status + reviewed_by + date range, meeting_date + created_by + status, attendee meeting+member, minutes meeting, action meeting+assigned+status+due, documents uploader+project+member+date+type, notifications recipient+read+created+type, messages sender+receiver+sent+read, activity date+created_by+status + participant activity+member; member1 `indexing-strategy` notes. **Redundant indexes:** avoid re-indexing PK/UNIQUE; check overlapping `(member_id)` + `(member_id, attendance_date)`; notifications recipient + (recipient,is_read) may be redundant depending queries; don't index low-value columns. 

## 10. Duplicate or overlapping entity analysis

- `members`/`students`, `users`/`members`, `team_members`/`project_teams`/`task_assignments`, `progress`/`submissions`/`progress_updates`, `documents`/`submission_files`, `meetings`/`activities`, `notifications`/`messages`, `attendance`/`meeting_attendees`, `leave_requests`/`attendance`, `submission_reviews`/`meeting_minutes`. **No duplicates created**; all flagged pending. 
- Member-4 `documents` vs Member-3 `submissions` + `submission_files` + `documents` separation; confirmed `documents`(M4) + `submissions`(M3); no `submission_files`. 
- **`Untitled-1.sql`** duplicate `CREATE DATABASE club_tracking_member4_test;` + incorrect name; conflicts with `create-member4-test-database.sql`. 
- `sample-data.sql`,`test-queries.sql`,`member4-test-parents`,`member4-test-setup`,`member4-tables`,`create-member4-test-database`,`Untitled-1`,`member4-test-parents`. 
- **Skeletal `member4-test-parents` `users`/`members`/`projects`** would conflict with full Member1/2/3 schemas if run in same test DB; test-only clean-DB. 

## 11. Missing relationships and dependencies

- member→team; member→section; section→team; member→user; member→active project; member→task; task→project; task→member; daily update→member + task; review→task + reviewer; document→uploader + project/member; team leader→team; PM→project; progress visibility scoping. 
- `documents.member_id` + `documents.project_id` optional but **which docs require which** pending. 
- Attendance **session** linkage pending; `recorded_by`/`marked_by` pending. 
- `meeting_attendees` read/unread + `meetings` `documents`/`notifications` links pending; `meeting_action_items` assigned/project linkage pending; notification `source`/`entity_id` pending; message `conversation` pending. 
- Confirmed-rule enforcement locus: app vs DB/RLS; access-control for 13 progress + doc + module permissions. 
- **Matching parent key confirmation**; `members.member_id`, `users.user_id`, `projects.project_id`, integer type; external FK names. 

## 12. Unresolved architecture decisions (12) — each: current · problem · recommendation · reason · approval

1. **Canonical student table `members` or `students`?** Current: confirmed says **student**; Member2 suggests `members`; Member4 references `members`; pending. Problem: FK target + `member_id` vs `student_id`. Recommend `members` **or** `students` (one); alias view if needed. Reason: consistency; confirmed language. **PENDING CONFIRMATION.** 
2. **`users` + `members` relationship.** Current `users` + `members`, `user_id`, `member_id`; pending; roles `user_roles`. Problem: which holds login + profile; whether Admin/PM/TL are members; `members.user_id`. Recommend `users` (auth) **1:1** `members` (student profile); extra identity modeling later. Reason: individual login + profile separation. **PENDING.** 
3. **Final PK names + types.** Current `INTEGER` identity `_id` proposal; pending. Recommend `INTEGER` identity per table `<entity>_id`; `BIGINT` only if scale; UUID rejected-for-now. Reason: simple + FK compatible. **PENDING (Member1 proposal).** 
4. **Team sections representation.** Current confirmed names; `teams`/`sections` pending; suggests enum. Recommend `sections` table per team OR DB enum + `CHECK`, but exactly 3 per team + member `section_id` + member-team match; simpler enum `section_name`. Reason: 3 fixed sections/team + one section/student. **PENDING.** 
5. **Projects ↔ teams.** Current `project_teams`,`team_members`,`manager_user_id`; pending. Recommend `project_teams` M:N OR one `projects.team_id` if truly one team/project (not confirmed); `project_managers` pending. Reason: no confirmed project-team cardinality. **PENDING.** 
6. **One-active-project-per-student.** Current confirmed; enforcement pending. Recommend separate `student_projects`/assignment + `UNIQUE(member_id) WHERE status='active'` partial unique OR app check; `project_teams` doesn't enforce per-student; define active/closed semantics + history. Reason: confirmed BR; exact semantics. **PENDING.** 
7. **Daily updates + task submissions.** Current `progress`+`submissions`+`submissions.md`, confirmed daily-update + member3 `submissions`=daily updates; suggested `progress_updates`,`submission_files`,`submission_reviews`,`ai_reviews`. Problem: naming + shape. Recommend `daily_work_updates` OR `submissions`, one/student/task/day immutable; separate `submission_files`; `progress` = views/history; separate `reviews`. Reason: confirmed immutable + one/day + document separation. **PENDING.** 
8. **`documents` separate from task submission files?** Current `documents` proposed; `submission_files` not created; member3 checked. Recommend `documents` general/project club + `submission_files` task evidence + shared `file_storage` metadata ref; no duplication. Reason: confirmed BR-18 + member3 + member4 scope. **PENDING.** 
9. **Attendance session + daily attendance.** Current `attendance` + `UNIQUE(member,date)`; session pending; location-based check-in pending (not confirmed). Recommend `attendance_sessions` + `attendance` session link OR daily `attendance`; `UNIQUE(member,session)` OR `UNIQUE(member,date)` per rule; no GPS/geofencing. Reason: confirmed attendance; session unclear. **PENDING.** 
10. **Final status values** attendance/leave/meeting/task. Current attendance enum pending; leave proposed `{pending,approved,rejected}`; meeting pending; member3 `{scheduled...}` unknown; task review/approval pending. Recommend define canonical `check` enums or FK status tables + transitions. Reason: don't invent; confirmed only task `approval` + not `attendance`. **PENDING.** 
11. **FK deletion policy.** Current proposed `RESTRICT`/`SET NULL`/`CASCADE`; none approved. Recommend `RESTRICT` for history + audit; `SET NULL` only optional non-history refs; avoid `CASCADE` on member/progress/submission/document/attendance; `CASCADE` only junction cleanup. Reason: confirmed history + immutability. **PENDING.** 
12. **Backend vs DB permissions.** Current app-level + pending RLS; confirmed roles + scope. Recommend backend auth + role checks; DB RLS optional; enforce per-member scope; Admin all; PM managed; TL team; student own; who-can-create/review per confirmed; no permission invented. Reason: confirmed access rules. **PENDING.** 

## 13. Recommended integration sequence (for later; NOT performed)

1. **Freeze confirmed rules** (20); preserve approved Phase1/Phase2; don't alter. 
2. **Resolve §12 Q1-12** + conflicts §14 + provenance (attendance/meeting required; BR numbering; review+approve). 
3. **Member2 finalize** `users`,`members`,`roles`,`permissions`,`teams`/`sections` + names/PKs; Member3 finalize `projects`,`teams`,`tasks`,`progress/submissions`,`project_teams`,`task_assignments`; Member4 adapt member4 FKs to canonical names (no edit now). 
4. **Per-member ERDs completed** + reviewed. 
5. **Build `complete-erd.md`** Mermaid; verify PKs/FKs/cardinality/uniqueness. 
6. **Member1 approve** naming + PK + constraint + index + referential policy. 
7. **Build central `schema.prisma`** (Member1 only); reconcile models; no member independent schemas. 
8. **Lint + render**; generate reviewed **Prisma migration** in clean disposable DB; **rollback/test**. 
9. **Test** confirmed rules + relationships + constraints + permissions + member4 test (+ `member4-test-parents` in clean test DB OR applied real schemas; **not** `Untitled-1` + `create-member4-test-database` together; `CREATE DATABASE` only if absent, outside transaction). 
10. **Final table + index + `.env` docs**; team PR review. 

## 14. Risks and potential conflicts

1. **[ISSUE]** No confirmed official "Final Responsibility & Work Allocation" PDF inside repo; checks rely on provided + recorded rules. 
2. **[ISSUE]** Confirmed-rule **provenance gap**: phase1 list (18) doesn't explicitly list **attendance required + meetings required + one-active + multiple + etc. renumbering**; this review checks task-provided 20; not modifying phase1. 
3. **[ISSUE]** **Role naming** `ProjectManager`/`TeamLeader` vs `Project Manager`/`Team Leader`. 
4. **[ISSUE]** **Student vs member** + `members` vs `students`. 
5. **[ISSUE]** **Progress/submissions/daily-update** naming + **shape** (`progress_updates`,`submission_files`,`submission_reviews`,`ai_reviews`, immutable + one/day vs history-preserving). 
6. **[ISSUE]** **Documents** separation + `submission_files`. 
7. **[ISSUE]** **Attendance session** + `UNIQUE` wording + status + `recorded_by` + location-based check-in not confirmed. 
8. **[ISSUE]** **Meetings** `meeting_minutes` + `meeting_action_items` optionality; `created_at`; `meeting_link`; `end_time`. 
9. **[ISSUE]** **PK** `INTEGER` proposal vs `UUID`/`BIGINT`; not approved. 
10. **[ISSUE]** **FK `ON DELETE`** + history + confirmed no-edit + CASCADE risk. 
11. **[ISSUE]** **Cross-member FK type + name + PK match**; skeletal test-parents. 
12. **[ISSUE]** `Untitled-1.sql` duplicate + misnamed; `CREATE DATABASE` conflict + transaction; `member4-test-parents` ownership + test-db + re-run + sender/receiver OFFSET 0; `member4-test-setup` ordering. 
13. **[ISSUE]** **Scope/permission conflicts:** member4 test helpers + this task's allowed-file lists; this audit can create only `member1_architecture_review.md`. 
14. **[PENDING]** all unconfirmed status enums, fields, indexes, access policies, pending modules; no invented rules. 

## 15. Final Member 1 action checklist

- [ ] Read official allocation PDF; reconcile my recorded BR list to confirmed 20; **note attendance + meetings** requirement. 
- [ ] Resolve Q1-12 + §14; record decisions (recommendation ≠ approved); tag CONFIRMED/PROPOSED/PENDING. 
- [ ] Team confirm **members/students**, **users+members**, roles + naming + PK + FK + type + uniqueness + referential + status. 
- [ ] **Member2** finalize; **Member3** finalize; **Member4** align proposed member4 SQL/ERDs + resolve test helpers; no member edits central. 
- [ ] Build + render `complete-erd.md`; verify §5-§9 + confirmed 20 + cross-member. 
- [ ] **Central `schema.prisma`** (Member1) **after approval**; reconcile; Prisma migrations **only after approval + snapshot + disposable test**; tests; docs. 
- [ ] Confirm safety: no frontend/backend, no schema/migration edit, no SQL/DB, no secrets, no commit/push; report to team. 

---

## Appendix A – Confirmed inventory snapshot
Confirmed facts preserved. **CONFIRMED** facts · **PROPOSED** (member drafts + recommendations incl. my Member-1 PK) · **PENDING CONFIRMATION** · **ISSUE FOUND**. No `[CONFIRMED]` marking of proposed designs. Confirmed rules unchanged. No additional business rules invented. 

## Safety verification
This report is the **only** file created. No other file created/modified/renamed/deleted. `schema.prisma`, `seed.ts`, `migrations/`, `complete-erd.md`, all other ERDs, all modules, Phase1/Phase2, Member1-existing, Member2/3/4, `database-scripts`, `.env.example`, `README`, frontend/backend, root configs **untouched**. **No SQL executed; no Prisma commands; no migrations; no DB connection; no SQLTools; no secrets; no Git commit/push; no branch change.** No actual database implementation performed.
