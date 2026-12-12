# Project ER Diagram

**Member 3 – Project Management** · PostgreSQL + Prisma · **PROPOSED** pending Member1 + team. `complete-erd`, `schema.prisma`, migrations + other members untouched. No unapproved final schema; no invented rules. 

## Purpose

Projects + project-teams + project-manager + project-history subset; relationships + cardinality + keys. 

## Scope

**Confirmed:** Admin + PM create projects; PM views managed + progress; projects connected to teams [task-stated; model pending]; per-student one active project; project status. **Proposed:** `projects`,`project_teams`,`project_managers`,`project_history`; `projects.manager_user_id`,`projects.created_by`,`project_status`,`start_date`,`end_date`. `teams`,`users`,`members`,`tasks`. 

## Status
PROPOSED diagram; Mermaid render + Member1 review pending. 

## Relevant database design details
`projects` PK `project_id`; `project_teams` M:N + no-dup; `manager_user_id→users`; `created_by→users`; `projects`1:N`tasks`. **One active project per member is enforced in teams/progress membership, not by `project_teams`.** 

```mermaid
erDiagram
    users ||--o{ projects : "created"
    users ||--o{ projects : "managed"
    users ||--o{ project_teams : "assigned"
    projects ||--o{ project_teams : "connected"
    teams ||--o{ project_teams : "connected"
    projects ||--o{ tasks : "contains"
    projects ||--o{ progress_updates : "tracks"
    projects ||--o{ documents : "related"
    projects ||--o{ project_managers : "has"
    projects ||--o{ project_history : "records"
    users ||--o{ project_managers : "manages"

    projects {
        integer project_id PK
        varchar project_name
        text description
        integer manager_user_id FK
        integer created_by_user_id FK
        date start_date
        date end_date
        varchar project_status
        timestamptz created_at
        timestamptz updated_at
    }

    project_teams {
        integer project_team_id PK
        integer project_id FK
        integer team_id FK
        timestamptz assigned_at
        timestamptz removed_at
    }

    project_managers {
        integer project_manager_id PK
        integer project_id FK
        integer manager_user_id FK
        timestamptz assigned_at
        timestamptz revoked_at
    }

    project_history {
        integer project_history_id PK
        integer project_id FK
        varchar event_type
        integer changed_by_user_id FK
        text old_value
        text new_value
        timestamptz changed_at
    }

    teams {
        integer team_id PK
        varchar team_name
    }

    users {
        integer user_id PK
        varchar name
    }

    tasks {
        integer task_id PK
        integer project_id FK
        integer assigned_to_member_id FK
    }

    progress_updates {
        integer progress_id PK
        integer member_id FK
        integer task_id FK
        date work_date
    }

    documents {
        integer document_id PK
        integer project_id FK
    }
```

**Optional** `project_managers`,`project_history`; `documents` Member4; `progress_updates` reconciliation pending; `project_teams`; `UNIQUE(project_id,team_id)`. 

## Confirmed + proposed + pending
Confirmed rules listed; proposed attrs + model tagged. 

## Pending
status; `manager_user_id`; `created_by`; dates; `project_teams`; `project_managers`; history vs `audit_logs`; `projects`1:N`teams`; `UNIQUE(project_name)`; FK policy; render + review. 
