# Progress Tracking Module

**Member 3 – Project, Team, Task and Progress Management**
**Technology:** PostgreSQL + Prisma ORM (Node.js + TypeScript)
**Status:** **PROPOSED** pending Member1 + team. Confirmed daily-update rules preserved; nothing invented; nothing executed. 

## Finding legend
CONFIRMED · PROPOSED · PENDING CONFIRMATION · ISSUE FOUND

## 1. Module overview
Progress tracking + daily updates + visibility + `progress_updates`. Confirmed daily-work-update constraints must be reconciled with task-stated `progress_updates`; `submissions` separate in `submissions.md`. ERD `database-diagrams/progress-erd.md`. 

## 2. Purpose
Students submit daily work updates; preserve progress history; daily reporting; one update per student per task per day; no editing after submission; validate `completion_percentage`; correct `UNIQUE`; visibility rules; reconcile `progress_updates` + `submissions`. 

## 3. Functional requirements

### Confirmed
- **Students submit daily work updates.** 
- **Only one daily work update per student per task per day.** 
- **Daily work updates cannot be edited after submission.** 
- **Visibility:** **Only Admin views all students' daily progress**; PM views projects they manage + progress; TL views own-team students across all sections; **Student views only own progress.** 
- Admin/PM/TL can review + approve completed tasks. 
- Task→one student; member one team + one section; section Frontend/Backend/Database. 

### Task-stated + proposed
- `progress_updates` `[suggested attributes]` `progress_id`,`assignment_id`,`work_date`,`completion_percentage`,`work_description`,`created_at`. 
- **Preserve progress history;** **do not overwrite previous records**; **daily progress reporting**; **`CHECK 0 <= completion_percentage <= 100`**; **UNIQUE confirmed + coordinate**. 
- `assignment_id` reference + pending `task_id`,`member_id`,`student_id`. Confirmed FK to student+task; member3 `task_assignments` conditional. 
- `progress_updates` name + `submissions` reconciliation pending. 

## 4. Conflict resolution analysis (PROPOSED recommendations; NOT approved)

1. **Confirmed `daily work update` vs `submissions`.** Repo `submissions.md` currently uses `submissions` as daily-work-update records + pending reconciliation. This task adds `progress_updates` + `submissions`. 
2. **Proposed clean split** **[PENDING Member1 + team; not silently asserted]:** 
   - `progress_updates` = **daily immutable progress** entries; `UNIQUE(member_id,task_id,work_date)`; insert-only; `work_description`,`completion_percentage`; 
   - `submissions` = **completed work submission** + `submission_files` + `submission_reviews`. 
   But confirmed BR-11/12 must say **which** table carries them. 
3. **Proposed unify** **[PENDING]:** use `submissions` as canonical daily-work-update table with `UNIQUE(member_id,task_id,work_date)` + insert-only; `progress`/`progress_updates` read model; `submission_files`,`submission_reviews`. `completion_percentage`,`work_description`,`work_date`,`assigned...` map onto `submissions`. 
4. **Recommendation for Member1:** avoid two competing daily-update tables; pick one canonical immutable daily-update table; separate `progress_updates` only if additional progress history is confirmed; keep `submissions` separate only if completed-work submissions are confirmed separate from daily updates. 
5. Confirmed can't contradict: don't name `progress_updates` + `submissions` both claiming BR-11/12 without saying which. 

## 5. Entity descriptions
**`progress_updates`.** Possible canonical `daily_work_updates`,`submissions`. Parent `tasks`,`members`,`users`,`teams`,`sections`,`projects`. 

## 6. Complete table definitions

### `progress_updates`
| Column | Type | Null | Notes |
|---|---|---|---|
| `progress_id` | `INTEGER` identity | NOT NULL PK | suggested name; `progress_update_id`,`id`,`daily_update_id` pending; task-stated `progress_id`. 
| `assignment_id` | `INTEGER` FK→`task_assignments.task_assignment_id` | pending | suggested. Confirmed FK is **member + task + day**; if no `task_assignments`, use `task_id`,`member_id`. `assignment_id` vs `task_id`; don't invent |
| `task_id` | `INTEGER` FK→`tasks.task_id` | pending | **if direct;** confirmed task |
| `member_id`,`student_id` | `INTEGER` FK→`members.member_id` | pending | **if direct;** confirmed student; `member_id` pending Member1/2. Task→one member anyway |
| `work_date` | `DATE` | NOT NULL | **day**; `date`,`progress_date`,`daily_date`,`update_date` pending. **Day boundary timezone** pending. NOT TIMESTAMPTZ for confirmed per-day rule unless explicitly day derivation |
| `completion_percentage` | `INTEGER`/`NUMERIC` | pending | **validate** `CHECK 0..100`; `INTEGER` simple; numeric percentage pending; not negative; not >100. 
| `work_description` | `TEXT` | pending | proposed; `description`,`work_done`,`progress_description`; **required?** confirmed not explicitly; pending. 
| `created_at` | `TIMESTAMPTZ` | NOT NULL | submission time; `submitted_at` alias pending. 
| `created_by` | `INTEGER` FK→`users` | pending | proposed; confirmed author = assigned student; should match member's user; app check |

