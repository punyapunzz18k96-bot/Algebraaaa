# Projects Management Module

**Member 3 – Project, Team, Task and Progress Management**
**Technology:** PostgreSQL + Prisma ORM (Node.js + TypeScript)
**Status:** **PROPOSED** pending Member-1 + team approval. Confirmed rules preserved; nothing invented; `schema.prisma`, migrations, Member1/2/4 untouched; no SQL executed.

## Finding legend
CONFIRMED · PROPOSED · PENDING CONFIRMATION · ISSUE FOUND

## 1. Module overview

Project records + project teams + project-manager relationship + project history. ERD `database-diagrams/project-erd.md`. Related `teams.md`, `tasks.md`, `progress.md`, `submissions.md`. 

## 2. Purpose
Create + manage projects; connect projects with teams; assign project manager; project status + history; enforce per-student one active project + project team relationships; preserve project changes + task/progress events without duplicating `audit_logs`. 

## 3. Functional requirements

### Confirmed
- **Admin + Project Manager can create projects.** 
- **Project Manager can view projects they manage + progress.** 
- **Project Manager + Team Leader can create + assign tasks.** 
- **Admin + PM + TL can review/approve completed tasks.** 
- **One project per student at a time.** **Multiple tasks per student in that project.** 
- Parent `users`, `members`, `teams`. 

### Proposed
- `projects` attributes; `projects.manager_user_id`, `projects.created_by_user_id`; `project_teams`; `project_managers`; `project_status`; `project_history`. 

## 4. Actors + permissions
Admin + PM create; PM views managed; TL task create/assign on relevant project [scope pending]; creator vs manager vs assignee; permission enforcement backend vs DB pending. 

## 5. Entity descriptions
**`projects`, `project_teams`, `project_managers`, `project_history`.** `projects.teams`, `projects.tasks`, `projects.members`, `projects.team`. 

## 6. Complete table definitions

### `projects`
| Column | Type | Null | Notes |
|---|---|---|---|
| `project_id` | `INTEGER` identity | NOT NULL PK | pending Member1 |
| `project_name` | `VARCHAR(255)` | NOT NULL | task suggests `project_name`; uniqueness pending; no invented |
| `description` | `TEXT` | NULL | proposed |
| `manager_user_id` | `INTEGER` FK→`users.user_id` | pending | **Project-manager relationship**; confirmed PM vs Admin creator; NOT imply PM-only creation; NULL? pending; `manager_user_id` vs `project_manager_id`; `users` role check app-level |
| `created_by_user_id` | `INTEGER` FK→`users.user_id` | pending | proposed creator; Admin + PM; distinct from `manager_user_id` |
| `start_date` | `DATE` | pending | suggested; `CHECK(end_date >= start_date)` if both + confirmed end_date present; applies only proposed `end_date`, not confirmed list? pending |
| `end_date` | `DATE` | pending | task + suggested; not in confirmed; no invented workflow; `CHECK` pending |
| `project_status` | `VARCHAR(50)` | NOT NULL | **confirmed project status**; **value set + DEFAULT pending**; proposed `{planning,active,on_hold,completed,archived}` NOT asserted |
| `created_at` | `TIMESTAMPTZ` | NOT NULL | suggested `now()` |
| `updated_at` | `TIMESTAMPTZ` | pending | proposed app-maintained |

### `project_teams`
`project_team_id` INTEGER PK + `project_id` FK→projects + `team_id` FK→teams + `assigned_at` + `removed_at` + `created_at`. **UNIQUE(project_id,team_id)** no dup active team link; history vs current separation. 
- **Requirement: connect projects with teams.** `teams` **M:N** `projects`. 
- `assigned_by_user_id` pending. 

### `project_managers` [PROPOSED; include if multi-PM or history]
`project_manager_id` PK + `project_id` + `manager_user_id` + `assigned_at`,`revoked_at`. **UNIQUE(project_id,manager_user_id,assigned_at)** etc. **Alternative:** `projects.manager_user_id`. Recommendation: start `projects.manager_user_id`; add `project_managers` only if shared/multi managers + history confirmed. 

### `project_history` [PROPOSED; shared audit pending]
`project_history_id` PK + `project_id` + `event_type` + `changed_by_user_id` + `old_value`,`new_value`,`changed_at`. Coordinate `audit_logs` + `task_comments` + `progress_updates` + `submission_reviews` + Member4 + Member1; **no duplicate audit system**; final owner pending. 

## 7. Data types
INTEGER identity; VARCHAR; TEXT; DATE; TIMESTAMPTZ; pending sizes + type match. 

## 8. PK + FK
`projects.project_id`; `project_teams.project_id→projects`, `team_id→teams`; `manager_user_id`,`created_by_user_id→users`. `manager_user_id` + `created_by_user_id` distinct. 

## 9. Relationships + cardinality
- `users` **1:N** `projects` (created); `users` **1:N** `projects` (managed) `manager_user_id`. 
- `projects` **1:N** `tasks`. `projects` **1:N** `progress` via tasks; `projects` **1:N** `submissions` via tasks. 
- `projects` **M:N** `teams` `project_teams`. `projects` **1:N** `project_managers`; `users` **1:N** `project_managers`. 
- `projects` **1:N** `project_history`. 
- `projects` **N:1** `teams` only if single team confirmed; **not** assumed. 

## 10. Unique
PKs; **no duplicate `project_teams`**; `project_name` only if approved. **One project per student at a time** separate in `teams`; NOT satisfied by `project_teams`. 

## 11. Indexes
`projects.manager_user_id`,`projects.project_status`,`projects.created_by`,`projects.start_date`,`projects.end_date`; `project_teams.project_id`,`team_id`,UNIQUE; `project_teams.team_id`; `project_history.project_id`. 

## 12. Business rules
Confirmed only; **no invented project statuses / approval / history rules.** 

## 13. Example use cases
Admin creates; PM creates + manages + views own progress; connect project to team(s); assign manager; mark status; link tasks; review history. 

## 14. Validation
`project_id`,`team_id`,`manager_user_id`,`created_by`,`project_status`; `end_date >= start_date` [if used]; no dup project-team; FK type match; **one active project per member enforced separately.** 

## 15. Dependencies
**Member1** canonical; **Member2** `users`,`members`, roles + PM creation checks; **Member3 teams**; **Member4** `documents` etc. 

## 16. Pending
- `project_status` enum; `manager_user_id`; `created_by`; `start_date`,`end_date`; `updated_at`; `project_teams`; `project_managers`; project history; `audit_logs`; naming; FK policy; `UNIQUE(project_name)`; section; team assignment; PM scope. 

### Sample
```text
users: PM test, Admin test; teams: team 1
projects:(1,'Club Tracking','...',manager_user_id=PM,project_status='active',team...,start_date='2026-12-01')
project_teams:(1,project_id=1,team_id=1)
```
### Tests
create project Admin+PM; reject unauthorized; assign manager; connect team; no dup; invalid refs; status; history. not executed. 
