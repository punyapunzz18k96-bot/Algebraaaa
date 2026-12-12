# Teams Management Module

**Member 3 – Project, Team, Task and Progress Management**
**Technology:** PostgreSQL + Prisma ORM (Node.js + TypeScript)
**Status:** **PROPOSED** pending Member1 + team. Confirmed rules preserved; nothing invented; nothing executed. 

## Finding legend
CONFIRMED · PROPOSED · PENDING CONFIRMATION · ISSUE FOUND

## 1. Module overview
`teams`, `team_members`, `project_teams`, `sections`, team leaders, membership history + one-active-team enforcement. Coordinate **Member 2 `members`, `users`, `member_skills`, section references**; **Member4 team reads**; not recreate `members`. ERD `member-erd` + `project-erd`. *(Only `project-erd`,`task-erd`,`progress-erd` + my member3 tables can be modified by me; `member-erd` read-only! `member-erd` belongs Member2.)* 

## 2. Purpose
Create teams; add students; assign team leaders; one team per student; sections Frontend/Backend/Database; one section per student; projects↔teams; history + active membership separation. 

## 3. Functional requirements

### Confirmed
- Each student **one team** + **one section**; sections **Frontend / Backend / Database**. 
- Team Leader can view students in **own team across all sections**. 
- Role `Team Leader` + `Project Manager` + `Admin`. 
- Projects can connect with teams? **[task-stated; final project-team model pending]**; one project per student at a time separate. 

### Proposed + task-stated
- **Create teams. Add students. Assign team leaders. Connect projects. Maintain membership history.** 
- **Rule restated:** **A student cannot belong to multiple active teams simultaneously.** This aligns + is strengthened-by confirmed one team; nothing new invented. 
- Suggested `teams`,`team_members`,`project_teams`. 

## 4. Actors + permissions
Who can create teams, add students, assign team leader, connect projects? **[PENDING; not invent; likely Admin/Member1 + PM pending; TL only own-team viewing confirmed].** 

## 5. Entity descriptions
`teams`,`sections`,`team_members`,`project_teams`; `members.team_id`,`members.section_id`. 

## 6. Complete table definitions

### `teams`
| Column | Type | Null | Notes |
|---|---|---|---|
| `team_id` | `INTEGER` identity | NOT NULL PK | pending Member1 |
| `team_name` | `VARCHAR(255)` | NOT NULL | name + uniqueness pending; `name` vs `team_name` |
| `description` | `TEXT` | NULL | proposed |
| `team_leader_id` | `INTEGER` FK→`users.user_id` | pending | **Assign team leaders**; alternative `team_members.team_role`; which `members.member_id` vs `users.user_id`; pending |
| `created_at`,`updated_at` | `TIMESTAMPTZ` | pending | proposed |

### `sections`
`section_id` PK + `team_id` FK→teams + `name`/`section_name`. **Confirmed values Frontend/Backend/Database**; storage model **enum `section_name` + `CHECK` vs `sections` table** pending; exactly 3 per team pending. 
- `UNIQUE(team_id, section_name)`. 
- Confirmed **section name `Database`**, team called Club Tracking `database/` unrelated. 

### `team_members` [PROPOSED history + active + section modeling]
| Column | Type | Null | Notes |
|---|---|---|---|
| `team_member_id` | `INTEGER` identity | NOT NULL PK | name pending |
| `member_id` | `INTEGER` FK→`members.member_id` | NOT NULL | **every student**; canonical member pending |
| `team_id` | `INTEGER` FK→`teams.team_id` | NOT NULL | which team |
| `section_id` | `INTEGER` FK→`sections.section_id` | NOT NULL | which section; `section_name` alternative; `section→team` match |
| `membership_status` | `VARCHAR(50)` | pending | proposed `{active,inactive}`; confirmed only active-uniqueness |
| `is_leader` | `BOOLEAN` | NULL/pending | leader assignment alternative |
| `team_role` | `VARCHAR(50)` | NULL | pending; don't invent |
| `joined_at` | `TIMESTAMPTZ` | pending | history; `joining_date` in members separate; alias `started_at` |
| `left_at`,`ended_at`,`revoked_at` | `TIMESTAMPTZ` | NULL | history; alias pending; `CHECK(left_at >= joined_at)` pending |
| `created_at`,`updated_at` | `TIMESTAMPTZ` | pending | proposed |

