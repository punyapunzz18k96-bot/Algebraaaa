# Attendance ER Diagram

## Purpose

Show entities and relationships for **Member 4 Attendance Management** (`attendance_sessions`, `attendance`) and **Leave Management** (`leave_requests`), including references to Member 2 external parents (`members`, `users`). Integrated by Member 1 into `complete-erd.md` after review.

## Scope

- **Member-4 tables:** `attendance_sessions`, `attendance`, `leave_requests`.
- **External parents (owned by Member 2; not created in Member-4 DDL):** `members(member_id)`, `users(user_id)`.
- **Key constraints:**
  - `attendance`: `UNIQUE (member_id, session_id)` prevents duplicate attendance per member and session; `attendance_status IN ('Present', 'Absent', 'Late', 'On Leave')`; `marked_by -> users(user_id)`; `marked_at` timestamp; `check_out_at >= check_in_at` when both present.
  - `attendance_sessions`: `end_time >= start_time` when both present; `created_by -> users(user_id)`.
  - `leave_requests`: `end_date >= start_date`; `approval_status IN ('pending', 'approved', 'rejected')`; `approved_by -> users(user_id)`.

## Diagram (Mermaid)

```mermaid
erDiagram
    users ||--o{ attendance_sessions : "creates"
    attendance_sessions ||--o{ attendance : "tracks"
    members ||--o{ attendance : "has"
    users ||--o{ attendance : "marks"
    members ||--o{ leave_requests : "submits"
    users ||--o{ leave_requests : "approves"

    attendance_sessions {
        integer session_id PK
        varchar session_title
        date session_date
        time start_time
        time end_time
        varchar session_type
        varchar location
        text description
        integer created_by FK
        timestamptz created_at
    }

    attendance {
        integer attendance_id PK
        integer member_id FK
        integer session_id FK
        varchar attendance_status
        timestamptz marked_at
        integer marked_by FK
        timestamptz check_in_at
        timestamptz check_out_at
        text notes
        timestamptz created_at
    }

    leave_requests {
        integer leave_id PK
        integer member_id FK
        varchar leave_type
        text leave_reason
        date start_date
        date end_date
        varchar approval_status
        integer approved_by FK
        timestamptz reviewed_at
        text review_remarks
        timestamptz created_at
        timestamptz updated_at
    }
```

### External References (owned by Member 2; pending Member 1 integration)
- `members.member_id`
- `users.user_id`
