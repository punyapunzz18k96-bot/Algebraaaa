# Member Management Module

**Member 2 – Authentication and Member Management**
**Technology:** PostgreSQL + Prisma ORM (Node.js + TypeScript)
**Status:** **PROPOSED** Member-2 design pending Member-1 review + team approval. No confirmed rules created/changed; nothing invented; `schema.prisma` untouched; no migrations; no SQL executed.

## Finding legend
CONFIRMED · PROPOSED · PENDING CONFIRMATION · ISSUE FOUND

## 1. Module overview

Member/student profiles + club membership + skills. Entities: `members`, `member_skills`, proposed normalized `skills`. Links `members.user_id→users.user_id`. Confirmed team + section. ERD `database-diagrams/member-erd.md`. 

## 2. Purpose
Represent each **student** member with individual login; one team; one section in team; membership status; skills. Distinguish **auth account (`users`)** from **member profile (`members`)**. Canonical table `members` vs `students`, `member_id` vs `student_id`, key type + naming **[PENDING Member1].** 

## 3. Functional requirements
- `members` **[PROPOSED]:** `member_id`, `user_id`, `student_usn`, `department`, `phone`, `joining_date`, `member_status` + confirmed `team_id`,`section_id`. 
- **Connect member profile to appropriate user account.** 
- **No duplicate USNs where required.** `student_usn` UNIQUE **[conditional]**; nullability **[PENDING]**; **USN itself not in confirmed rules**; no invented format. 
- **Nullability** per field; **FKs**; **user↔member.** 
- **CONFIRMED:** every student individual login; one team; one section within team; sections Frontend/Backend/Database; team leader team across sections; student own progress; team/section confirmed **but `teams`/`sections` are Member-3/integration dependencies.** 
- `member_status` value set + DEFAULT **[PENDING; proposed `{active,inactive,graduated,alumni}` NOT asserted]**; `account_status` (users) separate from `member_status`. 
- Timestamps `created_at`,`updated_at` **[PROPOSED; pending]**; `joining_date`. 
- `department` + `phone` **[PROPOSED; no confirmed requirement; pending]**. 
- **Member types** beyond student **[PENDING];** `users` for Admin/PM/TL membership pending. 

## 4. Actors + permissions
Member creation/update + skill management permissions **[PENDING];** confirmed role facts in `authentication.md`; not invent. 

## 5. Entity descriptions
- **`members`** student profile. 
- **`member_skills`** member↔skill + level. 
- **`skills`** [PROPOSED optional normalized]. 
- **`users`** (auth; `authentication.md`). **`teams`,`sections`,`section`,`team`** external references [Member3 / pending]. 

## 6. Complete table definitions

### `members`
| Column | Type | Null | Notes |
|---|---|---|---|
| `member_id` | `INTEGER` identity | NOT NULL PK | name pending `member_id` vs `student_id` |
| `user_id` | `INTEGER` FK→`users.user_id` | NOT NULL | user↔member; **UNIQUE** if 1:1 |
| `student_usn` | `VARCHAR(50)` | pending | **UNIQUE where required**; USN unconfirmed; no format invented |
| `department` | `VARCHAR(100)` | NULL | proposed; unconfirmed |
| `phone` | `VARCHAR(30)` | NULL | proposed; unconfirmed; format pending |
| `joining_date` | `DATE` | pending | proposed |
| `member_status` | `VARCHAR(50)` | NOT NULL | value set + DEFAULT pending |
| `team_id` | `INTEGER` FK→`teams.team_id` | NOT NULL | **CONFIRMED one team**; FK target pending |
| `section_id` | `INTEGER` FK→`sections.section_id` | NOT NULL | **CONFIRMED one section in team**; FK target pending; team-match pending |
| `created_at` | `TIMESTAMPTZ` | pending | proposed `now()` |
| `updated_at` | `TIMESTAMPTZ` | pending | app-maintained/trigger pending |

### `member_skills` [recommended simpler version]
| Column | Type | Null | Notes |
|---|---|---|---|
| `member_skill_id` | `INTEGER` identity | NOT NULL PK | proposed name; `id` pending |
| `member_id` | `INTEGER` FK→`members.member_id` | NOT NULL | member reference |
| `skill_name` | `VARCHAR(100)` | NOT NULL | simple version; removed if normalized `skills` used; see alternative |
| `skill_level` | `VARCHAR(50)` | NULL | **value set pending**; e.g. numeric vs enum pending; don't invent |
- **UNIQUE(member_id, skill_name).** 

