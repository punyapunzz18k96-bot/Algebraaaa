# Communication and Notifications Module

**Member 4 – Attendance Management and Club Activities**
**Technology:** PostgreSQL + Prisma ORM (Node.js + TypeScript)
**Status:** Proposed Member-4 design, **pending team confirmation and Member 1 integration review**. No confirmed business rules beyond noted; **nothing is invented**; nothing applied to `schema.prisma`; no migrations; SQL not executed.

## 1. Module overview

Two **separate** concepts:
- **A. Notifications** (`notifications`) — system-generated alerts to a recipient; read/unread; history.
- **B. Direct communication** (`messages`) — member-to-member messages; sender/receiver; separate from notifications.
DDL in `database/database-scripts/member4-tables.sql`; ERD in `database/database-diagrams/activities-erd.md`. **No chat rooms, group conversations, or attachments** (not required). No `announcements`/extra tables invented.

## 2. Purpose

Notify users (valid recipient; title; message; type; read/unread; created; read time if required; history). Support direct messages (sender; receiver; content; sent time; read status if required). Keep messages **separate** from notifications. No confirmed communication business rules; pending.

## 3. Functional requirements

### A. Notifications
- `notifications`: notification id, recipient user id, title, message, type, read/unread status, created timestamp, read timestamp **if required**.
- Valid recipient; support unread + read; support history; suitable indexes. **notification_type value set pending.**

### B. Direct communication
- `messages`: message id, sender member/user id, receiver member/user id, message content, sent timestamp, read status **if required**.
- Sender/receiver relationships; **prevent invalid sender/receiver references** (FK); keep separate from notifications. **read status pending.**

## 4. Actors and permissions
- Notification `recipient_user_id → users`; sender/receiver `→ users`. **notifications sent by whom** + access + read authorization = **pending**; not invented. Confirmed roles exist but no communication rule. (Confirmed progress-visibility rules are separate and not extended to communication.)

## 5. Entity descriptions
- **`notifications`** (PK `notification_id`; FK `recipient_user_id→users`; `is_read` bool default false; `read_at` nullable).
- **`messages`** (PK `message_id`; FK `sender_id→users`, `receiver_id→users`; `is_read` nullable; `read_at` nullable). *(Parents pending.)*

## 6. Complete table definitions

### `notifications`
`notification_id` INTEGER identity PK; `recipient_user_id` INTEGER NOT NULL → `users` CASCADE; `title` VARCHAR(255) NOT NULL; `message` TEXT NOT NULL; `notification_type` VARCHAR(50) NOT NULL (enum pending); `is_read` BOOLEAN NOT NULL DEFAULT FALSE; `created_at` TIMESTAMPTZ NOT NULL `now()`; `read_at` TIMESTAMPTZ NULL.

### `messages`
`message_id` INTEGER identity PK; `sender_id` INTEGER NOT NULL → `users` RESTRICT; `receiver_id` INTEGER NOT NULL → `users` RESTRICT; `content` TEXT NOT NULL; `sent_at` TIMESTAMPTZ NOT NULL `now()`; `is_read` BOOLEAN NULL (if required; pending); `read_at` TIMESTAMPTZ NULL. No attachments/rooms.

## 7. Column descriptions and data types
PostgreSQL-compatible (INTEGER/VARCHAR/TEXT/TIMESTAMPTZ/BOOLEAN). No invented type/value lists. Prisma-compatible conceptually; schema not modified.

## 8. PK and FK details
- PKs `notification_id`,`message_id` INTEGER identity (proposal, pending).
- FKs INTEGER-compatible: `notifications.recipient_user_id→users(user_id)` `ON DELETE CASCADE ON UPDATE CASCADE`; `messages.sender_id→users` `ON DELETE RESTRICT ON UPDATE CASCADE`; `messages.receiver_id→users` `ON DELETE RESTRICT ON UPDATE CASCADE`. `users` **pending** (Member 2); not created. sender/receiver distinct objects; **sender≠receiver CHECK not added** (pending).
- **notifications vs messages kept separate.**

## 9. Relationships and cardinalities
- `users` **1:N** `notifications.recipient_user_id`.
- `users` **1:N** `messages.sender_id`; `users` **1:N** `messages.receiver_id` (a user can send/receive many; sender/receiver separate FKs).
- No self-reference; no groups/rooms. 

## 10. Constraints
- PK/FK; **NOT NULL:** notif recipient/title/message/type/is_read/created_at; msg sender/receiver/content/sent_at; **DEFAULT** `is_read=false`,`created_at=now()`,`sent_at=now()`; **UNIQUE/CHECK:** none invented (type sets + `is_read` semantics pending).

## 11. Indexing recommendations
notifications: `recipient`,`(recipient,is_read)`,`created_at`,`type`. messages: `sender`,`receiver`,`sent_at`,`(receiver,is_read)`. FK indexes.

## 12. Business rules
**No confirmed communication business rules.** Task requirements only + confirmed globals. **Not invented:** `notification_type`, read semantics, `read_at`, message `is_read`, announcements, groups, attachments, sender≠receiver. Pending. Messages separate from notifications.

## 13. Example use cases
System sends notification (read/unread toggle; read_at); member sends direct message; receiver reads; query unread for recipient. Concrete strings pending.

## 14. Validation requirements
valid recipient/sender/receiver; required NOT NULL; FK compatibility; separate tables; SQL valid; order respects dependency; ERD matches SQL; no invented rules.

## 15. Dependencies on other modules
**Member 1:** PK; naming; integration; schema; migrations. **Member 2:** `users`. **Member 3:** none (notifications about tasks/projects not modeled). **Member 4:** `meetings`/`activities`/`documents` events not auto-wired (pending).

## 16. Pending decisions
- [ ] `notification_type` set; notification source; read semantics; `read_at`; message `is_read` requirement; `sender`/`receiver`→users vs members; `announcements` (not added); groups/rooms/attachments (not added); sender≠receiver; PK approval.
