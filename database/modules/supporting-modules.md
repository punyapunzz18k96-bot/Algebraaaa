# Supporting Club Activities Module

**Member 4 – Attendance Management and Club Activities**
**Technology:** PostgreSQL + Prisma ORM (Node.js + TypeScript)
**Status:** Proposed Member-4 design, **pending team confirmation and Member 1 integration review**. No confirmed business rules beyond noted; **nothing is invented**; nothing applied to `schema.prisma`; no migrations; SQL not executed.

## 1. Module overview

Supporting Club Activities tracks general club activities + participation. Tables `activities`, `activity_participants`. DDL in `database/database-scripts/member4-tables.sql`; ERD in `database/database-diagrams/activities-erd.md`. Distinct from Meeting Management (`meetings.md`) and Documents. **No `achievements`, `feedback`, `analytics_records`, or `analytics` added** (not required / not confirmed).

## 2. Purpose

Record club activity id, name, description, date, start/end **if needed**, location, created by, status; represent participation with a suitable relationship. One activity → many participants; one member → many activities; **prevent duplicate participant records**; store participation details only when required.

## 3. Functional requirements

- `activities`: activity id, name, description, activity date, start/end time **if needed**, location, created by, status.
- Participants via `activity_participants` (M:N); **UNIQUE(activity_id, member_id)** no duplicates; `participation_details` **only when required; pending**.
- `activity_status` value set **pending**; `start_time`/`end_time` **if needed**; `end_time >= start_time` when both present.
- **Not added:** achievements, feedback, analytics, or unsupported entities. (See also separate `notifications`; not merged.)

## 4. Actors and permissions
- `created_by → users`. **Who can create activities / add participants / view** = **pending**; not invented. Confirmed roles exist; no activity-specific rule.

## 5. Entity descriptions
- **`activities`** (PK `activity_id`; `created_by→users`; status; optional times/location).
- **`activity_participants`** join (surrogate `activity_participant_id` PK + **UNIQUE(activity_id, member_id)**; `member_id→members`; nullable `participation_details`). *(Parents pending.)*

## 6. Complete table definitions

### `activities`
`activity_id` INTEGER identity PK; `activity_name` VARCHAR(255) NOT NULL; `description` TEXT NULL; `activity_date` DATE NOT NULL; `start_time` TIME NULL (if needed); `end_time` TIME NULL (if needed); `location` VARCHAR(255) NULL; `created_by` INTEGER NOT NULL → `users` RESTRICT; `activity_status` VARCHAR(50) NOT NULL (enum pending); **CHECK chk_activity_times end>=start (if both)**. No `created_at` column is added (not in the task field list); a `created_at` addition is **pending**. Exact DDL in `member4-tables.sql`.

### `activity_participants`
`activity_participant_id` INTEGER identity PK; `activity_id` INTEGER NOT NULL → `activities` CASCADE; `member_id` INTEGER NOT NULL → `members` RESTRICT; `participation_details` TEXT NULL; **UNIQUE(activity_id, member_id)**.

## 7. Column descriptions and data types
PostgreSQL-compatible. No invented enums. Prisma-compatible conceptually; schema not modified. See `member4-tables.sql` for exact DDL.

## 8. PK and FK details
- PKs `activity_id`,`activity_participant_id` INTEGER identity (proposal, pending).
- FKs INTEGER-compatible: `activities.created_by→users` `ON DELETE RESTRICT ON UPDATE CASCADE`; `activity_participants.activity_id→activities` CASCADE; `activity_participants.member_id→members` RESTRICT. Parents `users`(M2),`members`(M2) **pending**; not created.

## 9. Relationships and cardinalities
- `activities` **1:N** `activity_participants`; `members` **1:N** `activity_participants`; **M:N** activity↔member; no duplicates. `users` **1:N** `activities.created_by`. Separate from `meeting_attendees`, `attendance`, `notifications`.

## 10. Constraints
- PK/FK; **NOT NULL:** `activity_name`,`activity_date`,`created_by`,`activity_status`,`member_id`,`activity_id`; **UNIQUE(activity_id,member_id)**; **CHECK chk_activity_times**; **DEFAULT** none invented (no `created_at` on `activities` per task list; pending).

## 11. Indexing recommendations
`activities`: `activity_date`,`created_by`,`activity_status`. `activity_participants`: `activity_id`,`member_id`,UNIQUE. FK indexes. Search on name pending.

## 12. Business rules
**No confirmed activity business rules.** Task requirements only + confirmed globals. **Not invented:** status set, who can create, participation-detail rules, `created_at`, achievements/feedback/analytics. Pending.

## 13. Example use cases
Create activity; add members (no dup); list participants; list member's activities; status. Concrete strings pending.

## 14. Validation requirements
valid `created_by`/`member_id`; no duplicate participant; `end_time>=start_time`; NOT NULL; FK compatibility; SQL valid; order respects dependency; ERD matches SQL; no invented entities/rules.

## 15. Dependencies on other modules
**Member 1:** PK; naming; integration; schema; migrations. **Member 2:** `members`,`users`. **Member 3:** none. **Member 4:** `meetings`,`documents`,`notifications` separate.

## 16. Pending decisions
- [ ] `activity_status` set; start/end required; `participation_details`; `created_at`; `activity_name` naming; `created_by` role; `activities.created_at`; `created_by`→users vs members; `created_at` on participants; PK approval; `activities` vs `meetings` boundary.
