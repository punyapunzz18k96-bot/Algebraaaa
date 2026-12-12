# Member ER Diagram

**Member 2 – Member Management** · PostgreSQL + Prisma · **PROPOSED** pending Member-1 + team. `schema.prisma`, migrations, other ERDs untouched. 

## Purpose

Member profile + team + section + skills. `members`, `member_skills`; conditional `skills`; `users`. Confirmed: one team; one section in team; sections Frontend/Backend/Database; individual login. 

## Scope

- `members` (student; `members` vs `students` pending; `member_id` vs `student_id`.) 
- `teams`,`sections` external references; pending Member1/3; team→section. 
- `member_skills` simple vs normalized `skills`. 
- `member_status`,`student_usn`,`department`,`phone`,`joining_date`, timestamps proposed + pending. 

## Status
**PROPOSED – not yet designed-approved;** Mermaid render + review pending. 

## Relevant database design details
- `users` **1:1** `members`. 
- `teams` **1:N** `members`. `sections` **1:N** `members`. `teams` **1:N** `sections`. 
- `members` **1:N** `member_skills`. `skills` **1:N** `member_skills`; `members` **M:N** `skills`. 
- No duplicate `member_skills`. Section→team match. 

```mermaid
erDiagram
    users ||--o| members : "has profile"
    teams ||--o{ members : "has"
    sections ||--o{ members : "contains"
    teams ||--o{ sections : "has"
    members ||--o{ member_skills : "has"
    skills ||--o{ member_skills : "linked"

    users {
        integer user_id PK
        varchar name
        varchar email UK
    }

    members {
        integer member_id PK
        integer user_id FK
        varchar student_usn UK
        varchar department
        varchar phone
        date joining_date
        varchar member_status
        integer team_id FK
        integer section_id FK
        timestamptz created_at
        timestamptz updated_at
    }

    teams {
        integer team_id PK
        varchar name
    }

    sections {
        integer section_id PK
        integer team_id FK
        varchar name
    }

    member_skills {
        integer member_skill_id PK
        integer member_id FK
        integer skill_id FK
        varchar skill_name
        varchar skill_level
    }

    skills {
        integer skill_id PK
        varchar name UK
    }
```

**Simple vs normalized `member_skills`.** Simple: `member_skills(member_skill_id, member_id, skill_name, skill_level)`, `UNIQUE(member_id,skill_name)`; drop `skills`. Normalized: `member_skills(member_id,skill_id,skill_level)`, `UNIQUE(member_id,skill_id)`, `skills`. Shown diagram includes conditional `skills` + `skill_id`, while `skill_name` noted for simple. `skills` not created if simple chosen; **not unsupported** if chosen; pending. 

## Confirmed
**[CONFIRMED]** individual login; one team; one section in team; Frontend/Backend/Database. **[PROPOSED]** `members`,`member_skills`,`skills`, attributes. **[PENDING]** parent key names/types; `student_usn` + UNIQUE; `member_status`; `skill_level`. 

## Pending decisions
- [ ] members vs students; PK name/type; `user_id`; `team_id`,`section_id`; section→team; `student_usn`; `member_status`; `department`,`phone`,`joining_date`; timestamps; `member_skills` simple/normalized; `skill_level`; `skills`; FK policy; render + review. 
