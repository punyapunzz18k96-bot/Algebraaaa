# Tasks Management Module

**Member 3 – Project, Team, Task and Progress Management**
**Technology:** PostgreSQL + Prisma ORM (Node.js + TypeScript)
**Status:** **PROPOSED** pending Member1 + team. Confirmed rules preserved; nothing invented; nothing executed. 

## Finding legend
CONFIRMED · PROPOSED · PENDING CONFIRMATION · ISSUE FOUND

## 1. Module overview
Tasks + assignments + comments + review/approval. Entities `tasks`, `task_assignments`, `task_comments`. Links `projects`, `members`, `users`, `teams`, `progress_updates`, `submissions`. ERD `database-diagrams/task-erd.md`. 

## 2. Purpose
Create + assign tasks; one assigned student per task; project scope; task status + priority + deadline; comments + history; review + approve completed tasks; preserve assignment + update events. 

## 3. Functional requirements

### Confirmed
- **PM + TL can create + assign tasks.** **Admin + PM can create projects** (not necessarily tasks). 
- **Each task assigned to one student.** **Each task belongs to appropriate project.** 
- **One project per student at a time.** **Multiple tasks per student in project.** 
- **Admin + PM + TL can review + approve completed tasks.** 
- Confirmed `member_id`,`user_id`, `project_id`. 

### Task-stated + proposed
- `tasks`,`task_assignments`,`task_comments`. 
- title, description, assigned date, deadline, priority, task status, project ref. 
- assigned-student ref. 
- support assignment by authorized roles (PM/TL per confirmed); 
- preserve comments + history where required. 
- **No invented permissions / status transitions.** 

## 4. Actors + permissions
PM + TL create + assign; Admin/PM/TL review/approve; assigned Student view/submit own tasks/progress; comment permissions pending. **Team Leader scope** own team; PM scope managed projects; Admin pending. 

## 5. Entity descriptions
`tasks`, `task_assignments`, `task_comments`. 

## 6. Complete table definitions

### `tasks`
| Column | Type | Null | Notes |
|---|---|---|---|
| `task_id` | `INTEGER` identity | NOT NULL PK | pending Member1 |
| `project_id` | `INTEGER` FK→`projects.project_id` | NOT NULL | **project ref**; confirmed task→project modeling; FK target ready in member3 `projects` proposal |
| `title` | `VARCHAR(255)` | NOT NULL | **task title**; `task_name` alias pending; confirmed title not explicit column |
| `description` | `TEXT` | NULL | proposed |
| `assigned_to_member_id` | `INTEGER` FK→`members.member_id` | NOT NULL | **assigned student; one student per task.** `assigned_student_id` vs `assigned_to_user_id` vs `student_id`; canonical pending; members vs students pending. NOT NULL per confirmed if no separate `task_assignments` canonical; final pending |
| `assigned_by_user_id`,`created_by_user_id` | `INTEGER` FK→`users.user_id` | pending | **PM + TL can assign**; not invent |
| `assigned_at` | `TIMESTAMPTZ` | pending | **assigned date**; `assigned_date` DATE alternative pending; name |
| `deadline` | `TIMESTAMPTZ` | NULL/pending | **deadline**; `due_date` alias; DATE vs TIMESTAMPTZ; value pending; `CHECK(deadline...)`. `assigned_at <= deadline`. |
| `priority` | `VARCHAR(50)` | pending | **priority**; numeric vs enum pending; proposed `{low,medium,high}` NOT asserted |
| `task_status` | `VARCHAR(50)` | NOT NULL | **task status**; `status` alias; **confirmed completed + review/approve; value set + DEFAULT pending**; proposed `{todo,in_progress,submitted,completed,approved,rejected}` NOT asserted. **Daily-update status separate.** |
| `created_at`,`updated_at` | `TIMESTAMPTZ` | pending | proposed |

### `task_assignments` [PROPOSED; model pending]
Confirmed says one student per task. Two reconciliation options:
1. **Simple:** `tasks.assigned_to_member_id`; no separate table. 
2. **Separate current assignment:** `task_assignments` + `UNIQUE(task_id)`, `member_id`,`assigned_by_user_id`,`assigned_at`,`role`; task FK not also contradicting. 
3. **Assignment history:** `task_assignments` events; current student derivable; one currently assigned per task + app/DB rules. 
**Recommend** `tasks.assigned_to_member_id` first; add `task_assignments` only for history/multi assignment event auditing; **do NOT imply M:N** because confirmed one student per task. **Must not allow two currently assigned students.** 

