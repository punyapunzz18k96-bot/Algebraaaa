# Gate 2 – Complete Integrated ERD Blueprint (Draft Report)

**Project:** Team Algebra – Club Tracking System  
**Path:** `C:\Algebra\Algebraaaa\database\`  
**Author Role:** Member 1 – Database Team Leader  
**Stage:** **Gate 2 – Complete Integrated ERD Preparation** *(draft report only; [complete-erd.md](file:///C:/Algebra/Algebraaaa/database/database-diagrams/complete-erd.md) NOT modified)*  
**Baseline:** Original inspection report + Gate 1 Architecture Decision Review (`D-01`–`D-22`) + all 7 module ERDs + 13 module docs + 3 Prisma proposals + Member 4 verified 17-table SQL baseline (PostgreSQL 18.7, isolated test DB)

> [!IMPORTANT]
> **Draft & Protection Notice**
> - This is a **separate preparation report**. **Nothing here is formally approved.**
> - [complete-erd.md](file:///C:/Algebra/Algebraaaa/database/database-diagrams/complete-erd.md), [schema.prisma](file:///C:/Algebra/Algebraaaa/database/prisma/schema.prisma), [ALL_FILES_MERGED.md](file:///C:/Algebra/Algebraaaa/database/ALL_FILES_MERGED.md), `prisma/migrations/`, and all Member 2, 3, and 4 proposals and completed Phase 6 artifacts were **NOT** modified.
> - **Zero SQL executed. Zero migrations created. Zero Git commits/pushes.**
> - **No foreign keys or business relationships have been invented.** Every edge shown comes strictly from existing project docs/proposals; conflicting or unresolved relationships are explicitly tagged **`PENDING APPROVAL`**.

---

## Status Legend & Entity Summary

| Tag | Meaning |
|---|---|
| **`[CONFIRMED-BACKED]`** | Entity/relationship directly implied by confirmed `BR-01`–`BR-18` (exact physical table/column names still pending `D-01`–`D-22` sign-off). |
| **`[PROPOSED]`** | Defined in Member 2/3/4 module docs, ERDs, or `.prisma` proposals; **not** approved for central schema yet. |
| **`[PENDING APPROVAL]`** | Conditional, optional, conflicting, or unresolved entity/relationship requiring Gate 1 sign-off (`D-01`–`D-22`). |
| **`[VERIFIED – TEST DB ONLY]`** | Member 4 17-table design verified live in isolated `club_tracking_member4_test` (PostgreSQL 18.7, Phase 6 PASS); **not** yet integrated into central `schema.prisma`. |

### Candidate Entity Counts Across All 7 Module ERDs
- **Member 2** ([authentication-erd.md](file:///C:/Algebra/Algebraaaa/database/database-diagrams/authentication-erd.md), [member-erd.md](file:///C:/Algebra/Algebraaaa/database/database-diagrams/member-erd.md), [member2-prisma-proposal.prisma](file:///C:/Algebra/Algebraaaa/database/modules/member2-prisma-proposal.prisma)): **7 proposed + 1 conditional (`skills`) = 8 candidate entities**
- **Member 3** ([project-erd.md](file:///C:/Algebra/Algebraaaa/database/database-diagrams/project-erd.md), [task-erd.md](file:///C:/Algebra/Algebraaaa/database/database-diagrams/task-erd.md), [progress-erd.md](file:///C:/Algebra/Algebraaaa/database/database-diagrams/progress-erd.md), [member3-prisma-proposal.prisma](file:///C:/Algebra/Algebraaaa/database/modules/member3-prisma-proposal.prisma)): **15 candidate entities** *(includes optional/conditional tables)*
- **Member 4** ([attendance-erd.md](file:///C:/Algebra/Algebraaaa/database/database-diagrams/attendance-erd.md), [activities-erd.md](file:///C:/Algebra/Algebraaaa/database/database-diagrams/activities-erd.md), [member4-prisma-proposal.prisma](file:///C:/Algebra/Algebraaaa/database/modules/member4-prisma-proposal.prisma), [member4-tables.sql](file:///C:/Algebra/Algebraaaa/database/database-scripts/member4-tables.sql)): **17 preserved entities** *(157 cols [94 NN / 63 NULL], 17 PKs, 33 FKs, 11 CHECKs, 4 UNIQUEs, 77 indexes, 27 defaults, 17 identity columns)*
- **Total across proposals:** **39 proposed + 1 conditional (`skills`) = 40 candidate entities** *(excludes conceptual-only `submission_history` mentioned once in [submissions.md](file:///C:/Algebra/Algebraaaa/database/modules/submissions.md) without attributes, and excludes unmodeled `student_projects` candidate discussed under `D-10` — not invented here)*.
- **Total documented FK edges:** **76 FKs** in the 3 Prisma proposals (**26 wired** + **50 unwired scalar FKs**) + **1 conditional FK** (`member_skills.skill_id -> skills.skill_id` in [member-erd.md](file:///C:/Algebra/Algebraaaa/database/database-diagrams/member-erd.md)) = **77 candidate FK edges**.

---

## 1. Complete Integrated Overview Diagram (All 12 Subject Areas)

Shows how all 7 module ERDs and all 12 subject areas connect through the shared hub entities (`users`, `members`, `teams`, `sections`, `projects`, `tasks`, `meetings`, `activities`). Detailed column-level Mermaid diagrams follow in Section 2.

```mermaid
flowchart TB
    subgraph S1["1. Authentication & Roles (M2)"]
        users["users (PK: user_id)"]
        roles["roles (PK: role_id)"]
        permissions["permissions (PK: permission_id)"]
        user_roles["user_roles [PENDING D-05]"]
        role_permissions["role_permissions [PENDING D-05]"]
    end

    subgraph S2["2. Member Management (M2)"]
        members["members [PENDING D-02]"]
        member_skills["member_skills [PENDING D-06]"]
        skills["skills [CONDITIONAL D-06]"]
    end

    subgraph S34["3 & 4. Projects, Teams & Membership (M3)"]
        teams["teams"]
        sections["sections [PENDING D-07]"]
        team_members["team_members [PENDING D-08]"]
        projects["projects"]
        project_teams["project_teams [PENDING D-09]"]
        project_managers["project_managers [OPTIONAL D-09]"]
        project_history["project_history [OPTIONAL D-15]"]
    end

    subgraph S56["5 & 6. Tasks, Progress & Submissions (M3)"]
        tasks["tasks"]
        task_assignments["task_assignments [CONDITIONAL D-11]"]
        task_comments["task_comments"]
        progress_updates["progress_updates [RECONCILE D-12]"]
        submissions["submissions [RECONCILE D-12]"]
        submission_files["submission_files [D-14]"]
        submission_reviews["submission_reviews [RECONCILE D-13]"]
        ai_reviews["ai_reviews [CONDITIONAL D-13]"]
    end

    subgraph S7["7. Attendance & Leave (M4 - 17-table baseline)"]
        attendance_sessions["attendance_sessions"]
        attendance["attendance"]
        leave_requests["leave_requests"]
    end

    subgraph S8["8. Meetings & Meeting Attendance (M4)"]
        meetings["meetings"]
        meeting_attendance["meeting_attendance"]
        meeting_minutes["meeting_minutes (1:1)"]
        action_items["action_items"]
    end

    subgraph S910["9 & 10. Documents, Comm, Announcements & Notifications (M4)"]
        documents["documents [D-14]"]
        communication["communication"]
        announcements["announcements"]
        notifications["notifications"]
    end

    subgraph S1112["11 & 12. Feedback, Achievements, Audit & Supporting (M4)"]
        feedback["feedback"]
        achievements["achievements"]
        audit_logs["audit_logs [D-15]"]
        analytics_records["analytics_records"]
        activities["activities"]
        activity_participants["activity_participants"]
    end

    %% Core Auth/Member links
    users -->|"1:0..1"| members
    users -->|"1:N (cond)"| user_roles
    roles -->|"1:N (cond)"| user_roles
    roles -->|"1:N (cond)"| role_permissions
    permissions -->|"1:N (cond)"| role_permissions
    members -->|"1:N"| member_skills
    skills -->|"1:N (cond)"| member_skills

    %% Org & Project links
    users -->|"leads (pend)"| teams
    teams -->|"1:N"| sections
    teams -->|"1:N (BR-02/D-08)"| members
    sections -->|"1:N (BR-04/D-07)"| members
    members -->|"history (pend)"| team_members
    teams -->|"1:N (pend)"| team_members
    sections -->|"1:N (pend)"| team_members
    users -->|"creates/manages"| projects
    projects -->|"M:N via"| project_teams
    teams -->|"M:N via"| project_teams
    projects -->|"opt"| project_managers
    users -->|"opt"| project_managers
    projects -->|"opt"| project_history
    users -->|"opt"| project_history

    %% Task/Progress/Submission links
    projects -->|"1:N"| tasks
    members -->|"assigned N:1"| tasks
    users -->|"created/assigned/reviewed"| tasks
    tasks -->|"1:0..1 (cond)"| task_assignments
    members -->|"cond"| task_assignments
    users -->|"cond"| task_assignments
    tasks -->|"1:N"| task_comments
    users -->|"writes"| task_comments
    tasks -->|"1:N"| progress_updates
    members -->|"1:N"| progress_updates
    task_assignments -->|"cond"| progress_updates
    users -->|"created_by"| progress_updates
    tasks -->|"1:N"| submissions
    members -->|"1:N"| submissions
    submissions -->|"1:N"| submission_files
    users -->|"uploaded_by"| submission_files
    submissions -->|"1:N"| submission_reviews
    users -->|"reviewed_by"| submission_reviews
    submissions -->|"1:N (cond)"| ai_reviews

    %% M4 hubs
    attendance_sessions -->|"1:N"| attendance
    meetings -->|"1:N"| meeting_attendance
    meetings -->|"1:0..1"| meeting_minutes
    meetings -->|"1:N"| action_items
    activities -->|"1:N"| activity_participants
    users -->|"creates/marks/approves"| S7
    members -->|"attendance/leave"| S7
    users -->|"creates/marks/writes"| S8
    members -->|"attends/assigned"| S8
    meetings -->|"1:N optional"| documents
    users -->|"uploads/sends/receives/publishes"| S910
    members -->|"optional ref"| documents
    projects -->|"optional ref"| documents
    projects -->|"optional ref"| announcements
    users -->|"submits/awards/actor/generates/creates"| S1112
    members -->|"earns/participates"| S1112
    projects -->|"optional context"| achievements