### Normalized alternative [PROPOSED; choice pending]
- `skills`: `skill_id` PK identity; `name` VARCHAR(100) NOT NULL UNIQUE; `category` NULL. 
- `member_skills` junction + attr: `member_skill_id` PK + `member_id` + `skill_id` FKs + `skill_level` + **UNIQUE(member_id,skill_id)**; remove `skill_name`. 
- **Recommend** normalized `skills` + `member_skills` **IF** reusable skills + consistent naming needed; simpler `member_skills.skill_name` if only per-member skill lists. No extra `skills` table created in central; `member_skills` shape pending Member1. 

## 7. Data types
PostgreSQL; INTEGER-conditional; VARCHAR + pending sizes; DATE; TIMESTAMPTZ; no invented domains. 

## 8. PK + FK
`members.member_id`, `member_skills.member_skill_id`, `skills.skill_id`. 
`members.user_id→users`; `members.team_id→teams`; `members.section_id→sections`; `member_skills.member_id→members`; `member_skills.skill_id→skills`. 
**Section→team matching** (section belongs to member's team) **[CONFIRMED section in team; DB enforcement pending].** 
**Referential policy PENDING.** 

## 9. Relationships + cardinality
- `users` **1:1** `members`. 
- `teams` **1:N** `members`. 
- `sections` **1:N** `members`. `teams` **1:N** `sections`. `members.team_id` + `members.section_id`. 
- `members` **1:N** `member_skills`. 
- `members` **1:N** `meeting_attendees` etc. (Member4 pending `members.member_id`.) 
- If `skills`: `skills` **1:N** `member_skills`; `members` **M:N** `skills` + `member_skills`. no duplicate. 

## 10. Unique
`members.user_id` UNIQUE (if 1:1); `members.student_usn` UNIQUE **where required**; `UNIQUE(member_id, skill_name)` or `UNIQUE(member_id,skill_id)`. 

## 11. Indexes
`members.user_id`, `members.team_id`, `members.section_id`, `members.member_status`, `members.student_usn`, `member_skills.member_id`, `member_skills.skill_id`, UNIQUE auto-index; avoid redundancy. 

## 12. Business rules
**Confirmed BR-01..04 + BR-02 one team + BR-04 + confirmed.** No invented `member_status`,`skill_level`,`student_usn`,`department`, phone rules. 

## 13. Example use cases
Create student member + login + team + section (Frontend/Backend/Database); view teammates across sections (Team Leader); view own progress; add skill; change section pending; **reject duplicate USN** if required; reject second team. 

## 14. Validation requirements
`user_id`,`team_id`,`section_id`; `section→team` match; `member_id` FK; `user_id` unique; `student_usn` uniqueness **where required**; NOT NULL per finalization; FK type match; skill no-dup. 

## 15. Dependencies
**Member1:** canonical name `members/students`, key, FK policy, `teams`/`sections`, `member_status`, USN requirement, `created_at`, skills, `members` vs `users`, team-leader. **Member2 auth:** `users`. **Member3:** `teams`,`sections`. **Member4:** `members`. 

## 16. Pending decisions
- [ ] members vs students; member_id vs student_id; PK; `user_id`; `student_usn` + required + UNIQUE + format; `department`,`phone`,`joining_date`; `member_status` + DEFAULT; `team_id`,`section_id` FK targets + section→team; `created_at`,`updated_at`; `member_skills` simple vs normalized + `skill_level` + `skills`; Admin/PM/TL membership; type match. 

### Sample records [test-only]
```text
users:  (1,'Test Student',...)
members:(1, user_id=1, student_usn='TEST-USN-001', department='Computer Science', phone=NULL,
         joining_date='2026-12-01', member_status='active', team_id=1, section_id=1)
        (2, user_id=2, student_usn='TEST-USN-002', team_id=1, section_id=2, ...)   [illustrative ids]
member_skills: (1, member_id=1, skill_name='PostgreSQL', skill_level='proposed')  [value pending]
```
No real PII. 

### Test scenarios
- valid member+user+team+section; missing `team_id`/`section_id` rejected per finalized rules; invalid team/section rejected; second team rejected; section-team mismatch; user↔member 1:1; `student_usn` **duplicate rejected**; `member_skills` duplicate rejected; invalid `member_id`. **not executed.** 