`task_assignments` columns `[proposed]: task_assignment_id`,`task_id`,`member_id`,`assigned_by_user_id`,`assigned_at`,`unassigned_at`,`created_at`. 

### `task_comments`
`task_comment_id` PK + `task_id` FK + `comment_by_user_id`/`member_id` FK + `comment_text` TEXT NOT NULL + `created_at`,`updated_at`,`edited_at`. 
- **Cannot edit comments? NOT invented.** Confirmed **daily updates immutable** does NOT automatically mean comments immutable; pending. 
- **Preserve comments + history where required;** don't silently delete. 
- `updated_at` + `edited_at` + soft-delete pending. 

### Review / approval representation [PROPOSED; reconcile `submission_reviews`]
- `tasks.task_status` can track `completed→approved/rejected`; `reviewed_by_user_id`,`reviewed_at`,`review_remarks` optional `[proposed]`. 
- **OR** `submissions` + `submission_reviews`. Confirmed wording says review/approve **completed tasks**; member3 task says review submissions approval/rejection. **Reconciliation pending.** 
- Reviewer must be Admin/PM/TL; exact restriction backend/DB pending. 

## 7. Data types
INTEGER; VARCHAR; TEXT; TIMESTAMPTZ; BOOLEAN; pending sizes. 

## 8. PK + FK
`tasks.task_id`; `tasks.project_id→projects`; `tasks.assigned_to_member_id→members`; `created_by`/`assigned_by→users`. `task_assignments.task_id→tasks`; `member_id→members`. `task_comments.task_id→tasks`; `comment_by→users`/`members`. 

## 9. Relationships + cardinality
`projects` **1:N** `tasks`. `members` **1:N** `tasks`. `tasks` **N:1** `members`. `users` **1:N** `tasks` (created/assigned_by/reviewed_by). 
- `tasks` **1:N** `task_assignments` if history. `members` **1:N** `task_assignments`. **No M:N** because one task→one currently assigned student. 
- `tasks` **1:N** `task_comments`. 
- `tasks` **1:N** `progress_updates`. 
- `tasks` **1:N** `submissions`. 
- `tasks` **1:1/1:N** `submission_reviews` depending review model. 

## 10. Unique + check
PKs; no duplicate `UNIQUE(task_id)` in `task_assignments` if current assignment; no duplicate participants; no invented title uniqueness. `CHECK(assigned_at <= deadline)`, `CHECK(deadline...)`, `CHECK(priority...)`, `CHECK(task_status...)` only after confirmed. 

## 11. Indexes
`tasks.project_id`,`assigned_to_member_id`,`project+member`,`task_status`,`deadline`,`priority`,`created_at`,`assigned_by`,`reviewed_by`. `task_assignments.task_id`,`member_id`. `task_comments.task_id`,`created_at`. 

## 12. Business rules
Confirmed only; no invented `priority`, `task_status`, `deadline`, `approval workflow`, `comment edit`. 

## 13. Example use cases
PM/TL create task in project + assign student; change status; comment; submit completed work; Admin/PM/TL review/approve; reject + review remarks; view my tasks; view project tasks. 

## 14. Validation
- valid `project_id`,`member_id`,`user_id`. 
- exactly one assigned student per task. 
- task belongs to project. 
- member one active project = projects + teams + app/DB rule, not satisfied by `tasks`. 
- member can have multiple tasks in same project. 
- authorized assigner. 
- completed task review/approval. 
- deadline range + type match. 

## 15. Dependencies
**Member1** canonical + `task_assignments`,`task_comments`,`review`,`progress` reconciliation. **Member2** `members`,`users`. **Member3** `projects`,`teams`. **Member4** `notifications`,`audit_logs`,`documents`. 

## 16. Pending
- `assigned_to_member_id`,`project_id`,`created_by`,`assigned_by`,`reviewed_by`,`reviewed_at`,`review_remarks`. 
- `assigned_at` `assigned_date`, `deadline` `due_date`, `assigned_at` type. 
- `priority`; `task_status`; `task` name `title`. 
- `task_assignments` model; `task_comments`; history; `review` vs `submission_reviews`; `approved`/`rejected`; comment mutability. 

### Sample
```text
projects:(1,...); members:(1,...); 
tasks:(1,project_id=1,title='Build database',assigned_to_member_id=1,task_status='in_progress',priority='proposed',deadline=...,project...)
task_comments:(1,task_id=1,comment_by_user_id=1,comment_text='test')
```
### Tests
create+assign; invalid project/member; one student; multiple tasks same project; reject second currently assigned; authorized roles; progress; submission; review approve; comment. not executed. 