```

*(Overview note: Arrows from `users` and `members` to `S7`/`S8`/`S910`/`S1112` are aggregated to subgraph boxes for legibility; exact table-level FKs appear in Diagrams 2D–2E and Section 4.)*

---

## 2. Logical Subject-Area Mermaid ER Diagrams (Full Keys & Attributes)

*(In Mermaid `erDiagram` syntax, columns that are both FK and UNIQUE are shown with `FK` and listed in the table's **Unique Constraints** in Section 3. Diagrams 2A–2E contain **78 relationship lines** representing **77 unique FK edges**, because `teams ||--o{ sections : "has (BR-03)"` appears in both Diagram 2A and Diagram 2B for cross-diagram context. Type label note (`C-02`): `datetime` in Diagrams 2A–2C reflects Member 2 (`9` `DateTime` fields) and Member 3 (`39` `DateTime` fields) Prisma proposals that do **not** currently configure `@db.Timestamptz` (pending `D-19`), whereas `timestamptz` in Diagrams 2D–2E reflects Member 4's actual `@db.Timestamptz` / SQL `TIMESTAMPTZ` definitions. No invented edges are included.)*

### 2A. Subject Areas 1 & 2 – Authentication, Roles & Member Management (Member 2)

```mermaid
erDiagram
    users ||--o{ user_roles : "assigned (PENDING D-05)"
    roles ||--o{ user_roles : "includes (PENDING D-05)"
    users ||--o{ user_roles : "assigned_by (PENDING D-05)"
    roles ||--o{ role_permissions : "granted (PENDING D-05)"
    permissions ||--o{ role_permissions : "granted_to (PENDING D-05)"
    users ||--o| members : "has profile (PENDING D-04)"
    members ||--o{ member_skills : "has"
    skills ||--o{ member_skills : "linked (PENDING D-06)"
    teams ||--o{ members : "contains (BR-02)"
    sections ||--o{ members : "contains (BR-04)"
    teams ||--o{ sections : "has (BR-03)"

    users {
        integer user_id PK
        varchar name "VARCHAR(255) doc / String Prisma"
        varchar email UK "VARCHAR(255) NN"
        varchar password_hash "VARCHAR(255) NN"
        varchar account_status "VARCHAR(50) NN"
        datetime created_at "NN default now() (no @db.Timestamptz)"
        datetime updated_at "Prisma @updatedAt (no @db.Timestamptz)"
    }
    roles {
        integer role_id PK
        varchar name UK "VARCHAR(50) NN"
        text description "NULL"
        datetime created_at "NN default now() (no @db.Timestamptz)"
        datetime updated_at "NN @updatedAt (no @db.Timestamptz)"
    }
    permissions {
        integer permission_id PK
        varchar name UK "VARCHAR(100) NN"
        text description "NULL"
        varchar module "VARCHAR(50) NULL"
    }
    user_roles {
        integer user_role_id PK
        integer user_id FK "NN"
        integer role_id FK "NN"
        datetime created_at "NN default now() (no @db.Timestamptz)"
        integer assigned_by FK "NULL unwired"
    }
    role_permissions {
        integer role_permission_id PK
        integer role_id FK "NN"
        integer permission_id FK "NN"
        datetime created_at "NN default now() (no @db.Timestamptz)"
    }
    members {
        integer member_id PK
        integer user_id FK "NN UK"
        varchar student_usn UK "VARCHAR(50) NULL"
        varchar department "VARCHAR(100) NULL"
        varchar phone "VARCHAR(30) NULL"
        date joining_date "NULL"
        varchar member_status "VARCHAR(50) NN"
        integer team_id FK "NN unwired"
        integer section_id FK "NN unwired"
        datetime created_at "NN default now() (no @db.Timestamptz)"
        datetime updated_at "NN @updatedAt (no @db.Timestamptz)"
    }
    member_skills {
        integer member_skill_id PK
        integer member_id FK "NN"
        integer skill_id FK "ALT normalized D-06"
        varchar skill_name "ALT simple D-06"
        varchar skill_level "VARCHAR(50) NULL"
    }
    skills {
        integer skill_id PK "CONDITIONAL D-06"
        varchar name UK "VARCHAR(100) NN"
        varchar category "NULL doc only"
    }
    teams {
        integer team_id PK "external M3"
        varchar team_name
    }
    sections {
        integer section_id PK "external M3"
        integer team_id FK
        varchar name
    }
```

### 2B. Subject Areas 3 & 4 – Projects, Project Teams & Team Membership (Member 3)

*(Note: Erroneous `users ||--o{ project_teams` line from [project-erd.md](file:///C:/Algebra/Algebraaaa/database/database-diagrams/project-erd.md#L23) is **excluded** because `project_teams` contains no user FK column.)*

```mermaid
erDiagram
    users ||--o{ projects : "creates (BR-05)"
    users ||--o{ projects : "manages (BR-15)"
    projects ||--o{ project_teams : "connected (PENDING D-09)"
    teams ||--o{ project_teams : "connected (PENDING D-09)"
    projects ||--o{ project_managers : "has (OPTIONAL D-09)"
    users ||--o{ project_managers : "manages (OPTIONAL D-09)"
    projects ||--o{ project_history : "records (OPTIONAL D-15)"
    users ||--o{ project_history : "changed_by (OPTIONAL D-15)"
    users ||--o{ teams : "leads (PENDING D-08)"
    teams ||--o{ sections : "has (BR-03)"
    teams ||--o{ team_members : "tracks (PENDING D-08)"
    sections ||--o{ team_members : "assigns (PENDING D-08)"
    members ||--o{ team_members : "history (PENDING D-08)"

    projects {
        integer project_id PK
        varchar project_name "VARCHAR(255) NN"
        text description "NULL"
        integer manager_user_id FK "NULL unwired"
        integer created_by_user_id FK "NULL unwired"
        date start_date "NULL"
        date end_date "NULL"
        varchar project_status "VARCHAR(50) NN"
        datetime created_at "NN default now() (no @db.Timestamptz)"
        datetime updated_at "NN @updatedAt (no @db.Timestamptz)"
    }
    project_teams {
        integer project_team_id PK
        integer project_id FK "NN"
        integer team_id FK "NN"
        datetime assigned_at "NULL (no @db.Timestamptz)"
        datetime removed_at "NULL (no @db.Timestamptz)"
        datetime created_at "NN default now() (no @db.Timestamptz)"
    }
    project_managers {
        integer project_manager_id PK "OPTIONAL"
        integer project_id FK "NN"
        integer manager_user_id FK "NN unwired"
        datetime assigned_at "NULL (no @db.Timestamptz)"
        datetime revoked_at "NULL (no @db.Timestamptz)"
    }
    project_history {
        integer project_history_id PK "OPTIONAL"
        integer project_id FK "NN"
        varchar event_type "VARCHAR(50) NN"
        integer changed_by_user_id FK "NULL unwired"
        text old_value "NULL"
        text new_value "NULL"
        datetime changed_at "NN default now() (no @db.Timestamptz)"
    }
    teams {
        integer team_id PK
        varchar team_name "VARCHAR(255) NN"
        text description "NULL"
        integer team_leader_id FK "NULL unwired"
        datetime created_at "NN default now() (no @db.Timestamptz)"
        datetime updated_at "NN @updatedAt (no @db.Timestamptz)"
    }
    sections {
        integer section_id PK
        integer team_id FK "NN"
        varchar name "VARCHAR(50) NN"
        datetime created_at "NN default now() (no @db.Timestamptz)"
    }
    team_members {
        integer team_member_id PK "PENDING D-08"
        integer member_id FK "NN unwired"
        integer team_id FK "NN"
        integer section_id FK "NULL unwired"
        varchar membership_status "VARCHAR(50) NN"
        boolean is_leader "NULL"
        varchar team_role "VARCHAR(50) NULL"
        datetime joined_at "NULL (no @db.Timestamptz)"
        datetime left_at "NULL (no @db.Timestamptz)"
        datetime created_at "NN default now() (no @db.Timestamptz)"
        datetime updated_at "NN @updatedAt (no @db.Timestamptz)"
    }
    users {
        integer user_id PK "external M2"
    }
    members {
        integer member_id PK "external M2"
    }
```

### 2C. Subject Areas 5 & 6 – Tasks, Progress Updates & Submissions (Member 3)

*(Normalizes `assignments` from [progress-erd.md](file:///C:/Algebra/Algebraaaa/database/database-diagrams/progress-erd.md) to `task_assignments` and wires `submissions` per [member3-prisma-proposal.prisma](file:///C:/Algebra/Algebraaaa/database/modules/member3-prisma-proposal.prisma) & [submissions.md](file:///C:/Algebra/Algebraaaa/database/modules/submissions.md).)*

```mermaid
erDiagram
    projects ||--o{ tasks : "contains"
    members ||--o{ tasks : "assigned (BR-07)"
    users ||--o{ tasks : "created_by (BR-06)"
    users ||--o{ tasks : "assigned_by (BR-06)"
    users ||--o{ tasks : "reviewed_by (BR-13)"
    tasks ||--o| task_assignments : "current (PENDING D-11)"
    members ||--o{ task_assignments : "assigned (PENDING D-11)"
    users ||--o{ task_assignments : "assigned_by (PENDING D-11)"
    tasks ||--o{ task_comments : "has"
    users ||--o{ task_comments : "writes (PENDING D-11)"
    tasks ||--o{ progress_updates : "tracks (BR-10..12)"
    members ||--o{ progress_updates : "submits (BR-10..12)"
    task_assignments ||--o{ progress_updates : "via (PENDING D-12)"
    users ||--o{ progress_updates : "created_by"
    tasks ||--o{ submissions : "has (PENDING D-12)"
    members ||--o{ submissions : "submits (PENDING D-12)"
    submissions ||--o{ submission_files : "attachments (D-14)"
    users ||--o{ submission_files : "uploaded_by"
    submissions ||--o{ submission_reviews : "reviews (PENDING D-13)"
    users ||--o{ submission_reviews : "reviewed_by"
    submissions ||--o{ ai_reviews : "ai_check (COND D-13)"

    tasks {
        integer task_id PK
        integer project_id FK "NN"
        varchar title "VARCHAR(255) NN"
        text description "NULL"
        integer assigned_to_member_id FK "NN unwired"
        integer created_by_user_id FK "NULL unwired"
        integer assigned_by_user_id FK "NULL unwired"
        datetime assigned_at "NULL (no @db.Timestamptz)"
        datetime deadline "NULL (DATE vs TZ pend; no @db.Timestamptz)"
        varchar priority "VARCHAR(50) NULL"
        varchar task_status "VARCHAR(50) NN"
        integer reviewed_by_user_id FK "NULL unwired"
        datetime reviewed_at "NULL (no @db.Timestamptz)"
        text review_remarks "NULL"
        datetime created_at "NN default now() (no @db.Timestamptz)"
        datetime updated_at "NN @updatedAt (no @db.Timestamptz)"
    }
    task_assignments {
        integer task_assignment_id PK "CONDITIONAL D-11"
        integer task_id FK "NN UK"
        integer member_id FK "NN unwired"
        integer assigned_by_user_id FK "NULL unwired"
        datetime assigned_at "NULL (no @db.Timestamptz)"
        datetime unassigned_at "NULL (no @db.Timestamptz)"
        datetime created_at "NN default now() (no @db.Timestamptz)"
    }
    task_comments {
        integer task_comment_id PK
        integer task_id FK "NN"
        integer comment_by_user_id FK "NULL unwired"
        text comment_text "NN"
        datetime created_at "NN default now() (no @db.Timestamptz)"
        datetime updated_at "NN @updatedAt (no @db.Timestamptz)"
        datetime edited_at "NULL (no @db.Timestamptz)"
    }
    progress_updates {
        integer progress_id PK "PENDING APPROVAL D-12"
        integer member_id FK "NN unwired"
        integer task_id FK "NN"
        integer assignment_id FK "NULL unwired"
        date work_date "NN"
        integer completion_percentage "NULL CHECK 0..100 pend"
        text work_description "NULL"
        datetime created_at "NN default now() (no @db.Timestamptz)"
        integer created_by FK "NULL unwired"
    }
    submissions {
        integer submission_id PK "PENDING APPROVAL D-12"
        integer task_id FK "NN"
        integer member_id FK "NULL unwired"
        date work_date "NULL"
        datetime submitted_at "NULL (no @db.Timestamptz)"
        datetime created_at "NN default now() (no @db.Timestamptz)"
        text work_description "NULL"
        integer completion_percentage "NULL"
        varchar status "VARCHAR(50) NULL"
    }
    submission_files {
        integer submission_file_id PK
        integer submission_id FK "NN"
        varchar file_name "VARCHAR(255) NN"
        varchar file_url "VARCHAR(2048) NN"
        varchar file_type "VARCHAR(100) NULL"
        bigint file_size_bytes "NULL CHECK >= 0 pend"
        integer uploaded_by FK "NULL unwired"
        datetime uploaded_at "NN default now() (no @db.Timestamptz)"
    }
    submission_reviews {
        integer submission_review_id PK "RECONCILE D-13"
        integer submission_id FK "NN"
        integer reviewed_by FK "NULL unwired"
        varchar review_status "VARCHAR(50) NULL"
        datetime reviewed_at "NULL (no @db.Timestamptz)"
        text review_remarks "NULL"
        datetime approved_at "NULL (no @db.Timestamptz)"
        datetime rejected_at "NULL (no @db.Timestamptz)"
        datetime created_at "NN default now() (no @db.Timestamptz)"
    }
    ai_reviews {
        integer ai_review_id PK "CONDITIONAL D-13"
        integer submission_id FK "NN"
        varchar ai_model_name "VARCHAR(255) NULL"
        text ai_result "NULL"
        float ai_score "NULL"
        text ai_feedback "NULL"
        datetime created_at "NN default now() (no @db.Timestamptz)"
    }
    projects {
        integer project_id PK "external M3"
    }
    members {
        integer member_id PK "external M2"
    }
    users {
        integer user_id PK "external M2"
    }
```

### 2D. Subject Areas 7 & 8 – Attendance, Leave & Meetings (Member 4 — 7 of 17 preserved tables)

```mermaid
erDiagram
    users ||--o{ attendance_sessions : "creates"
    attendance_sessions ||--o{ attendance : "tracks"
    members ||--o{ attendance : "has"
    users ||--o{ attendance : "marks"
    members ||--o{ leave_requests : "submits"
    users ||--o{ leave_requests : "approves"
    users ||--o{ meetings : "creates"
    meetings ||--o{ meeting_attendance : "records"
    members ||--o{ meeting_attendance : "attends"
    users ||--o{ meeting_attendance : "marks"
    meetings ||--o| meeting_minutes : "has (1:0..1)"
    users ||--o{ meeting_minutes : "writes"
    meetings ||--o{ action_items : "generates"
    members ||--o{ action_items : "assigned_to"
    users ||--o{ action_items : "creates"

    attendance_sessions {
        integer session_id PK
        varchar session_title "VARCHAR(255) NN"
        date session_date "NN"
        time start_time "NULL"
        time end_time "NULL"
        varchar session_type "VARCHAR(50) NULL"
        varchar location "VARCHAR(255) NULL"
        text description "NULL"
        integer created_by FK "NN"
        timestamptz created_at "NN default now()"
    }
    attendance {
        integer attendance_id PK
        integer member_id FK "NN"
        integer session_id FK "NN"
        varchar attendance_status "VARCHAR(50) NN CHECK"
        timestamptz marked_at "NN default now()"
        integer marked_by FK "NN"
        timestamptz check_in_at "NULL"
        timestamptz check_out_at "NULL"
        text notes "NULL"
        timestamptz created_at "NN default now()"
    }
    leave_requests {
        integer leave_id PK
        integer member_id FK "NN"
        varchar leave_type "VARCHAR(50) NULL"
        text leave_reason "NN"
        date start_date "NN"
        date end_date "NN"
        varchar approval_status "VARCHAR(50) NN def pending"
        integer approved_by FK "NULL"
        timestamptz reviewed_at "NULL"
        text review_remarks "NULL"
        timestamptz created_at "NN default now()"
        timestamptz updated_at "NULL"
    }
    meetings {
        integer meeting_id PK
        varchar meeting_title "VARCHAR(255) NN"
        text description "NULL"
        date meeting_date "NN"
        time start_time "NN"
        time end_time "NULL"
        varchar location "VARCHAR(255) NULL"
        varchar meeting_link "VARCHAR(2048) NULL"
        integer created_by FK "NN"
        varchar meeting_status "VARCHAR(50) NN def scheduled"
        timestamptz created_at "NN default now()"
    }
    meeting_attendance {
        integer meeting_attendance_id PK
        integer meeting_id FK "NN"
        integer member_id FK "NN"
        varchar attendance_status "VARCHAR(50) NULL"
        timestamptz marked_at "NULL"
        integer marked_by FK "NULL"
        text notes "NULL"
    }
    meeting_minutes {
        integer minutes_id PK
        integer meeting_id FK "NN UK"
        text content "NN"
        integer created_by FK "NULL"
        timestamptz created_at "NN default now()"
        timestamptz updated_at "NULL"
    }
    action_items {
        integer action_item_id PK
        integer meeting_id FK "NN"
        varchar title "VARCHAR(255) NULL"
        text description "NN"
        integer assigned_to_member_id FK "NULL"
        date due_date "NULL"
        varchar status "VARCHAR(50) NN def open"
        integer created_by FK "NULL"
        timestamptz created_at "NN default now()"
        timestamptz updated_at "NULL"
    }
    users {
        integer user_id PK "external M2"
    }
    members {
        integer member_id PK "external M2"
    }
```

### 2E. Subject Areas 9, 10, 11 & 12 – Documents, Communications, Announcements, Notifications, Feedback, Achievements, Audit & Supporting (Member 4 — remaining 10 of 17 preserved tables)

```mermaid
erDiagram
    users ||--o{ documents : "uploads"
    projects ||--o{ documents : "related"
    meetings ||--o{ documents : "related"
    members ||--o{ documents : "related"
    users ||--o{ announcements : "publishes"
    projects ||--o{ announcements : "scoped_to"
    users ||--o{ notifications : "receives"
    users ||--o{ communication : "sends"
    users ||--o{ communication : "receives"
    users ||--o{ feedback : "submits"
    members ||--o{ achievements : "earns"
    users ||--o{ achievements : "awards"
    projects ||--o{ achievements : "context"
    users ||--o{ audit_logs : "performs"
    users ||--o{ analytics_records : "generates"
    users ||--o{ activities : "creates"
    activities ||--o{ activity_participants : "has"
    members ||--o{ activity_participants : "participates"

    documents {
        integer document_id PK
        varchar title "VARCHAR(255) NN"
        text description "NULL"
        varchar file_name "VARCHAR(255) NN"
        varchar file_location "VARCHAR(2048) NN"
        varchar file_type "VARCHAR(100) NULL"
        integer uploaded_by FK "NN"
        integer project_id FK "NULL"
        integer meeting_id FK "NULL"
        integer member_id FK "NULL"
        varchar document_status "VARCHAR(50) NULL"
        timestamptz upload_date "NN default now()"
    }
    announcements {
        integer announcement_id PK
        varchar title "VARCHAR(255) NN"
        text content "NN"
        integer created_by FK "NN"
        varchar target_audience "VARCHAR(100) NULL def all"
        integer project_id FK "NULL"
        boolean is_pinned "NN def FALSE"
        varchar announcement_status "VARCHAR(50) NN def published"
        timestamptz published_at "NN default now()"
        timestamptz expires_at "NULL"
        timestamptz created_at "NN default now()"
    }
    notifications {
        integer notification_id PK
        integer recipient_user_id FK "NN"
        varchar title "VARCHAR(255) NN"
        text message "NN"
        varchar notification_type "VARCHAR(50) NN"
        varchar reference_type "VARCHAR(50) NULL polymorphic"
        integer reference_id "NULL polymorphic"
        boolean is_read "NN def FALSE"
        timestamptz created_at "NN default now()"
        timestamptz read_at "NULL"
    }
    communication {
        integer communication_id PK
        integer sender_id FK "NN"
        integer receiver_id FK "NN"
        varchar subject "VARCHAR(255) NULL"
        text content "NN"
        timestamptz sent_at "NN default now()"
        boolean is_read "NN def FALSE"
        timestamptz read_at "NULL"
    }
    feedback {
        integer feedback_id PK
        integer submitted_by_user_id FK "NN"
        varchar target_type "VARCHAR(50) NULL polymorphic"
        integer target_id "NULL polymorphic"
        varchar category "VARCHAR(100) NULL"
        integer rating "NULL CHECK 1..5"
        text comments "NN"
        varchar status "VARCHAR(50) NN def submitted"
        timestamptz created_at "NN default now()"
    }
    achievements {
        integer achievement_id PK
        integer member_id FK "NN"
        varchar title "VARCHAR(255) NN"
        text description "NULL"
        varchar achievement_type "VARCHAR(50) NULL"
        integer awarded_by FK "NULL"
        integer project_id FK "NULL"
        timestamptz awarded_at "NN default now()"
    }
    audit_logs {
        integer audit_log_id PK
        integer actor_user_id FK "NULL"
        varchar action "VARCHAR(100) NN"
        varchar entity_type "VARCHAR(100) NN polymorphic"
        integer entity_id "NULL polymorphic"
        jsonb old_values "NULL"
        jsonb new_values "NULL"
        text details "NULL"
        timestamptz created_at "NN default now()"
    }
    analytics_records {
        integer analytics_record_id PK
        varchar metric_name "VARCHAR(100) NN"
        varchar metric_scope "VARCHAR(50) NN polymorphic"
        integer scope_id "NULL polymorphic"
        date period_start "NN"
        date period_end "NN"
        numeric metric_value "NUMERIC(14,4) NN"
        jsonb metadata "NULL"
        integer generated_by FK "NULL"
        timestamptz generated_at "NN default now()"
    }
    activities {
        integer activity_id PK
        varchar activity_name "VARCHAR(255) NN"
        text description "NULL"
        date activity_date "NN"
        time start_time "NULL"
        time end_time "NULL"
        varchar location "VARCHAR(255) NULL"
        integer created_by FK "NN"
        varchar activity_status "VARCHAR(50) NN def scheduled"
        timestamptz created_at "NN default now()"
    }
    activity_participants {
        integer activity_participant_id PK
        integer activity_id FK "NN"
        integer member_id FK "NN"
        text participation_details "NULL"
    }
    users {
        integer user_id PK "external M2"
    }
    members {
        integer member_id PK "external M2"
    }
    projects {
        integer project_id PK "external M3"
    }
    meetings {
        integer meeting_id PK "internal M4"
    }
```

---

## 3. Detailed Entity Blueprint (All 12 Subject Areas — 40 Candidate Entities)

*(Note: For Member 2 & Member 3 proposals, `DateTime` has no `@db.Timestamptz` yet — flagged under `D-19`. For Member 4, PostgreSQL types match [member4-tables.sql](file:///C:/Algebra/Algebraaaa/database/database-scripts/member4-tables.sql) verbatim.)*

### Area 1 – Authentication and Roles (Member 2)

#### 1.1 `users` — `[CONFIRMED-BACKED]` *(BR-01; attributes `[PROPOSED]`)*
- **Columns & Types:** `user_id` INT NN (`identity`/`autoincrement`), `name` VARCHAR(255) NN *(untyped `String` in Prisma proposal)*, `email` VARCHAR(255) NN, `password_hash` VARCHAR(255) NN, `account_status` VARCHAR(50) NN *(no default)*, `created_at` DateTime/TIMESTAMPTZ NN (`now()`), `updated_at` DateTime/TIMESTAMPTZ *(NN `@updatedAt` in Prisma; NULL/pending in doc)*.
- **PK:** `user_id`. **FKs:** None.
- **Unique:** `email`.
- **Indexes:** PK `user_id` (auto), UK `email` (auto); doc-suggested `idx_users_account_status`, `idx_users_created_at` *(not in Prisma proposal)*.
- **Relationships:** `1:0..1` `members`; `1:N` `user_roles` *(cond.)* + `user_roles.assigned_by` *(pend.)*; plus hub parent to M3/M4 actor/owner FKs (see Section 4).

#### 1.2 `roles` — `[CONFIRMED-BACKED]` *(4 role names confirmed; DB strings `[PENDING APPROVAL]` `D-05`)*
- **Columns & Types:** `role_id` INT NN, `name` VARCHAR(50) NN, `description` TEXT NULL, `created_at` DateTime NN (`now()`), `updated_at` DateTime NN (`@updatedAt`).
- **PK:** `role_id`. **FKs:** None. **Unique:** `name`. **Indexes:** PK, UK `name`.
- **Relationships:** `1:N` `user_roles` *(cond.)*; `1:N` `role_permissions` *(cond.)*.

#### 1.3 `permissions` — `[PROPOSED]` / `[PENDING APPROVAL]` (`D-05`)
- **Columns & Types:** `permission_id` INT NN, `name` VARCHAR(100) NN, `description` TEXT NULL, `module` VARCHAR(50) NULL.
- **PK:** `permission_id`. **FKs:** None. **Unique:** `name`. **Indexes:** PK, UK `name`.
- **Relationships:** `1:N` `role_permissions` *(M:N w/ `roles`)*.

#### 1.4 `user_roles` — `[PENDING APPROVAL]` *(conditional multi-role junction, `D-05`)*
- **Columns & Types:** `user_role_id` INT NN, `user_id` INT NN, `role_id` INT NN, `created_at` DateTime NN (`now()`), `assigned_by` INT NULL *(unwired scalar)*.
- **PK:** `user_role_id`. **FKs:** `user_id → users.user_id` *(Restrict/Cascade placeholder)*, `role_id → roles.role_id` *(Restrict/Cascade placeholder)*, `assigned_by → users.user_id` *(PENDING)*.
- **Unique:** `(user_id, role_id)`. **Indexes:** PK, UK `(user_id, role_id)`, `idx_user_roles_role_id (role_id)`.
- **Relationships:** Junction resolving `users M:N roles`.

#### 1.5 `role_permissions` — `[PROPOSED]` / `[PENDING APPROVAL]` (`D-05`)
- **Columns & Types:** `role_permission_id` INT NN, `role_id` INT NN, `permission_id` INT NN, `created_at` DateTime NN (`now()`).
- **PK:** `role_permission_id`. **FKs:** `role_id → roles.role_id`, `permission_id → permissions.permission_id` *(Restrict/Cascade placeholders)*.
- **Unique:** `(role_id, permission_id)`. **Indexes:** PK, UK `(role_id, permission_id)`, `idx_role_permissions_permission_id (permission_id)`.
- **Relationships:** Junction resolving `roles M:N permissions`.

---

### Area 2 – Member Management (Member 2)

#### 2.1 `members` — `[CONFIRMED-BACKED]` *(naming `members` vs `students` `[PENDING APPROVAL]` `D-02`)*
- **Columns & Types:** `member_id` INT NN, `user_id` INT NN, `student_usn` VARCHAR(50) NULL, `department` VARCHAR(100) NULL, `phone` VARCHAR(30) NULL, `joining_date` DATE NULL, `member_status` VARCHAR(50) NN *(no default)*, `team_id` INT NN *(unwired)*, `section_id` INT NN *(unwired)*, `created_at` DateTime NN (`now()`), `updated_at` DateTime NN (`@updatedAt`).
- **PK:** `member_id`. **FKs:** `user_id → users.user_id` *(Restrict/Cascade placeholder)*; `team_id → teams.team_id` *(unwired, `D-08`)*; `section_id → sections.section_id` *(unwired, `D-07`)*.
- **Unique:** `user_id`, `student_usn` *(nullable)*.
- **Indexes:** PK, UK `user_id`, UK `student_usn`, `(team_id)`, `(section_id)`, `(member_status)`.
- **Relationships:** `0..1:1` `users`; `N:1` `teams`; `N:1` `sections`; hub parent to M3/M4 member refs.

#### 2.2 `member_skills` — `[PROPOSED]` / `[PENDING APPROVAL]` (`D-06`)
- **Columns & Types:** `member_skill_id` INT NN, `member_id` INT NN, **Simple (Prisma):** `skill_name` VARCHAR(100) NN | **Normalized (ERD):** `skill_id` INT NN *(mutually exclusive — resolve `D-06`)*, `skill_level` VARCHAR(50) NULL.
- **PK:** `member_skill_id`. **FKs:** `member_id → members.member_id` *(Restrict/Cascade placeholder)*; *(cond.)* `skill_id → skills.skill_id`.
- **Unique:** `(member_id, skill_name)` *(simple)* OR `(member_id, skill_id)` *(normalized)*.
- **Indexes:** PK, composite UK (covers `member_id`), *(if normalized: `skill_id`)*.
- **Relationships:** `N:1` `members` *(and `N:1` `skills` if normalized)*.

#### 2.3 `skills` — `[PENDING APPROVAL]` *(only in [member-erd.md](file:///C:/Algebra/Algebraaaa/database/database-diagrams/member-erd.md) & [members.md](file:///C:/Algebra/Algebraaaa/database/modules/members.md), absent from Prisma proposal, `D-06`)*
- **Columns & Types:** `skill_id` INT NN, `name` VARCHAR(100) NN, `category` TEXT/VARCHAR NULL *(doc only)*.
- **PK:** `skill_id`. **FKs:** None. **Unique:** `name`. **Indexes:** PK, UK `name`.
- **Relationships:** `1:N` `member_skills` *(M:N w/ `members`)*.

---

### Area 3 – Projects and Project Teams (Member 3)

#### 3.1 `projects` — `[CONFIRMED-BACKED]` *(BR-05, BR-08, BR-15; attributes `[PROPOSED]`)*
- **Columns & Types:** `project_id` INT NN, `project_name` VARCHAR(255) NN, `description` TEXT NULL, `manager_user_id` INT NULL *(unwired)*, `created_by_user_id` INT NULL *(unwired)*, `start_date` DATE NULL, `end_date` DATE NULL, `project_status` VARCHAR(50) NN *(no default)*, `created_at` DateTime NN (`now()`), `updated_at` DateTime NN (`@updatedAt`).
- **PK:** `project_id`. **FKs:** `manager_user_id → users.user_id` *(unwired)*; `created_by_user_id → users.user_id` *(unwired)*.
- **Unique:** None *(project_name uniqueness undecided)*.
- **CHECK (proposed, not created):** `end_date >= start_date`.
- **Indexes:** PK, `(manager_user_id)`, `(created_by_user_id)`, `(project_status)`, `(start_date)`, `(end_date)`.
- **Relationships:** `N:1` `users` *(×2: manager, creator)*; `1:N` `project_teams`, `project_managers` *(opt.)*, `project_history` *(opt.)*, `tasks`, `documents` *(opt.)*, `announcements` *(opt.)*, `achievements` *(opt.)*.

#### 3.2 `project_teams` — `[PROPOSED]` / `[PENDING APPROVAL]` (`D-09`)
- **Columns & Types:** `project_team_id` INT NN, `project_id` INT NN, `team_id` INT NN, `assigned_at` DateTime NULL, `removed_at` DateTime NULL, `created_at` DateTime NN (`now()`).
- **PK:** `project_team_id`. **FKs:** `project_id → projects.project_id`, `team_id → teams.team_id` *(Restrict/Cascade placeholders)*.
- **Unique:** `(project_id, team_id)`.
- **Indexes:** PK, UK `(project_id, team_id)`, `(project_id)` *(redundant w/ UK)*, `(team_id)`.
- **Relationships:** Junction resolving `projects M:N teams`. *(Does **NOT** enforce `BR-08` per-student single active project!)*

#### 3.3 `project_managers` — `[PENDING APPROVAL]` *(optional multi-PM/history table, `D-09`/`D-21`)*
- **Columns & Types:** `project_manager_id` INT NN, `project_id` INT NN, `manager_user_id` INT NN *(unwired)*, `assigned_at` DateTime NULL, `revoked_at` DateTime NULL.
- **PK:** `project_manager_id`. **FKs:** `project_id → projects.project_id`, `manager_user_id → users.user_id` *(unwired)*.
- **Unique:** **Missing in Prisma proposal** *(doc notes candidate `UNIQUE(project_id, manager_user_id, assigned_at)`)*.
- **Indexes:** PK, `(project_id)`, `(manager_user_id)`.
- **Relationships:** Junction resolving `projects M:N users` *(managers)*.

#### 3.4 `project_history` — `[PENDING APPROVAL]` *(optional; overlaps M4 `audit_logs`, `D-15`/`D-21`)*
- **Columns & Types:** `project_history_id` INT NN, `project_id` INT NN, `event_type` VARCHAR(50) NN, `changed_by_user_id` INT NULL *(unwired)*, `old_value` TEXT NULL, `new_value` TEXT NULL, `changed_at` DateTime NN (`now()`).
- **PK:** `project_history_id`. **FKs:** `project_id → projects.project_id`, `changed_by_user_id → users.user_id` *(unwired)*.
- **Unique:** None. **Indexes:** PK, `(project_id)`.
- **Relationships:** `N:1` `projects`; `N:1` `users` *(changed_by)*.

---

### Area 4 – Team Membership (Member 3)

#### 4.1 `teams` — `[CONFIRMED-BACKED]` *(BR-02, BR-03, BR-16; attributes `[PROPOSED]`)*
- **Columns & Types:** `team_id` INT NN, `team_name` VARCHAR(255) NN, `description` TEXT NULL, `team_leader_id` INT NULL *(unwired; `users` vs `members` pending `D-08`)*, `created_at` DateTime NN (`now()`), `updated_at` DateTime NN (`@updatedAt`).
- **PK:** `team_id`. **FKs:** `team_leader_id → users.user_id` *(PENDING `D-08`)*.
- **Unique:** None *(team_name uniqueness undecided)*.
- **Indexes:** PK, `(team_leader_id)`; doc also mentions `team_name`.
- **Relationships:** `N:1` `users` *(leader, pend.)*; `1:N` `sections`, `members`, `team_members` *(opt.)*, `project_teams` *(M:N w/ `projects`)*.

#### 4.2 `sections` — `[CONFIRMED-BACKED]` *(BR-03/BR-04; table vs enum `[PENDING APPROVAL]` `D-07`)*
- **Columns & Types:** `section_id` INT NN, `team_id` INT NN, `name` VARCHAR(50) NN *(Frontend / Backend / Database)*, `created_at` DateTime NN (`now()`).
- **PK:** `section_id`. **FKs:** `team_id → teams.team_id` *(Restrict/Cascade placeholder)*.
- **Unique:** `(team_id, name)`. *(Recommended addition if table kept: `UNIQUE(team_id, section_id)` to support composite FK from `members` for BR-04.)*
- **Indexes:** PK, UK `(team_id, name)`, `(team_id)` *(redundant w/ UK)*.
- **Relationships:** `N:1` `teams`; `1:N` `members`; `1:N` `team_members` *(opt.)*.

#### 4.3 `team_members` — `[PENDING APPROVAL]` *(history vs direct `members.team_id`/`section_id`, `D-08`)*
- **Columns & Types:** `team_member_id` INT NN, `member_id` INT NN *(unwired)*, `team_id` INT NN, `section_id` INT NULL *(unwired)*, `membership_status` VARCHAR(50) NN *(no default)*, `is_leader` BOOLEAN NULL, `team_role` VARCHAR(50) NULL, `joined_at` DateTime NULL, `left_at` DateTime NULL, `created_at` DateTime NN (`now()`), `updated_at` DateTime NN (`@updatedAt`).
- **PK:** `team_member_id`. **FKs:** `member_id → members.member_id` *(unwired)*, `team_id → teams.team_id`, `section_id → sections.section_id` *(unwired)*.
- **Unique / Partial Unique:** None in Prisma; proposed partial unique index on `member_id` WHERE active & `left_at IS NULL`.
- **CHECK (proposed, not created):** `left_at >= joined_at`.
- **Indexes:** PK, `(member_id)`, `(team_id)`, `(section_id)`, `(membership_status)` *(doc also mentions `left_at`)*.
- **Relationships:** `N:1` `members`, `teams`, `sections` *(opt.)*.

---

### Area 5 – Tasks and Task Assignments (Member 3)

#### 5.1 `tasks` — `[CONFIRMED-BACKED]` *(BR-06, BR-07, BR-09, BR-13; attributes `[PROPOSED]`)*
- **Columns & Types:** `task_id` INT NN, `project_id` INT NN, `title` VARCHAR(255) NN, `description` TEXT NULL, `assigned_to_member_id` INT NN *(unwired)*, `created_by_user_id` INT NULL *(unwired)*, `assigned_by_user_id` INT NULL *(unwired)*, `assigned_at` DateTime NULL, `deadline` DateTime NULL *(`DATE` vs `TIMESTAMPTZ` pend. `D-11`)*, `priority` VARCHAR(50) NULL, `task_status` VARCHAR(50) NN *(no default)*, `reviewed_by_user_id` INT NULL *(unwired, `D-13`)*, `reviewed_at` DateTime NULL, `review_remarks` TEXT NULL, `created_at` DateTime NN (`now()`), `updated_at` DateTime NN (`@updatedAt`).
- **PK:** `task_id`. **FKs:** `project_id → projects.project_id`, `assigned_to_member_id → members.member_id` *(unwired)*, `created_by_user_id` / `assigned_by_user_id` / `reviewed_by_user_id → users.user_id` *(unwired)*.
- **Unique:** None. **CHECK (proposed):** `assigned_at <= deadline` (if approved).
- **Indexes:** PK, `(project_id)`, `(assigned_to_member_id)`, `(project_id, assigned_to_member_id)`, `(task_status)`, `(deadline)`, `(priority)`, `(created_by_user_id)`, `(assigned_by_user_id)`, `(reviewed_by_user_id)`.
- **Relationships:** `N:1` `projects`; `N:1` `members` *(NOT M:N per BR-07)*; `N:1` `users` *(×3)*; `1:0..1` `task_assignments` *(cond.)*; `1:N` `task_comments`, `progress_updates`, `submissions`.

#### 5.2 `task_assignments` — `[PENDING APPROVAL]` *(conditional, `D-11`; aliased `assignments` in [progress-erd.md](file:///C:/Algebra/Algebraaaa/database/database-diagrams/progress-erd.md))*
- **Columns & Types:** `task_assignment_id` INT NN, `task_id` INT NN, `member_id` INT NN *(unwired)*, `assigned_by_user_id` INT NULL *(unwired)*, `assigned_at` DateTime NULL, `unassigned_at` DateTime NULL, `created_at` DateTime NN (`now()`).
- **PK:** `task_assignment_id`. **FKs:** `task_id → tasks.task_id` *(Cascade placeholder)*, `member_id → members.member_id` *(unwired)*, `assigned_by_user_id → users.user_id` *(unwired)*.
- **Unique:** `task_id` *(only if current-assignment model; drop UK & use partial unique if history mode)*.
- **Indexes:** PK, UK `task_id`, `(task_id)` *(redundant w/ UK)*, `(member_id)`.
- **Relationships:** `1:0..1` *(or `1:N` history)* `tasks`; `N:1` `members`, `users`; `1:N` `progress_updates` *(cond.)*.

#### 5.3 `task_comments` — `[PROPOSED]` / `[PENDING APPROVAL]` (`D-11`)
- **Columns & Types:** `task_comment_id` INT NN, `task_id` INT NN, `comment_by_user_id` INT NULL *(unwired; `users` vs `members` pend.)*, `comment_text` TEXT NN, `created_at` DateTime NN (`now()`), `updated_at` DateTime NN (`@updatedAt`), `edited_at` DateTime NULL.
- **PK:** `task_comment_id`. **FKs:** `task_id → tasks.task_id` *(Restrict placeholder)*, `comment_by_user_id → users.user_id` *(unwired)*.
- **Unique:** None. **Indexes:** PK, `(task_id)`, `(created_at)`.
- **Relationships:** `N:1` `tasks`; `N:1` `users`.

---

### Area 6 – Progress Updates and Submissions (Member 3)

#### 6.1 `progress_updates` — `[PENDING APPROVAL]` (`D-12`) *(candidate for `BR-10`–`BR-12` daily updates; ownership vs. `submissions` NOT decided)*
- **Columns & Types:** `progress_id` INT NN, `member_id` INT NN *(unwired)*, `task_id` INT NN, `assignment_id` INT NULL *(unwired)*, `work_date` DATE NN, `completion_percentage` INT NULL *(proposed CHECK `0..100`)*, `work_description` TEXT NULL, `created_at` DateTime NN (`now()`), `created_by` INT NULL *(unwired)*.
- **PK:** `progress_id`. **FKs:** `member_id → members.member_id` *(unwired)*, `task_id → tasks.task_id`, `assignment_id → task_assignments.task_assignment_id` *(unwired, cond.)*, `created_by → users.user_id` *(unwired)*.
- **Unique:** `(member_id, task_id, work_date)` *(alt: `(assignment_id, work_date)` if D-12 switches)*.
- **Indexes:** PK, UK `(member_id, task_id, work_date)`, `(member_id)` *(overlap)*, `(task_id)`, `(member_id, task_id)` *(overlap)*, `(member_id, work_date)`, `(task_id, work_date)`, `(created_at)`.
- **Relationships:** `N:1` `members`, `tasks`, `task_assignments` *(cond.)*, `users`.

#### 6.2 `submissions` — `[PENDING APPROVAL]` (`D-12`) *(candidate for `BR-10`–`BR-12` daily updates OR separate completed-task deliverables; ownership vs. `progress_updates` NOT decided)*
- **Columns & Types:** `submission_id` INT NN, `task_id` INT NN, `member_id` INT NULL *(unwired)*, `work_date` DATE NULL, `submitted_at` DateTime NULL, `created_at` DateTime NN (`now()`), `work_description` TEXT NULL, `completion_percentage` INT NULL, `status` VARCHAR(50) NULL.
- **PK:** `submission_id`. **FKs:** `task_id → tasks.task_id`, `member_id → members.member_id` *(unwired)*.
- **Unique:** None *(unless chosen as canonical BR-11 table in `D-12`)*.
- **Indexes:** PK, `(task_id)`, `(member_id)`, `(work_date)`, `(submitted_at)`, `(status)`.
- **Relationships:** `N:1` `tasks`, `members`; `1:N` `submission_files`, `submission_reviews`, `ai_reviews` *(cond.)*.

#### 6.3 `submission_files` — `[PROPOSED]` *(separate from M4 `documents`, `D-14`)*
- **Columns & Types:** `submission_file_id` INT NN, `submission_id` INT NN, `file_name` VARCHAR(255) NN, `file_url` VARCHAR(2048) NN, `file_type` VARCHAR(100) NULL, `file_size_bytes` BIGINT NULL *(proposed CHECK `>= 0`)*, `uploaded_by` INT NULL *(unwired; `users` vs `members` pend.)*, `uploaded_at` DateTime NN (`now()`).
- **PK:** `submission_file_id`. **FKs:** `submission_id → submissions.submission_id` *(Cascade placeholder — review `D-18`)*, `uploaded_by → users.user_id` *(unwired)*.
- **Unique:** None. **Indexes:** PK, `(submission_id)`, `(file_type)`, `(uploaded_by)`.
- **Relationships:** `N:1` `submissions`, `users`.

#### 6.4 `submission_reviews` — `[PROPOSED]` / `[PENDING APPROVAL]` *(reconcile w/ `tasks.reviewed_*`, `D-13`)*
- **Columns & Types:** `submission_review_id` INT NN, `submission_id` INT NN, `reviewed_by` INT NULL *(unwired)*, `review_status` VARCHAR(50) NULL, `reviewed_at` DateTime NULL, `review_remarks` TEXT NULL, `approved_at` DateTime NULL, `rejected_at` DateTime NULL, `created_at` DateTime NN (`now()`).
- **PK:** `submission_review_id`. **FKs:** `submission_id → submissions.submission_id` *(Cascade placeholder — review `D-18`)*, `reviewed_by → users.user_id` *(unwired)*.
- **Unique:** None. **Indexes:** PK, `(submission_id)`, `(reviewed_by)`, `(reviewed_at)`, `(review_status)`.
- **Relationships:** `N:1` `submissions`, `users`.

#### 6.5 `ai_reviews` — `[PENDING APPROVAL]` *(conditional — include only if AI review approved, `D-13`/`D-21`)*
- **Columns & Types:** `ai_review_id` INT NN, `submission_id` INT NN, `ai_model_name` VARCHAR(255) NULL, `ai_result` TEXT NULL, `ai_score` FLOAT NULL, `ai_feedback` TEXT NULL, `created_at` DateTime NN (`now()`).
- **PK:** `ai_review_id`. **FKs:** `submission_id → submissions.submission_id` *(Cascade placeholder)*.
- **Unique:** None. **Indexes:** PK, `(submission_id)`.
- **Relationships:** `N:1` `submissions` *(never overwrites human `submission_reviews`)*.

---

### Area 7 – Attendance and Leave (Member 4 — `[PROPOSED]` centrally / `[VERIFIED – TEST DB ONLY]`)

#### 7.1 `attendance_sessions`
- **Columns & Types:** `session_id` INT identity NN, `session_title` VARCHAR(255) NN, `session_date` DATE NN, `start_time` TIME NULL, `end_time` TIME NULL, `session_type` VARCHAR(50) NULL, `location` VARCHAR(255) NULL, `description` TEXT NULL, `created_by` INT NN, `created_at` TIMESTAMPTZ NN (`now()`).
- **PK:** `session_id`. **FKs:** `created_by → users.user_id` (`RESTRICT` / `CASCADE`).
- **Unique:** None. **CHECK:** `chk_attendance_session_times (end_time IS NULL OR start_time IS NULL OR end_time >= start_time)`.
- **Indexes (3 explicit + PK):** `idx_attendance_sessions_date`, `idx_attendance_sessions_created_by`, `idx_attendance_sessions_type`.
- **Relationships:** `N:1` `users`; `1:N` `attendance`.

#### 7.2 `attendance`
- **Columns & Types:** `attendance_id` INT identity NN, `member_id` INT NN, `session_id` INT NN, `attendance_status` VARCHAR(50) NN, `marked_at` TIMESTAMPTZ NN (`now()`), `marked_by` INT NN, `check_in_at` TIMESTAMPTZ NULL, `check_out_at` TIMESTAMPTZ NULL, `notes` TEXT NULL, `created_at` TIMESTAMPTZ NN (`now()`).
- **PK:** `attendance_id`. **FKs:** `member_id → members.member_id` (`RESTRICT`), `session_id → attendance_sessions.session_id` (`RESTRICT`), `marked_by → users.user_id` (`RESTRICT`). *(All `ON UPDATE CASCADE`.)*
- **Unique:** `uq_attendance_member_session (member_id, session_id)`.
- **CHECK:** `chk_attendance_status IN ('Present','Absent','Late','On Leave')` *(casing flagged `D-17`)*; `chk_attendance_checkout (check_out_at >= check_in_at)`.
- **Indexes (4 explicit + PK + UK):** `idx_attendance_session_id`, `idx_attendance_status`, `idx_attendance_marked_by`, `idx_attendance_marked_at` *(UK covers `member_id`)*.
- **Relationships:** Junction resolving `members M:N attendance_sessions`; `N:1` `users` (`marked_by`).

#### 7.3 `leave_requests`
- **Columns & Types:** `leave_id` INT identity NN, `member_id` INT NN, `leave_type` VARCHAR(50) NULL, `leave_reason` TEXT NN, `start_date` DATE NN, `end_date` DATE NN, `approval_status` VARCHAR(50) NN (`'pending'`), `approved_by` INT NULL, `reviewed_at` TIMESTAMPTZ NULL, `review_remarks` TEXT NULL, `created_at` TIMESTAMPTZ NN (`now()`), `updated_at` TIMESTAMPTZ NULL.
- **PK:** `leave_id`. **FKs:** `member_id → members.member_id` (`RESTRICT`), `approved_by → users.user_id` (`SET NULL`).
- **Unique:** None. **CHECK:** `chk_leave_dates (end_date >= start_date)`; `chk_leave_approval_status IN ('pending','approved','rejected')`.
- **Indexes (4 explicit + PK):** `idx_leave_member_id`, `idx_leave_dates (start_date, end_date)`, `idx_leave_status`, `idx_leave_approved_by`.
- **Relationships:** `N:1` `members`; `N:1` `users` (`approved_by`).

---

### Area 8 – Meetings and Meeting Attendance (Member 4 — `[PROPOSED]` centrally / `[VERIFIED – TEST DB ONLY]`)

#### 8.1 `meetings`
- **Columns & Types:** `meeting_id` INT identity NN, `meeting_title` VARCHAR(255) NN, `description` TEXT NULL, `meeting_date` DATE NN, `start_time` TIME NN, `end_time` TIME NULL, `location` VARCHAR(255) NULL, `meeting_link` VARCHAR(2048) NULL, `created_by` INT NN, `meeting_status` VARCHAR(50) NN (`'scheduled'`), `created_at` TIMESTAMPTZ NN (`now()`).
- **PK:** `meeting_id`. **FKs:** `created_by → users.user_id` (`RESTRICT`).
- **Unique:** None. **CHECK:** `chk_meeting_times (end_time IS NULL OR end_time >= start_time)`.
- **Indexes (3 explicit + PK):** `idx_meetings_date`, `idx_meetings_created_by`, `idx_meetings_status`.
- **Relationships:** `N:1` `users`; `1:N` `meeting_attendance`, `action_items`, `documents`; `1:0..1` `meeting_minutes`.

#### 8.2 `meeting_attendance`
- **Columns & Types:** `meeting_attendance_id` INT identity NN, `meeting_id` INT NN, `member_id` INT NN, `attendance_status` VARCHAR(50) NULL, `marked_at` TIMESTAMPTZ NULL, `marked_by` INT NULL, `notes` TEXT NULL.
- **PK:** `meeting_attendance_id`. **FKs:** `meeting_id → meetings.meeting_id` (`CASCADE`), `member_id → members.member_id` (`RESTRICT`), `marked_by → users.user_id` (`SET NULL`).
- **Unique:** `uq_meeting_attendance_member (meeting_id, member_id)`.
- **CHECK:** **None** on `meeting_attendance.attendance_status` in the verified 11-CHECK baseline (unlike `attendance.attendance_status`; pending `D-17`).
- **Indexes (2 explicit + PK + UK):** `idx_meeting_attendance_member`, `idx_meeting_attendance_status` *(UK covers `meeting_id`)*.
- **Relationships:** Junction resolving `meetings M:N members`; `N:1` `users` (`marked_by`).

#### 8.3 `meeting_minutes`
- **Columns & Types:** `minutes_id` INT identity NN, `meeting_id` INT NN, `content` TEXT NN, `created_by` INT NULL, `created_at` TIMESTAMPTZ NN (`now()`), `updated_at` TIMESTAMPTZ NULL.
- **PK:** `minutes_id`. **FKs:** `meeting_id → meetings.meeting_id` (`CASCADE`), `created_by → users.user_id` (`SET NULL`).
- **Unique:** `meeting_id` *(inline `UNIQUE`, enforces `1:0..1`)*.
- **Indexes (1 explicit + PK + UK):** `idx_meeting_minutes_created_by`.
- **Relationships:** `0..1:1` `meetings`; `N:1` `users`.

#### 8.4 `action_items`
- **Columns & Types:** `action_item_id` INT identity NN, `meeting_id` INT NN, `title` VARCHAR(255) NULL, `description` TEXT NN, `assigned_to_member_id` INT NULL, `due_date` DATE NULL, `status` VARCHAR(50) NN (`'open'`), `created_by` INT NULL, `created_at` TIMESTAMPTZ NN (`now()`), `updated_at` TIMESTAMPTZ NULL.
- **PK:** `action_item_id`. **FKs:** `meeting_id → meetings.meeting_id` (`CASCADE`), `assigned_to_member_id → members.member_id` (`SET NULL`), `created_by → users.user_id` (`SET NULL`).
- **Unique:** None.
- **Indexes (4 explicit + PK):** `idx_action_items_meeting`, `idx_action_items_assigned`, `idx_action_items_status`, `idx_action_items_due_date`.
- **Relationships:** `N:1` `meetings`, `members` *(opt.)*, `users` *(opt.)*.

---

### Area 9 – Documents and Communications (Member 4 — `[PROPOSED]` centrally / `[VERIFIED – TEST DB ONLY]`)

#### 9.1 `documents` — *(supports confirmed `BR-18`; kept separate from M3 `submission_files`, `D-14`)*
- **Columns & Types:** `document_id` INT identity NN, `title` VARCHAR(255) NN, `description` TEXT NULL, `file_name` VARCHAR(255) NN, `file_location` VARCHAR(2048) NN, `file_type` VARCHAR(100) NULL, `uploaded_by` INT NN, `project_id` INT NULL, `meeting_id` INT NULL, `member_id` INT NULL, `document_status` VARCHAR(50) NULL, `upload_date` TIMESTAMPTZ NN (`now()`).
- **PK:** `document_id`. **FKs:** `uploaded_by → users.user_id` (`RESTRICT`), `project_id → projects.project_id` (`SET NULL`), `meeting_id → meetings.meeting_id` (`SET NULL`), `member_id → members.member_id` (`SET NULL`).
- **Unique:** None.
- **Indexes (6 explicit + PK):** `idx_documents_uploaded_by`, `idx_documents_project_id`, `idx_documents_meeting_id`, `idx_documents_member_id`, `idx_documents_upload_date`, `idx_documents_file_type`.
- **Relationships:** `N:1` `users`; optional `N:1` `projects`, `meetings`, `members`.

#### 9.2 `communication` — *(singular table name flagged `D-19`)*
- **Columns & Types:** `communication_id` INT identity NN, `sender_id` INT NN, `receiver_id` INT NN, `subject` VARCHAR(255) NULL, `content` TEXT NN, `sent_at` TIMESTAMPTZ NN (`now()`), `is_read` BOOLEAN NN (`FALSE`), `read_at` TIMESTAMPTZ NULL.
- **PK:** `communication_id`. **FKs:** `sender_id → users.user_id` (`RESTRICT`), `receiver_id → users.user_id` (`RESTRICT`).
- **Unique:** None. **CHECK:** `chk_communication_distinct_users (sender_id <> receiver_id)`.
- **Indexes (3 explicit + PK):** `idx_communication_sender`, `idx_communication_sent_at`, `idx_communication_is_read (receiver_id, is_read)`.
- **Relationships:** `N:1` `users` *(×2: sender, receiver)*.

---

### Area 10 – Announcements and Notifications (Member 4 — `[PROPOSED]` centrally / `[VERIFIED – TEST DB ONLY]`)

#### 10.1 `announcements`
- **Columns & Types:** `announcement_id` INT identity NN, `title` VARCHAR(255) NN, `content` TEXT NN, `created_by` INT NN, `target_audience` VARCHAR(100) NULL (`'all'`), `project_id` INT NULL, `is_pinned` BOOLEAN NN (`FALSE`), `announcement_status` VARCHAR(50) NN (`'published'`), `published_at` TIMESTAMPTZ NN (`now()`), `expires_at` TIMESTAMPTZ NULL, `created_at` TIMESTAMPTZ NN (`now()`).
- **PK:** `announcement_id`. **FKs:** `created_by → users.user_id` (`RESTRICT`), `project_id → projects.project_id` (`SET NULL`).
- **Unique:** None. **CHECK:** `chk_announcements_status IN ('draft','published','archived')`.
- **Indexes (4 explicit + PK):** `idx_announcements_created_by`, `idx_announcements_project_id`, `idx_announcements_status`, `idx_announcements_published_at`.
- **Relationships:** `N:1` `users`; optional `N:1` `projects`.

#### 10.2 `notifications`
- **Columns & Types:** `notification_id` INT identity NN, `recipient_user_id` INT NN, `title` VARCHAR(255) NN, `message` TEXT NN, `notification_type` VARCHAR(50) NN, `reference_type` VARCHAR(50) NULL *(polymorphic)*, `reference_id` INT NULL *(polymorphic)*, `is_read` BOOLEAN NN (`FALSE`), `created_at` TIMESTAMPTZ NN (`now()`), `read_at` TIMESTAMPTZ NULL.
- **PK:** `notification_id`. **FKs:** `recipient_user_id → users.user_id` (`CASCADE`). *(No FK on `reference_id`.)*
- **Unique:** None.
- **Indexes (3 explicit + PK):** `idx_notifications_is_read (recipient_user_id, is_read)`, `idx_notifications_created`, `idx_notifications_type`.
- **Relationships:** `N:1` `users`.

---

### Area 11 – Feedback and Achievements (Member 4 — `[PROPOSED]` centrally / `[VERIFIED – TEST DB ONLY]`)

#### 11.1 `feedback`
- **Columns & Types:** `feedback_id` INT identity NN, `submitted_by_user_id` INT NN, `target_type` VARCHAR(50) NULL *(polymorphic)*, `target_id` INT NULL *(polymorphic)*, `category` VARCHAR(100) NULL, `rating` INT NULL, `comments` TEXT NN, `status` VARCHAR(50) NN (`'submitted'`), `created_at` TIMESTAMPTZ NN (`now()`).
- **PK:** `feedback_id`. **FKs:** `submitted_by_user_id → users.user_id` (`RESTRICT`). *(No FK on `target_id`.)*
- **Unique:** None. **CHECK:** `chk_feedback_rating (rating IS NULL OR (rating >= 1 AND rating <= 5))`.
- **Indexes (4 explicit + PK):** `idx_feedback_submitted_by`, `idx_feedback_target (target_type, target_id)`, `idx_feedback_status`, `idx_feedback_created_at`.
- **Relationships:** `N:1` `users`.

#### 11.2 `achievements`
- **Columns & Types:** `achievement_id` INT identity NN, `member_id` INT NN, `title` VARCHAR(255) NN, `description` TEXT NULL, `achievement_type` VARCHAR(50) NULL, `awarded_by` INT NULL, `project_id` INT NULL, `awarded_at` TIMESTAMPTZ NN (`now()`).
- **PK:** `achievement_id`. **FKs:** `member_id → members.member_id` (`RESTRICT`), `awarded_by → users.user_id` (`SET NULL`), `project_id → projects.project_id` (`SET NULL`).
- **Unique:** None.
- **Indexes (4 explicit + PK):** `idx_achievements_member_id`, `idx_achievements_awarded_by`, `idx_achievements_project_id`, `idx_achievements_awarded_at`.
- **Relationships:** `N:1` `members`; optional `N:1` `users` (`awarded_by`), `projects`.

---

### Area 12 – Audit and Supporting Modules (Member 4 — `[PROPOSED]` centrally / `[VERIFIED – TEST DB ONLY]`)

#### 12.1 `audit_logs` — *(reconcile overlap w/ M3 `project_history`, `D-15`)*
- **Columns & Types:** `audit_log_id` INT identity NN, `actor_user_id` INT NULL, `action` VARCHAR(100) NN, `entity_type` VARCHAR(100) NN *(polymorphic)*, `entity_id` INT NULL *(polymorphic)*, `old_values` JSONB NULL, `new_values` JSONB NULL, `details` TEXT NULL, `created_at` TIMESTAMPTZ NN (`now()`).
- **PK:** `audit_log_id`. **FKs:** `actor_user_id → users.user_id` (`SET NULL`).
- **Unique:** None.
- **Indexes (4 explicit + PK):** `idx_audit_logs_actor`, `idx_audit_logs_entity (entity_type, entity_id)`, `idx_audit_logs_action`, `idx_audit_logs_created_at`.
- **Relationships:** optional `N:1` `users`.

#### 12.2 `analytics_records`
- **Columns & Types:** `analytics_record_id` INT identity NN, `metric_name` VARCHAR(100) NN, `metric_scope` VARCHAR(50) NN *(polymorphic)*, `scope_id` INT NULL *(polymorphic)*, `period_start` DATE NN, `period_end` DATE NN, `metric_value` NUMERIC(14,4) NN, `metadata` JSONB NULL, `generated_by` INT NULL, `generated_at` TIMESTAMPTZ NN (`now()`).
- **PK:** `analytics_record_id`. **FKs:** `generated_by → users.user_id` (`SET NULL`).
- **Unique:** None. **CHECK:** `chk_analytics_period (period_end >= period_start)`.
- **Indexes (3 explicit + PK):** `idx_analytics_metric (metric_name, metric_scope)`, `idx_analytics_period (period_start, period_end)`, `idx_analytics_generated_at`.
- **Relationships:** optional `N:1` `users`.

#### 12.3 `activities`
- **Columns & Types:** `activity_id` INT identity NN, `activity_name` VARCHAR(255) NN, `description` TEXT NULL, `activity_date` DATE NN, `start_time` TIME NULL, `end_time` TIME NULL, `location` VARCHAR(255) NULL, `created_by` INT NN, `activity_status` VARCHAR(50) NN (`'scheduled'`), `created_at` TIMESTAMPTZ NN (`now()`).
- **PK:** `activity_id`. **FKs:** `created_by → users.user_id` (`RESTRICT`).
- **Unique:** None. **CHECK:** `chk_activity_times (end_time IS NULL OR start_time IS NULL OR end_time >= start_time)`.
- **Indexes (3 explicit + PK):** `idx_activities_date`, `idx_activities_created_by`, `idx_activities_status`.
- **Relationships:** `N:1` `users`; `1:N` `activity_participants`.

#### 12.4 `activity_participants`
- **Columns & Types:** `activity_participant_id` INT identity NN, `activity_id` INT NN, `member_id` INT NN, `participation_details` TEXT NULL.
- **PK:** `activity_participant_id`. **FKs:** `activity_id → activities.activity_id` (`CASCADE`), `member_id → members.member_id` (`RESTRICT`).
- **Unique:** `uq_activity_participant (activity_id, member_id)`.
- **Indexes (1 explicit + PK + UK):** `idx_activity_participants_member` *(UK covers `activity_id`)*.
- **Relationships:** Junction resolving `activities M:N members`.

---

## 4. Complete Relationship Inventory (All 77 Documented FK Edges)

| # | Area | Source Table.Column | Target Table.Column | Cardinality | Status / Decision | Current `ON DELETE` |
|---|---|---|---|---|---|---|
| 1 | 1 | `user_roles.user_id` | `users.user_id` | N:1 (M:N w/ `roles`) | `PENDING APPROVAL` (`D-05`) | Restrict *(placeholder)* |
| 2 | 1 | `user_roles.role_id` | `roles.role_id` | N:1 (M:N w/ `users`) | `PENDING APPROVAL` (`D-05`) | Restrict *(placeholder)* |
| 3 | 1 | `user_roles.assigned_by` | `users.user_id` | N:1 (opt.) | `PENDING APPROVAL` (`D-05`) | Unwired scalar |
| 4 | 1 | `role_permissions.role_id` | `roles.role_id` | N:1 (M:N w/ `permissions`) | `PENDING APPROVAL` (`D-05`) | Restrict *(placeholder)* |
| 5 | 1 | `role_permissions.permission_id` | `permissions.permission_id` | N:1 (M:N w/ `roles`) | `PENDING APPROVAL` (`D-05`) | Restrict *(placeholder)* |
| 6 | 2 | `members.user_id` | `users.user_id` | 0..1:1 (UK) | `PROPOSED` / `PENDING` (`D-04`) | Restrict *(placeholder)* |
| 7 | 2 | `members.team_id` | `teams.team_id` | N:1 | `CONFIRMED-BACKED` (BR-02) / `D-08` | Unwired scalar |
| 8 | 2 | `members.section_id` | `sections.section_id` | N:1 | `CONFIRMED-BACKED` (BR-04) / `D-07` | Unwired scalar |
| 9 | 2 | `member_skills.member_id` | `members.member_id` | N:1 | `PROPOSED` (`D-06`) | Restrict *(placeholder)* |
| 10 | 2 | `member_skills.skill_id` *(ERD only)* | `skills.skill_id` | N:1 (M:N w/ `members`) | `PENDING APPROVAL` (`D-06`) | ERD alt only |
| 11 | 3 | `projects.manager_user_id` | `users.user_id` | N:1 (opt.) | `PROPOSED` (`D-09`) | Unwired scalar |
| 12 | 3 | `projects.created_by_user_id` | `users.user_id` | N:1 (opt.) | `PROPOSED` (BR-05) | Unwired scalar |
| 13 | 3 | `project_teams.project_id` | `projects.project_id` | N:1 (M:N w/ `teams`) | `PENDING APPROVAL` (`D-09`) | Restrict *(placeholder)* |
| 14 | 3 | `project_teams.team_id` | `teams.team_id` | N:1 (M:N w/ `projects`) | `PENDING APPROVAL` (`D-09`) | Restrict *(placeholder)* |
| 15 | 3 | `project_managers.project_id` | `projects.project_id` | N:1 (opt.) | `PENDING APPROVAL` (`D-09`/`D-21`) | Restrict *(placeholder)* |
| 16 | 3 | `project_managers.manager_user_id` | `users.user_id` | N:1 (opt.) | `PENDING APPROVAL` (`D-09`/`D-21`) | Unwired scalar |
| 17 | 3 | `project_history.project_id` | `projects.project_id` | N:1 (opt.) | `PENDING APPROVAL` (`D-15`/`D-21`) | Restrict *(placeholder)* |
| 18 | 3 | `project_history.changed_by_user_id` | `users.user_id` | N:1 (opt.) | `PENDING APPROVAL` (`D-15`/`D-21`) | Unwired scalar |
| 19 | 4 | `teams.team_leader_id` | `users.user_id` *(vs `members`)* | N:1 (opt.) | `PENDING APPROVAL` (`D-08`) | Unwired scalar |
| 20 | 4 | `sections.team_id` | `teams.team_id` | N:1 | `CONFIRMED-BACKED` (BR-03) / `D-07` | Restrict *(placeholder)* |
| 21 | 4 | `team_members.member_id` | `members.member_id` | N:1 | `PENDING APPROVAL` (`D-08`) | Unwired scalar |
| 22 | 4 | `team_members.team_id` | `teams.team_id` | N:1 | `PENDING APPROVAL` (`D-08`) | Restrict *(placeholder)* |
| 23 | 4 | `team_members.section_id` | `sections.section_id` | N:1 (opt.) | `PENDING APPROVAL` (`D-07`/`D-08`) | Unwired scalar |
| 24 | 5 | `tasks.project_id` | `projects.project_id` | N:1 | `PROPOSED` (BR-09) | Restrict *(placeholder)* |
| 25 | 5 | `tasks.assigned_to_member_id` | `members.member_id` | N:1 *(NOT M:N)* | `CONFIRMED-BACKED` (BR-07) | Unwired scalar |
| 26 | 5 | `tasks.created_by_user_id` | `users.user_id` | N:1 (opt.) | `PROPOSED` (BR-06) | Unwired scalar |
| 27 | 5 | `tasks.assigned_by_user_id` | `users.user_id` | N:1 (opt.) | `PROPOSED` (BR-06) | Unwired scalar |
| 28 | 5 | `tasks.reviewed_by_user_id` | `users.user_id` | N:1 (opt.) | `PENDING APPROVAL` (`D-13`) | Unwired scalar |
| 29 | 5 | `task_assignments.task_id` | `tasks.task_id` | 0..1:1 (UK) *(or N:1)* | `PENDING APPROVAL` (`D-11`) | Cascade *(placeholder)* |
| 30 | 5 | `task_assignments.member_id` | `members.member_id` | N:1 | `PENDING APPROVAL` (`D-11`) | Unwired scalar |
| 31 | 5 | `task_assignments.assigned_by_user_id` | `users.user_id` | N:1 (opt.) | `PENDING APPROVAL` (`D-11`) | Unwired scalar |
| 32 | 5 | `task_comments.task_id` | `tasks.task_id` | N:1 | `PROPOSED` (`D-11`) | Restrict *(placeholder)* |
| 33 | 5 | `task_comments.comment_by_user_id` | `users.user_id` *(vs `members`)* | N:1 (opt.) | `PENDING APPROVAL` (`D-11`) | Unwired scalar |
| 34 | 6 | `progress_updates.member_id` | `members.member_id` | N:1 | `PENDING APPROVAL` (`D-12`) | Unwired scalar |
| 35 | 6 | `progress_updates.task_id` | `tasks.task_id` | N:1 | `PENDING APPROVAL` (`D-12`) | Restrict *(placeholder)* |
| 36 | 6 | `progress_updates.assignment_id` | `task_assignments.task_assignment_id` | N:1 (opt.) | `PENDING APPROVAL` (`D-11`/`D-12`) | Unwired scalar |
| 37 | 6 | `progress_updates.created_by` | `users.user_id` | N:1 (opt.) | `PROPOSED` (`D-12`) | Unwired scalar |
| 38 | 6 | `submissions.task_id` | `tasks.task_id` | N:1 | `PENDING APPROVAL` (`D-12`) | Restrict *(placeholder)* |
| 39 | 6 | `submissions.member_id` | `members.member_id` | N:1 (opt.) | `PENDING APPROVAL` (`D-12`) | Unwired scalar |
| 40 | 6 | `submission_files.submission_id` | `submissions.submission_id` | N:1 | `PROPOSED` (`D-14`) | Cascade *(review `D-18`)* |
| 41 | 6 | `submission_files.uploaded_by` | `users.user_id` *(vs `members`)* | N:1 (opt.) | `PENDING APPROVAL` (`D-14`) | Unwired scalar |
| 42 | 6 | `submission_reviews.submission_id` | `submissions.submission_id` | N:1 | `PENDING APPROVAL` (`D-13`) | Cascade *(review `D-18`)* |
| 43 | 6 | `submission_reviews.reviewed_by` | `users.user_id` | N:1 (opt.) | `PENDING APPROVAL` (`D-13`) | Unwired scalar |
| 44 | 6 | `ai_reviews.submission_id` | `submissions.submission_id` | N:1 | `PENDING APPROVAL` (`D-13`/`D-21`) | Cascade *(placeholder)* |
| 45 | 7 | `attendance_sessions.created_by` | `users.user_id` | N:1 | `PROPOSED` / `[VERIFIED – TEST]` | Restrict |
| 46 | 7 | `attendance.member_id` | `members.member_id` | N:1 (M:N w/ `sessions`) | `PROPOSED` / `[VERIFIED – TEST]` | Restrict |
| 47 | 7 | `attendance.session_id` | `attendance_sessions.session_id` | N:1 (M:N w/ `members`) | `PROPOSED` / `[VERIFIED – TEST]` | Restrict |
| 48 | 7 | `attendance.marked_by` | `users.user_id` | N:1 | `PROPOSED` / `[VERIFIED – TEST]` | Restrict |
| 49 | 7 | `leave_requests.member_id` | `members.member_id` | N:1 | `PROPOSED` / `[VERIFIED – TEST]` | Restrict |
| 50 | 7 | `leave_requests.approved_by` | `users.user_id` | N:1 (opt.) | `PROPOSED` / `[VERIFIED – TEST]` | Set Null |
| 51 | 8 | `meetings.created_by` | `users.user_id` | N:1 | `PROPOSED` / `[VERIFIED – TEST]` | Restrict |
| 52 | 8 | `meeting_attendance.meeting_id` | `meetings.meeting_id` | N:1 (M:N w/ `members`) | `PROPOSED` / `[VERIFIED – TEST]` | Cascade |
| 53 | 8 | `meeting_attendance.member_id` | `members.member_id` | N:1 (M:N w/ `meetings`) | `PROPOSED` / `[VERIFIED – TEST]` | Restrict |
| 54 | 8 | `meeting_attendance.marked_by` | `users.user_id` | N:1 (opt.) | `PROPOSED` / `[VERIFIED – TEST]` | Set Null |
| 55 | 8 | `meeting_minutes.meeting_id` | `meetings.meeting_id` | 0..1:1 (UK) | `PROPOSED` / `[VERIFIED – TEST]` | Cascade |
| 56 | 8 | `meeting_minutes.created_by` | `users.user_id` | N:1 (opt.) | `PROPOSED` / `[VERIFIED – TEST]` | Set Null |
| 57 | 8 | `action_items.meeting_id` | `meetings.meeting_id` | N:1 | `PROPOSED` / `[VERIFIED – TEST]` | Cascade |
| 58 | 8 | `action_items.assigned_to_member_id` | `members.member_id` | N:1 (opt.) | `PROPOSED` / `[VERIFIED – TEST]` | Set Null |
| 59 | 8 | `action_items.created_by` | `users.user_id` | N:1 (opt.) | `PROPOSED` / `[VERIFIED – TEST]` | Set Null |
| 60 | 9 | `documents.uploaded_by` | `users.user_id` | N:1 | `CONFIRMED-BACKED` (BR-18) / `[VERIFIED – TEST]` | Restrict |
| 61 | 9 | `documents.project_id` | `projects.project_id` | N:1 (opt.) | `CONFIRMED-BACKED` (BR-18) / `[VERIFIED – TEST]` | Set Null |
| 62 | 9 | `documents.meeting_id` | `meetings.meeting_id` | N:1 (opt.) | `PROPOSED` / `[VERIFIED – TEST]` | Set Null |
| 63 | 9 | `documents.member_id` | `members.member_id` | N:1 (opt.) | `PROPOSED` / `[VERIFIED – TEST]` | Set Null |
| 64 | 9 | `communication.sender_id` | `users.user_id` | N:1 | `PROPOSED` / `[VERIFIED – TEST]` | Restrict |
| 65 | 9 | `communication.receiver_id` | `users.user_id` | N:1 | `PROPOSED` / `[VERIFIED – TEST]` | Restrict |
| 66 | 10 | `announcements.created_by` | `users.user_id` | N:1 | `PROPOSED` / `[VERIFIED – TEST]` | Restrict |
| 67 | 10 | `announcements.project_id` | `projects.project_id` | N:1 (opt.) | `PROPOSED` / `[VERIFIED – TEST]` | Set Null |
| 68 | 10 | `notifications.recipient_user_id` | `users.user_id` | N:1 | `PROPOSED` / `[VERIFIED – TEST]` | Cascade |
| 69 | 11 | `feedback.submitted_by_user_id` | `users.user_id` | N:1 | `PROPOSED` / `[VERIFIED – TEST]` | Restrict |
| 70 | 11 | `achievements.member_id` | `members.member_id` | N:1 | `PROPOSED` / `[VERIFIED – TEST]` | Restrict |
| 71 | 11 | `achievements.awarded_by` | `users.user_id` | N:1 (opt.) | `PROPOSED` / `[VERIFIED – TEST]` | Set Null |
| 72 | 11 | `achievements.project_id` | `projects.project_id` | N:1 (opt.) | `PROPOSED` / `[VERIFIED – TEST]` | Set Null |
| 73 | 12 | `audit_logs.actor_user_id` | `users.user_id` | N:1 (opt.) | `PROPOSED` / `[VERIFIED – TEST]` | Set Null |
| 74 | 12 | `analytics_records.generated_by` | `users.user_id` | N:1 (opt.) | `PROPOSED` / `[VERIFIED – TEST]` | Set Null |
| 75 | 12 | `activities.created_by` | `users.user_id` | N:1 | `PROPOSED` / `[VERIFIED – TEST]` | Restrict |
| 76 | 12 | `activity_participants.activity_id` | `activities.activity_id` | N:1 (M:N w/ `members`) | `PROPOSED` / `[VERIFIED – TEST]` | Cascade |
| 77 | 12 | `activity_participants.member_id` | `members.member_id` | N:1 (M:N w/ `activities`) | `PROPOSED` / `[VERIFIED – TEST]` | Restrict |

*(**`ON UPDATE` note (`C-06`):** All **20 wired** Member 2 (`6`) and Member 3 (`14`) FKs in their `.prisma` proposals and all **33** Member 4 FKs in [member4-tables.sql](file:///C:/Algebra/Algebraaaa/database/database-scripts/member4-tables.sql) specify **`ON UPDATE CASCADE`**. Polymorphic non-FK columns intentionally excluded from FK inventory: `notifications.(reference_type, reference_id)`, `feedback.(target_type, target_id)`, `audit_logs.(entity_type, entity_id)`, `analytics_records.(metric_scope, scope_id)`.)*

---

## 5. Unresolved Decisions Mapping (`D-01`–`D-22`)

| Decision | ERD Elements Blocked Until Approved |
|---|---|
| `D-01` | Whether Areas 7–12 (`attendance_sessions`..`activity_participants`) are formally added as confirmed rules beyond `BR-01`–`BR-18` |
| `D-02` | Naming of `members` / `member_id` vs. `students` / `student_id` across Areas 2–12 |
| `D-03` | Global `INTEGER IDENTITY` vs. `BIGINT` vs. `UUID` PK type across all 40 entities |
| `D-04` | `users` `1:0..1` `members` vs. `1:1` (non-student staff accounts) |
| `D-05` | Retaining vs. dropping `user_roles`, `permissions`, `role_permissions`; `user_roles.assigned_by` FK; role name strings |
| `D-06` | `member_skills` (`skill_name` vs. `skill_id` + `skills` table); `student_usn` nullability |
| `D-07` | `sections` table (+ composite FK `(team_id, section_id)`) vs. PostgreSQL enum on `members` |
| `D-08` | `members.team_id`/`section_id` vs. `team_members` history; `teams.team_leader_id` (`users` vs. `members`) vs. `is_leader` |
| `D-09` | `project_teams` M:N vs. `projects.team_id`; keeping/dropping `project_managers` |
| `D-10` | **Missing relationship:** how `BR-08` (one active project per student) is represented (not drawn here — no invented `student_projects` table) |
| `D-11` | Keeping/dropping `task_assignments`; `deadline` type (`DATE` vs. `TIMESTAMPTZ`); `task_comments.comment_by_user_id` target & mutability |
| `D-12` | Canonical table for `BR-10`–`BR-12` (`progress_updates` vs. `submissions`); `assignment_id` vs. direct FKs; `work_date` TZ boundary; trigger |
| `D-13` | `tasks.reviewed_*` vs. `submission_reviews`; keeping/deferring `ai_reviews` |
| `D-14` | Keeping `documents` separate from `submission_files` vs. shared storage table; `file_size_bytes BIGINT` on `documents` |
| `D-15` | Dropping `project_history` in favor of `audit_logs` vs. keeping both |
| `D-16` | Attendance session granularity, leave overlap rule, `leave_requests` ↔ `attendance` link, and adopting targeted hardening CHECKs |
| `D-17` | Status enum vs. `VARCHAR`+`CHECK`, allowed values, and lowercase normalization (`'Present'`/`'On Leave'`) |
| `D-18` | Final `ON DELETE` policy across all 77 FKs (notably M3 `Cascade` placeholders on `submission_files`/`submission_reviews`/`task_assignments`) |
| `D-19` | `communication` singular vs. plural; column naming standardization; `TIMESTAMPTZ` everywhere; club IANA timezone |
| `D-20` | Backend-only vs. PostgreSQL RLS for `BR-05`, `BR-06`, `BR-13`, `BR-14`–`BR-17` |
| `D-21` | Initial migration inclusion vs. deferral of conditional/supporting entities |
| `D-22` | Prisma major version (`6.x` vs `7.x`), `datasource` layout, `BigInt` DTO contract, `SERIAL` vs `IDENTITY` SQL |

---

## 6. Inconsistencies & Defects Requiring Approval Before Updating `complete-erd.md`

1. **Erroneous relationship in [project-erd.md](file:///C:/Algebra/Algebraaaa/database/database-diagrams/project-erd.md#L23):** `users ||--o{ project_teams : "assigned"` has no backing FK column on `project_teams`. *(Omitted from this blueprint.)*
2. **Broken/aliased diagram in [progress-erd.md](file:///C:/Algebra/Algebraaaa/database/database-diagrams/progress-erd.md):** Uses entity name `assignments` instead of `task_assignments`, and renders `submissions` as an unlinked floating box. *(Normalized in Section 2C.)*
3. **Dual-mode clash in [member-erd.md](file:///C:/Algebra/Algebraaaa/database/database-diagrams/member-erd.md):** Shows **both** `skill_id FK` (normalized) and `skill_name` (simple) inside `member_skills` simultaneously; `skills` table is absent from [member2-prisma-proposal.prisma](file:///C:/Algebra/Algebraaaa/database/modules/member2-prisma-proposal.prisma).
4. **Missing `UNIQUE` on `project_managers`:** Neither a composite unique nor a partial unique index prevents duplicate active `(project_id, manager_user_id)` rows.
5. **Missing `BR-08` structural link:** No existing proposal connects a student/member directly to a single active project (`project_teams` is team-level only).
6. **Overlapping sources of truth:**
   - `members.team_id`/`section_id` vs. `team_members` (`D-08`)
   - `teams.team_leader_id` vs. `team_members.is_leader` (`D-08`)
   - `projects.manager_user_id` vs. `project_managers` (`D-09`)
   - `progress_updates` vs. `submissions` (`D-12`)
   - `tasks.reviewed_*` vs. `submission_reviews` (`D-13`)
   - `project_history` vs. `audit_logs` (`D-15`)
   - `documents` vs. `submission_files` (`D-14`)
7. **Prisma DSL & type drift:**
   - Invalid single-line semicolons in [member3-prisma-proposal.prisma](file:///C:/Algebra/Algebraaaa/database/modules/member3-prisma-proposal.prisma#L15-L16).
   - M2 (`9` `DateTime` fields) & M3 (`39` `DateTime` fields) omit `@db.Timestamptz` (defaulting to `TIMESTAMP(3)` without TZ), while M4 uses `TIMESTAMPTZ` everywhere.
   - `User.name` omits `@db.VarChar(255)` in M2 Prisma proposal.
   - `updated_at` is NOT NULL `@updatedAt` in M2/M3 vs. nullable with no SQL default in M4 ([member4-tables.sql](file:///C:/Algebra/Algebraaaa/database/database-scripts/member4-tables.sql) L120 `leave_requests`, L212 `meeting_minutes`, L235 `action_items`), while [member4-prisma-proposal.prisma](file:///C:/Algebra/Algebraaaa/database/modules/member4-prisma-proposal.prisma) marks those 3 fields `DateTime? @updatedAt @db.Timestamptz` (L93, L154, L172 — verify Prisma vs. raw SQL behavior during Gate 4 integration).
8. **Redundant indexes in M3 proposal:** `project_teams(project_id)`, `sections(team_id)`, `task_assignments(task_id)`, and overlapping `progress_updates(member_id)` / `(member_id, task_id)` duplicate leading columns of existing `@@unique` indexes.
9. **Naming & casing inconsistencies:** `communication` (singular) vs. plural tables; `name` vs. `<entity>_name`; actor FK suffixes (`created_by` vs. `created_by_user_id`); `file_location` vs. `file_url`; `'Present'`/`'On Leave'` (Title Case) vs. lowercase statuses in M4.
10. **Stale documentation drift:** [database-hardening.md](file:///C:/Algebra/Algebraaaa/database/database-docs/database-hardening.md) still cites old 11-table names (`meeting_attendees`, `messages`, `attendance_date`, `reviewed_by`, `reason`); [member4_phase6_sqltools_execution_guide.md](file:///C:/Algebra/Algebraaaa/database/database-docs/member4_phase6_sqltools_execution_guide.md) still carries the pre-repair stop banner.
11. **Cardinality difference — `meeting_minutes` (`C-04`):** [activities-erd.md](file:///C:/Algebra/Algebraaaa/database/database-diagrams/activities-erd.md#L24) draws `meetings ||--|| meeting_minutes : "has"` (mandatory 1:1 on both sides), whereas Diagram 2D shows `meetings ||--o| meeting_minutes` (0..1:1, matching [member4-tables.sql](file:///C:/Algebra/Algebraaaa/database/database-scripts/member4-tables.sql) where a meeting can exist without minutes). Source ERD left unchanged.
12. **Cardinality difference — `task_assignments` (`C-04`):** [task-erd.md](file:///C:/Algebra/Algebraaaa/database/database-diagrams/task-erd.md#L29) draws `tasks ||--o{ task_assignments : "has"` (`1:N` history mode), whereas Diagram 2C shows `tasks ||--o| task_assignments` (`1:0..1`, matching `@@unique([task_id])` in [member3-prisma-proposal.prisma](file:///C:/Algebra/Algebraaaa/database/modules/member3-prisma-proposal.prisma#L217)). Source ERD left unchanged pending `D-11`.

---

*Draft prepared as a separate report. No existing files modified; [complete-erd.md](file:///C:/Algebra/Algebraaaa/database/database-diagrams/complete-erd.md) and [schema.prisma](file:///C:/Algebra/Algebraaaa/database/prisma/schema.prisma) remain untouched pending team approval of Gate 1 (`D-01`–`D-22`).*
