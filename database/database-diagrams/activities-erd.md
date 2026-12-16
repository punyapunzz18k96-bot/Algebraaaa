# Activities ER Diagram

## Purpose

Show entities and relationships for **Member 4** club activity, meeting, document, communication, and supporting modules:
- **Meeting Management:** `meetings`, `meeting_attendance`, `meeting_minutes`, `action_items`
- **Document Management:** `documents` (general club, project-linked, and meeting-linked documents; separate from Member 3 task submission evidence)
- **Announcements & Communication:** `announcements`, `notifications`, `communication`
- **Supporting Modules:** `feedback`, `achievements`, `audit_logs`, `analytics_records`, `activities`, `activity_participants`

## Scope

- **Member-4 tables (14 in this diagram):** `meetings`, `meeting_attendance`, `meeting_minutes`, `action_items`, `documents`, `announcements`, `notifications`, `communication`, `feedback`, `achievements`, `audit_logs`, `analytics_records`, `activities`, `activity_participants`.
- **External parents (owned by Member 2 / Member 3; not created in Member-4 DDL):** `members(member_id)`, `users(user_id)`, `projects(project_id)`.

## Diagram (Mermaid)

```mermaid
erDiagram
    users ||--o{ meetings : "creates"
    meetings ||--o{ meeting_attendance : "records"
    members ||--o{ meeting_attendance : "attends"
    users ||--o{ meeting_attendance : "marks"
    meetings ||--|| meeting_minutes : "has"
    users ||--o{ meeting_minutes : "writes"
    meetings ||--o{ action_items : "generates"
    members ||--o{ action_items : "assigned"
    users ||--o{ action_items : "creates"

    users ||--o{ documents : "uploads"
    projects ||--o{ documents : "related"
    meetings ||--o{ documents : "related"
    members ||--o{ documents : "related"

    users ||--o{ announcements : "publishes"
    projects ||--o{ announcements : "scoped_to"
    users ||--o{ notifications : "receives"
    users ||--o{ communication : "sends"
    users ||--o{ communication : "receives_msg"

    users ||--o{ feedback : "submits"
    members ||--o{ achievements : "earns"
    users ||--o{ achievements : "awards"
    projects ||--o{ achievements : "context"
    users ||--o{ audit_logs : "performs"
    users ||--o{ analytics_records : "generates"

    users ||--o{ activities : "creates"
    activities ||--o{ activity_participants : "has"
    members ||--o{ activity_participants : "participates"

    meetings {
        integer meeting_id PK
        varchar meeting_title
        text description
        date meeting_date
        time start_time
        time end_time
        varchar location
        varchar meeting_link
        integer created_by FK
        varchar meeting_status
        timestamptz created_at
    }
    meeting_attendance {
        integer meeting_attendance_id PK
        integer meeting_id FK
        integer member_id FK
        varchar attendance_status
        timestamptz marked_at
        integer marked_by FK
        text notes
    }
    meeting_minutes {
        integer minutes_id PK
        integer meeting_id FK
        text content
        integer created_by FK
        timestamptz created_at
        timestamptz updated_at
    }
    action_items {
        integer action_item_id PK
        integer meeting_id FK
        varchar title
        text description
        integer assigned_to_member_id FK
        date due_date
        varchar status
        integer created_by FK
        timestamptz created_at
        timestamptz updated_at
    }
    documents {
        integer document_id PK
        varchar title
        text description
        varchar file_name
        varchar file_location
        varchar file_type
        integer uploaded_by FK
        integer project_id FK
        integer meeting_id FK
        integer member_id FK
        varchar document_status
        timestamptz upload_date
    }
    announcements {
        integer announcement_id PK
        varchar title
        text content
        integer created_by FK
        varchar target_audience
        integer project_id FK
        boolean is_pinned
        varchar announcement_status
        timestamptz published_at
        timestamptz expires_at
        timestamptz created_at
    }
    notifications {
        integer notification_id PK
        integer recipient_user_id FK
        varchar title
        text message
        varchar notification_type
        varchar reference_type
        integer reference_id
        boolean is_read
        timestamptz created_at
        timestamptz read_at
    }
    communication {
        integer communication_id PK
        integer sender_id FK
        integer receiver_id FK
        varchar subject
        text content
        timestamptz sent_at
        boolean is_read
        timestamptz read_at
    }
    feedback {
        integer feedback_id PK
        integer submitted_by_user_id FK
        varchar target_type
        integer target_id
        varchar category
        integer rating
        text comments
        varchar status
        timestamptz created_at
    }
    achievements {
        integer achievement_id PK
        integer member_id FK
        varchar title
        text description
        varchar achievement_type
        integer awarded_by FK
        integer project_id FK
        timestamptz awarded_at
    }
    audit_logs {
        integer audit_log_id PK
        integer actor_user_id FK
        varchar action
        varchar entity_type
        integer entity_id
        jsonb old_values
        jsonb new_values
        text details
        timestamptz created_at
    }
    analytics_records {
        integer analytics_record_id PK
        varchar metric_name
        varchar metric_scope
        integer scope_id
        date period_start
        date period_end
        numeric metric_value
        jsonb metadata
        integer generated_by FK
        timestamptz generated_at
    }
    activities {
        integer activity_id PK
        varchar activity_name
        text description
        date activity_date
        time start_time
        time end_time
        varchar location
        integer created_by FK
        varchar activity_status
        timestamptz created_at
    }
    activity_participants {
        integer activity_participant_id PK
        integer activity_id FK
        integer member_id FK
        text participation_details
    }
```

### Key Constraints Summary
- `meeting_attendance`: `UNIQUE (meeting_id, member_id)` prevents duplicate participant rows.
- `meeting_minutes`: `UNIQUE (meeting_id)` enforces 1:1 minutes per meeting.
- `communication`: `CHECK (sender_id <> receiver_id)` prevents self-messages; kept separate from `notifications` and `announcements`.
- `documents`: `project_id` and `meeting_id` optional; kept separate from Member 3 task submission evidence (`submissions` / `submission_files`).
- `feedback`: `CHECK (rating IS NULL OR (rating >= 1 AND rating <= 5))`.
- `analytics_records`: `CHECK (period_end >= period_start)`.
- `activity_participants`: `UNIQUE (activity_id, member_id)`.