**Confirmed uniqueness** `[DB enforcement pending; coordinate Member1]`: 
- `UNIQUE(member_id, task_id, work_date)`, **OR** `UNIQUE(student_id,task_id,work_date)`, **OR** `UNIQUE(assignment_id,work_date)`, **OR** `UNIQUE(member_id,task_id,work_date)` canonical + `assignment_id` links. 
- Confirmed `assignment_id` version **must** still ensure no second update per member+task+day. 
- **UNIQUE + immutability `[proposed enforcement]`:** insert-only app; DB `RULE`/`TRIGGER` preventing `UPDATE` + `DELETE` pending; no trigger created. **No edit after submission** applies also to all fields. 
- **Progress history + no overwrite.** 

### `submissions`
Separate `submissions` `[task-stated]`; not assume double daily rule. See `submissions.md`. 

## 7. Visibility
- `Admin`: all `progress_updates`. 
- `ProjectManager`: `projects.manager_user_id` + `project_teams` etc; projects managed + their progress. 
- `TeamLeader`: `members.team_id` own team; **all sections**. 
- `Student`: `members.user_id` own `user_id`; `members.member_id`; `members` one team + section; own only. 
- exact backend filters + DB/RLS pending; no invented cross-member view. 
- `work_date`,`created_at`,`completion_percentage`,`work_description`, `task_id`, `project_id`. 

## 8. PK + FK
`progress_id`; `member_id→members`,`task_id→tasks`,`assignment_id→task_assignments`; `project` via task; `users`. 

## 9. Relationships + cardinality
`members` **1:N** `progress_updates`. `tasks` **1:N** `progress_updates`. `members` one task→multiple days; one per day per task. `assignment` **1:N** `progress_updates` + UNIQUE(assignment_id,work_date) if assignment_id. `projects` **1:N** `progress_updates`. `members→team→section`. 

## 10. Unique
Confirmed UNIQUE per member + task + **day**. PK. NOT satisfied by `progress_id`. NOT satisfied by app-only checks unless concurrency + immutability planned. 

## 11. Indexes
- `UNIQUE(member_id,task_id,work_date)`. 
- `member_id`,`task_id`,`member+task`,`member+work_date`,`task+work_date`. 
- `project_id`/`projects` filters; `created_at`. 
- Admin all; PM managed; TL team; Student own query patterns. 
- `completion_percentage` not necessary. 

## 12. Business rules
Confirmed BR-10..17 subset; **no invented percentage requirement vs confirmed** [percentage is task-stated proposed]; confirmed `completion_percentage` only task-stated. 

## 13. Example use cases
Student submits daily `work_description`,`completion_percentage` for task + `work_date`; reject second update same member+task+day; reject `-1`/`101`; reject edit after submit; Admin query all; PM query managed; TL query own team across Frontend/Backend/Database; Student query own. 

## 14. Validation
UNIQUE + immutable + `CHECK 0..100`; valid `member_id`,`task_id`,`assignment_id`,`work_date`,`created_at`. 

## 15. Dependencies
**Member1** reconcile `progress_updates` + `submissions` + `submissions` repo wording + `assignment_id`. **Member2** member/team/section. **Member3** `projects`,`teams`,`tasks`. **Member4** `notifications`,`audit_logs`. 

## 16. Pending
Final daily-update table name; `progress_id`; `assignment_id` + `task_id` + `member_id`; `work_date` + `work_date` vs `created_at`; `completion_percentage` type + meaning + whether confirmed; `work_description`; `created_at`,`submitted_at`; `created_by`; `UNIQUE` final columns; immutability trigger; progress history + `submission` separation; `project` scope; `timezone`. 

### Sample
```text
members 1; tasks 1 project_id=1 assigned_to_member_id=1
progress_updates:(1,member_id=1,task_id=1,work_date='2026-12-04',completion_percentage=75,work_description='test',created_at=...)
```
### Tests
submit; `work_date`; `0`,`50`,`100`; reject `-1`,`101`,`'fifty'`; reject duplicate member+task+day; reject edit; history; Admin/PM/TL/Student. not executed. 
