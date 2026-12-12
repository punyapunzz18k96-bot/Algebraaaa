# Meeting Management Module

**Member 4 – Attendance Management and Club Activities**
**Technology:** PostgreSQL + Prisma ORM (Node.js + TypeScript)
**Status:** Proposed Member-4 design, **pending team confirmation and Member 1 integration review**. No confirmed project business rules exist for this module; **nothing is invented**; nothing applied to `schema.prisma`; no migrations; SQL not executed.

## 1. Module overview

Meeting Management schedules meetings, stores participants, attendance, minutes, and action items. Tables: `meetings`, `meeting_attendees`, `meeting_minutes`, `meeting_action_items`. DDL in `database/database-scripts/member4-tables.sql`; ERD in `database/database-diagrams/activities-erd.md`. Distinct from member `attendance` (`attendance.md`). Optional `meeting_minutes`/`meeting_action_items` included because requirements say **store meeting minutes + track action items**; `meeting_action_items` **if supported** — no extra unsupported tables.

## 2. Purpose

Schedule meetings; record participants; maintain meeting attendance; store minutes; track action items. `meeting_attendees` prevents duplicate participants; 1:1 minutes; action items per meeting. **No chat/rooms/attachments.**

## 3. Functional requirements

- `meetings`: meeting id, title, description, meeting date, start time, end time, location **or** meeting link, created by, meeting status, created timestamp. **[status enum pending; location/link pending]**
- A meeting may have **multiple participants**; a member may participate in **multiple meetings** (`meeting_attendees` M:N).
- **Prevent duplicate participant entries** for same meeting (UNIQUE/PK `(meeting_id, member_id)`).
- Store meeting attendance where required **[`attendance_status` nullable; value set pending; meeting attendance separate from `attendance`]**.
- Store meeting minutes (`meeting_minutes`, 1:1). **Track action items** (`meeting_action_items`). **[`meeting_action_items` if supported; no invented fields beyond minimal]**
- `end_time >= start_time` when present.
- No unsupported entities.

## 4. Actors and permissions
- **created_by → users** (who created; role enforcement app-level; pending).
- Participants `member_id → members`. **Who can create/edit meetings, mark attendance, write minutes, assign action items** = **pending**; not invented. Confirmed roles exist but no meeting-specific permission rule.

## 5. Entity descriptions
- **`meetings`** (PK `meeting_id`).
- **`meeting_attendees`** join (`meeting_id`,`member_id`,`attendance_status`; surrogate `meeting_attendee_id` + UNIQUE).
- **`meeting_minutes`** (PK `minutes_id`; UNIQUE `meeting_id` → 1:1).
- **`meeting_action_items`** (PK `action_item_id`; FK `meeting_id`; optional `assigned_to_member_id → members`; `due_date`; `status`). *(Parents pending.)*

## 6. Complete table definitions

### `meetings`
| Column | Type | Null | Default |
|---|---|---|---|
| `meeting_id` INTEGER identity | PK (proposal) | NOT NULL | identity |
| `meeting_title` VARCHAR(255) | NOT NULL | — |
| `description` TEXT | NULL | — |
| `meeting_date` DATE | NOT NULL | — |
| `start_time` TIME | NOT NULL | — |
| `end_time` TIME | NULL | — |
| `location` VARCHAR(255) | NULL | — |
| `meeting_link` VARCHAR(2048) | NULL | — |
| `created_by` INTEGER → `users.user_id` (pending) | NOT NULL | — |
| `meeting_status` VARCHAR(50) | NOT NULL (enum pending) | — |
| `created_at` TIMESTAMPTZ | NOT NULL | `now()` |

### `meeting_attendees`
`meeting_attendee_id` INTEGER identity PK; `meeting_id` INTEGER NOT NULL → `meetings` `ON DELETE CASCADE ON UPDATE CASCADE`; `member_id` INTEGER NOT NULL → `members` `ON DELETE RESTRICT ON UPDATE CASCADE`; `attendance_status` VARCHAR(50) NULL (pending); **UNIQUE(meeting_id, member_id)**.

