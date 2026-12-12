# Task ER Diagram

**Member 3 – Task Management** · PostgreSQL + Prisma · **PROPOSED** pending Member1 + team. `complete-erd`, `schema.prisma`, migrations, other members untouched. No invented rules. 

## Purpose

Tasks + assignments + comments + progress + submissions + review; relationships + cardinality + keys. 

## Scope

**Confirmed:** PM + TL create + assign; **task→one student**; task→project; multi tasks/student in one project; student one project at a time; Admin + PM + TL review/approve completed; task `title`,`description`,`assigned date`,`deadline`,`priority`,`status`,`project`. **Proposed:** `tasks`,`task_assignments`,`task_comments`,`reviewed_*`, `progress_updates`,`submissions`. 

## Status
PROPOSED; render + Member1 review pending. 

## Relevant database design details
`tasks.assigned_to_member_id` + `UNIQUE(task_id)` `task_assignments` alternative; **no M:N**; review vs `submission_reviews`. 

```mermaid
erDiagram
    projects ||--o{ tasks : "contains"
    members ||--o{ tasks : "assigned"
    users ||--o{ tasks : "created"
    users ||--o{ tasks : "assigned_by"
    users ||--o{ tasks : "reviewed_by"
    tasks ||--o{ task_comments : "has"
    tasks ||--o{ progress_updates : "has"
    tasks ||--o{ submissions : "has"
    tasks ||--o{ task_assignments : "has"
    members ||--o{ task_assignments : "assigned"
    users ||--o{ task_comments : "writes"

    tasks {
        integer task_id PK
        integer project_id FK
        varchar title
        text description
        integer assigned_to_member_id FK
        integer created_by_user_id FK
        integer assigned_by_user_id FK
        timestamptz assigned_at
        timestamptz deadline
        varchar priority
        varchar task_status
        integer reviewed_by_user_id FK
        timestamptz reviewed_at
        timestamptz created_at
        timestamptz updated_at
    }

    task_assignments {
        integer task_assignment_id PK
        integer task_id FK
        integer member_id FK
        integer assigned_by_user_id FK
        timestamptz assigned_at
        timestamptz unassigned_at
    }

    task_comments {
        integer task_comment_id PK
        integer task_id FK
        integer comment_by_user_id FK
        text comment_text
        timestamptz created_at
        timestamptz updated_at
    }

    progress_updates {
        integer progress_id PK
        integer task_id FK
        integer member_id FK
        date work_date
        integer completion_percentage
    }

    submissions {
        integer submission_id PK
        integer task_id FK
        integer member_id FK
        timestamptz submitted_at
    }

    members {
        integer member_id PK
    }

    projects {
        integer project_id PK
    }

    users {
        integer user_id PK
    }
```

**Conditional `task_assignments`.** **Confirmed `task→student` cannot create M:N.** `task_comments`. Review `approved`/`rejected`; not asserted. 

## Confirmed + proposed + pending
Confirmed marked; proposed attrs marked in `tasks.md`. 

## Pending
`assigned_to_member_id`,`task_assignments`,`task_comments`,`priority`,`task_status`,`deadline`,`assigned_at`,`review`,`reviewed_*`,`submission_reviews`,`progress_updates`. FK policy. render + review. 