**Canonical active membership:** 
- **Confirmed model** `members.team_id` + `members.section_id` [MEMBER2 PROPOSED; not overwritten]. 
- **Option A:** `members.team_id` authoritative current team; `team_members` history. 
- **Option B:** `team_members` authoritative active + history; `members.team_id` cache. 
- **Recommend Option A if confirmed one team + no history; Option B if history + DB active enforcement.** Member1 choice. 

### `project_teams` [recap; detailed `projects`]
`project_team_id`,`project_id`,`team_id`,`assigned_at`,`removed_at`. **UNIQUE(project_id,team_id).** 

## 7. Enforcement of **no multiple active teams** + **one section**

Confirmed rule + task restatement. Historical membership separate from active. **PostgreSQL-compatible** options **[proposed; NOT executed; no SQL file]:** 
1. **Simple current-only:** `UNIQUE(member_id)` on `team_members`, no history rows; or rely on `members.team_id`. 
2. **Active + history:** **partial unique index** `UNIQUE(member_id) WHERE membership_status='active' AND left_at IS NULL` (also `ended_at`, `revoked_at`; final column pending); then insert new active only after closing old. 
3. **`members.team_id` as source:** UNIQUE `member_id` always; change `team_id` + `section_id` + append `team_members` history in one transaction. 
4. **`team_members` as source:** `members.team_id` denormalized; app transaction + active partial unique. 
5. **Exclusion + range `tstzrange`** for date-ranged membership history; only if overlap rules confirmed. 
- **Don't** rely only on app checks if concurrent inserts; DB partial unique/transaction + app. 
- **No history overwrite.** 
- **One section per student** from `members.section_id`; section must belong to `members.team_id`. 
- **Exactly 3 sections per team** pending enforcement. 

**Rule correction wording:** confirmed says one team; task says no multiple *active* teams; history allowed. 

## 8. PK + FK
`teams`,`sections`,`team_members`. `sections.team_id→teams`. `team_members.member_id→members`; `team_members.team_id→teams`; `team_members.section_id→sections`. `teams.team_leader_id→users` OR `team_members.is_leader`. 

## 9. Relationships + cardinality
`teams` 1:N `members`. `teams` 1:N `sections`. `teams` 1:N `team_members`. `members` 1:1 or history `team_members`. `teams` M:N `projects`. `teams` N:1 team leader `users`. `members` one team + section. 

## 10. Unique + check
- `UNIQUE(team_id,section_name)`. 
- no duplicate current `member_id`. 
- `UNIQUE(member_id) WHERE active...`. 
- `UNIQUE(project_id,team_id)`. 
- `section→team`. `membership dates`. **no invented extra uniqueness.** 

## 11. Indexes
`teams.team_name`, `teams.team_leader_id`, `team_members.member_id`,`team_members.team_id`,`team_members.section_id`,`team_members.membership_status`, `team_members.left_at`, `sections.team_id`, `project_teams`. 

## 12. Business rules
Confirmed BR-02,BR-03,BR-04,BR-16 + task-stated `no multiple active teams`, `create teams`, `add students`, `assign leaders`, `projects`, `history`. **No invented permissions / status.** 

## 13. Example use cases
Create team + 3 sections; add Student to Frontend; move student within team preserving history; reject second active team; assign Team Leader; TL views all sections in own team; connect team to project. 

## 14. Validation
- no multiple active teams; one section; section→team; FK; history preserved; exactly 3 sections if approved; team leader valid `users`/`members`. 

## 15. Dependencies
**Member1** canonical `team_members` + `members.team_id` reconciliation + `sections` + naming + policy. **Member2** `members`,`users`. **Member4** attendance + activity reads. **Member3** project_teams. 

## 16. Pending
- `team_members` + `members.team_id/section_id` canonical; history; `team_leader_id`; `is_leader`; `team_role`; `membership_status`; `joined_at`,`left_at`,`revoked_at`; `section` storage + `sections` + alias + `UNIQUE` + exactly3; project_teams + assignment + history + permissions. 

### Sample
```text
teams:(1,'Team Algebra')
sections:(1,team_id=1,name='Frontend'),(2,...'Backend'),(3,...'Database')
members.team_id=1 member.section_id=1
team_members test membership history rows (test-only)
```
### Tests
create team+3 sections; add member active; reject second active team; section→team; no dup; history retained; assign leader; connect project. not executed. 
