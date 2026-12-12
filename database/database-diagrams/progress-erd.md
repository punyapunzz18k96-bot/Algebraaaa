# Progress ER Diagram

**Member 3 – Daily Progress Tracking** · PostgreSQL + Prisma · **PROPOSED** pending Member1 + team. `complete-erd`,`schema.prisma`,migrations,other-members untouched. No invented rules. 

## Purpose

`progress_updates`, confirmed daily-update + immutable + uniqueness + visibility; reconcile `submissions`; keys + relationships + cardinality. 

## Scope

**Confirmed:** daily work update; one per student per task per day; no edit after submission; Admin all; PM managed; TL own team across all sections; student own; Admin+PM+TL review/approve. **Proposed:** `progress_updates` attrs `progress_id`,`assignment_id`,`work_date`,`completion_percentage`,`work_description`,`created_at`; `member_id`,`task_id`. `progress_updates` + `submissions`. 

## Status
PROPOSED; render + Member1 review + `progress_updates`/`submissions` reconciliation pending. 

## Relevant database design details
- `UNIQUE(member_id,task_id,work_date)` [alternate `assigned_to_member_id`; `student_id`; `assignment_id`; `UNIQUE(assignment_id,work_date)`; `UNIQUE(member_id,task_id,work_date)`.] 
- insert-only + `CHECK 0<=completion_percentage<=100`. `work_date` DATE + day boundary. `created_at`. no overwrite. 
- visibility queries `members.team_id`,`members.section_id`,`projects.manager_user_id`,`project_teams`, `members.user_id`. 

```mermaid
erDiagram
    members ||--o{ progress_updates : "submits"
    tasks ||--o{ progress_updates : "has"
    assignments ||--o{ progress_updates : "has"
    members ||--o{ tasks : "assigned"
    projects ||--o{ tasks : "contains"
    teams ||--o{ members : "has"
    sections ||--o{ members : "contains"

    progress_updates {
        integer progress_id PK
        integer member_id FK
        integer task_id FK
        integer assignment_id FK
        date work_date
        integer completion_percentage
        text work_description
        timestamptz created_at
    }

    members {
        integer member_id PK
        integer user_id FK
        integer team_id FK
        integer section_id FK
    }

    tasks {
        integer task_id PK
        integer project_id FK
        integer assigned_to_member_id FK
    }

    assignments {
        integer task_assignment_id PK
        integer task_id FK
        integer member_id FK
    }

    projects {
        integer project_id PK
        integer manager_user_id FK
    }

    teams {
        integer team_id PK
    }

    sections {
        integer section_id PK
        integer team_id FK
        varchar name
    }

    submissions {
        integer submission_id PK
        integer task_id FK
        integer member_id FK
    }
```

**`assignments`** conditional (vs. `task_id`,`member_id` on `progress_updates`). **`submissions`** separate [pending]. 

**`UNIQUE(member_id,task_id,work_date)`. No `UNIQUE` on `progress_id`. `submissions` reconciliation.** 

## Confirmed + proposed + pending
Confirmed listed; proposed attr + model separated. 

## Pending
final table name; `assignment_id`; `member_id`,`task_id`,`student_id`; `work_date`; `completion_percentage`; `work_description`; `created_at`,`submitted_at`; `UNIQUE`; immutable enforcement; `submissions`; `progress` vs `submissions`. render + review. 