### `meeting_minutes`
`minutes_id` INTEGER identity PK; `meeting_id` INTEGER NOT NULL UNIQUE → `meetings` CASCADE; `content` TEXT NOT NULL; `created_by` INTEGER NULL → `users` SET NULL; `created_at` TIMESTAMPTZ NOT NULL `now()`.

### `meeting_action_items`
`action_item_id` INTEGER identity PK; `meeting_id` INTEGER NOT NULL → `meetings` CASCADE; `description` TEXT NOT NULL; `assigned_to_member_id` INTEGER NULL → `members` SET NULL (pending); `due_date` DATE NULL; `status` VARCHAR(50) NOT NULL (enum pending); `created_at` TIMESTAMPTZ NOT NULL `now()`.

## 7. Column descriptions and data types
PostgreSQL-compatible (VARCHAR/TEXT/DATE/TIME/TIMESTAMPTZ/INTEGER/BOOLEAN). No invented value lists (pending). Prisma-compatible conceptually; `schema.prisma` not modified.

## 8. PK and FK details
- PKs: `meeting_id`,`meeting_attendee_id`,`minutes_id`,`action_item_id` INTEGER identity (proposal, pending); `meeting_minutes.meeting_id` UNIQUE.
- FKs (INTEGER-compatible): `meeting_attendees.meeting_id→meetings` CASCADE; `meeting_attendees.member_id→members` RESTRICT; `meeting_minutes.meeting_id→meetings` CASCADE; `meeting_minutes.created_by→users` SET NULL; `meeting_action_items.meeting_id→meetings` CASCADE; `meeting_action_items.assigned_to_member_id→members` SET NULL; `meetings.created_by→users` RESTRICT. Parents `members`/`users` pending; not created.

## 9. Relationships and cardinalities
- `meetings` **1:N** `meeting_attendees`; `members` **1:N** `meeting_attendees`; combined **M:N** meeting↔member; no duplicates.
- `meetings` **1:1** `meeting_minutes`.
- `meetings` **1:N** `meeting_action_items`; `members` **1:N** `meeting_action_items.assigned_to_member_id` (nullable).
- `users` **1:N** `meetings.created_by` (+ minutes/action `created_by`).
- meeting attendance ≠ member `attendance`.

## 10. Constraints
- PKs/FKs; **NOT NULL** required cols; **UNIQUE(meeting_id,member_id)**; **UNIQUE meeting_minutes.meeting_id**; **CHECK chk_meeting_times end>=start**; **DEFAULT** `created_at=now()`. No invented value CHECKs.

## 11. Indexing recommendations
`meetings`: `meeting_date`,`created_by`,`meeting_status`. `meeting_attendees`: `meeting_id`,`member_id`,UNIQUE. `meeting_minutes`: UNIQUE `meeting_id`,`created_by`. `meeting_action_items`: `meeting_id`,`assigned_to_member_id`,`status`,`due_date`. FK indexes.

## 12. Business rules
**No confirmed meeting business rules.** Task requirements only + confirmed globals. **Not invented:** status values, who can create/edit, attendance value set, action-item fields, `meeting_action_items` final inclusion. Pending.

## 13. Example use cases
Schedule meeting; add members (no dup); mark attendance; record 1:1 minutes; create action items assigned to a member with due date/status. Concrete strings pending.

## 14. Validation requirements
PK/FK valid; no duplicate attendee; no duplicate minutes per meeting; `end_time>=start_time`; required NOT NULL; FK compatibility; SQL valid; order respects dependency; ERD matches SQL; no invented entities/rules.

## 15. Dependencies on other modules
**Member 1:** PK; naming; integration; migrations; schema. **Member 2:** `members`,`users`. **Member 3:** none. **Member 4:** `documents` (meeting-referenced docs) separate; `notifications` separate.

## 16. Pending decisions
- [ ] meeting_status enum; attendance_status enum; `meeting_action_items` final inclusion + fields; `assigned_to_member_id`; action-item status; due_date; location vs meeting_link; `created_by` role; `meeting_title` naming; PK approval.
