# Activities ER Diagram

## Purpose

Show entities and relationships for **Member 4** modules: **Meeting Management**, **Document Management**, **Communication & Notifications**, **Supporting Club Activities**. Member 4 assigned; integrated by Member 1 into `complete-erd.md` **only after review**. 

## Scope

- Member-4 tables: `meetings`, `meeting_attendees`, `meeting_minutes`, `meeting_action_items`, `documents`, `notifications`, `messages`, `activities`, `activity_participants`. 
- External parents (not created here; **pending**): `members(member_id)` (Member 2; confirmed "student"), `users(user_id)` (Member 2), `projects(project_id)` (Member 3; only `documents.project_id`). 
- Confirmed-rule alignment: **BR-18** students can upload project-related documents; no confirmed meeting/communication/activity rules; **nothing invented**; general club docs separate from task submission evidence (Member 3 `submissions` + any task submission-file table; not created; pending; Member 3 `submissions.md` checked). 
- PostgreSQL + Prisma. PK: INTEGER identity (**Member-1 proposal, not approved**); FK integer-compatible. `meeting_minutes.meeting_id` UNIQUE; `meeting_attendees` & `activity_participants` surrogate PK + no-dup UNIQUE. 

## Status

**Member 4 proposed diagram — pending review.** Not merged into `complete-erd.md`. `schema.prisma` untouched; no migrations. Status/type value sets **pending**; `meeting_minutes`/`meeting_action_items` "if supported" (included per requirement); no `achievements`/`feedback`/`analytics`; no chat rooms/groups/attachments. 

## Relevant database design details

- **Meetings:** `meetings` 1:N `meeting_attendees`; `members` 1:N `meeting_attendees` (M:N, no dup); `meetings` 1:1 `meeting_minutes`; `meetings` 1:N `meeting_action_items`; `members` 1:N `meeting_action_items.assigned_to_member_id`; `users` 1:N `meetings.created_by`; `chk_meeting_times`. 
- **Documents:** `users` 1:N `documents.uploaded_by`; `projects` 1:N `documents.project_id` (nullable); `members` 1:N `documents.member_id` (nullable); not both required; PK only; `upload_date`. 
- **Notifications:** `users` 1:N `notifications.recipient_user_id`; `is_read` bool default false; `read_at`. 
- **Messages:** `users` 1:N `messages.sender_id`; `users` 1:N `messages.receiver_id`; separate from `notifications`. 
- **Activities:** `activities` 1:N `activity_participants`; `members` 1:N `activity_participants` (M:N, no dup); `users` 1:N `activities.created_by`; `chk_activity_times`. 

## Diagram (Mermaid)

```mermaid
erDiagram
    members ||--o{ meeting_attendees : "participates"
    members ||--o{ meeting_action_items : "assigned"
    members ||--o{ documents : "related"
    members ||--o{ activity_participants : "participates"
    users ||--o{ messages : "receives"
    users ||--o{ messages : "sends"
    users ||--o{ meetings : "creates"
    users ||--o{ meeting_minutes : "writes"
    users ||--o{ documents : "uploads"
    users ||--o{ notifications : "receives"
    users ||--o{ activities : "creates"
    projects ||--o{ documents : "related"
    meetings ||--o{ meeting_attendees : "has"
    meetings ||--|| meeting_minutes : "has"
    meetings ||--o{ meeting_action_items : "has"
    meetings ||--o{ documents : "related"
    activities ||--o{ activity_participants : "has"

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
    meeting_attendees {
        integer meeting_attendee_id PK
        integer meeting_id FK
        integer member_id FK
        varchar attendance_status
    }
    meeting_minutes {
        integer minutes_id PK
        integer meeting_id FK
        text content
        integer created_by FK
        timestamptz created_at
    }
    meeting_action_items {
        integer action_item_id PK
        integer meeting_id FK
        text description
        integer assigned_to_member_id FK
        date due_date
        varchar status
        timestamptz created_at
    }
    documents {
        integer document_id PK
        varchar title
        text description
        varchar file_name
        varchar file_url
        varchar file_type
        integer uploaded_by FK
        integer project_id FK
        integer member_id FK
        varchar document_status
        timestamptz upload_date
    }
    notifications {
        integer notification_id PK
        integer recipient_user_id FK
        varchar title
        text message
        varchar notification_type
        boolean is_read
        timestamptz created_at
        timestamptz read_at
    }
    messages {
        integer message_id PK
        integer sender_id FK
        integer receiver_id FK
        text content
        timestamptz sent_at
        boolean is_read
        timestamptz read_at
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
    }
    activity_participants {
        integer activity_participant_id PK
        integer activity_id FK
        integer member_id FK
        text participation_details
    }
```

### Notes
- `meeting_attendees` no-duplicate UNIQUE `(meeting_id, member_id)`; `meeting_minutes.meeting_id` UNIQUE (1:1); `activity_participants` no-duplicate UNIQUE `(activity_id, member_id)`. 
- `messages.sender_id` / `messages.receiver_id` two FKs to `users`; messages separate from `notifications`. 
- `documents.project_id` / `documents.member_id` optional; not both required; general docs separate from Member-3 task submission evidence. 
- External `members`,`users`,`projects` not defined here (pending; not invented). 

## Pending decisions

- [ ] Confirm status/type enumerations; `meeting_action_items` inclusion + fields; `participation_details`; `documents` vs task submission files; `notifications` source; message read semantics; `documents` access; `members` vs `student` naming; PK approval; `created_at` additions; `meeting_minutes`/`meeting_action_items` final inclusion. 
