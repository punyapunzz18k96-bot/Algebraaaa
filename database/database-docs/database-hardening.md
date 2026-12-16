# Database Hardening / Loophole Fixes (Member 4 scope + cross-cutting)

**Status:** Design-stage hardening applied to Member-4 draft SQL/scripts and documented for integration. No DB was connected; no SQL/Prisma commands were run. Central `prisma/schema.prisma` remains a stub (Member 1 owns integration).

## Fixed now (implemented in `database-scripts/`)

### `member4-tables.sql` (draft DDL hardened)
- **Status/type allowlists (CHECK):** `attendance_status`, `leave_type`, `approval_status`, `meeting_status`, `meeting_attendees.attendance_status`, `meeting_action_items.status`, `documents.document_status`, `notifications.notification_type`, `activities.activity_status` now reject arbitrary values. *Value sets are PROPOSED and need team confirmation.*
- **Non-empty text guards:** required/optional text fields reject blank/whitespace-only values (`btrim(...) <> ''`).
- **Leave review-state consistency:** pending leaves cannot carry reviewer metadata; approved/rejected leaves must have `reviewed_by` + `reviewed_at`.
- **Read-state consistency:** `notifications`/`messages` enforce `is_read` + `read_at` pairing; `messages.is_read` is now `NOT NULL DEFAULT FALSE` (no tri-state).
- **Time sanity:** `check_out_at > check_in_at` (no zero-length), meeting/activity end > start, attendance check-in/out must fall on `attendance_date` (UTC comparison; confirm timezone policy).
- **Self-message blocked:** `chk_messages_not_self`.
- **Indexes added:** `meeting_attendees(attendance_status)`, `documents(document_status)`, `notifications(recipient_user_id,is_read,created_at desc)`, `messages(receiver_id,is_read,sent_at desc)`, `messages(sender_id,receiver_id,sent_at desc)`.
- **Safer defaults:** meeting/activity/attendee/action/document statuses have explicit defaults.

### Test scripts hardened
- **`member4-test-parents.sql`:** requires `club_tracking_member4_test`, refuses to run if parent tables already exist, wraps in transaction.
- **`create-member4-test-database.sql`:** no longer executes `CREATE DATABASE` directly; provides manual instruction (must run outside transaction / in safe admin connection).
- **`member4-test-setup.sql`:** verifies required tables exist, uses values compatible with new CHECKs, adds diagnostics for review-state/read-state/self-message/blank-text issues, keeps transaction + ROLLBACK.
- **`sample-data.sql` / `test-queries.sql`:** safety/coverage guidance added (still stubs; no data/queries executed).

## Remaining loopholes / blockers (require team/Member 1 decisions)

These cannot be safely "solved" in isolation without inventing business rules or owning other members' tables:

1. **No real integrated schema/migrations.** `prisma/schema.prisma` is a stub; no migrations. Member 1 must integrate approved models and generate migrations after review.
2. **Parent table contracts unresolved.** `members/users/projects` names, PK types/names, and ownership are pending (Member 2/3). Member 4 FKs will fail or mismatch until aligned.
3. **Auth/RBAC not enforced in DB.** No confirmed permission enforcement (backend vs DB/RLS), no user<->member mapping constraint, no prevention of self-approval by role/policy, no password/session/reset/MFA model.
4. **Enum/value-set governance.** CHECK lists are proposed; canonical values must be confirmed (and ideally centralized as Prisma enums/lookup tables in the integrated schema).
5. **Timezone policy.** Attendance date vs timestamptz uses UTC (`AT TIME ZONE 'UTC'`); confirm the club's canonical timezone.
6. **Soft-delete/audit/retention.** Hard deletes/cascades exist; no audit log, retention policy, or soft-delete fields for sensitive records (attendance, leave, messages, documents).
7. **Document access control / dedupe.** `documents` can have no project/member owner link beyond uploader; no visibility ACL, no checksum/dedupe rule (BR-18 only states upload is allowed).
8. **Messaging/notification scale rules.** No rate limits/abuse controls, no idempotency key for notifications, no conversation/thread model (by design), no attachment policy.
9. **Leave overlap rule.** No constraint prevents overlapping leave requests for the same member (business rule not confirmed).
10. **Attendance granularity.** UNIQUE `(member_id, attendance_date)` allows one record/day only; confirm if multiple sessions/check-ins are needed.
11. **Backend DB layer absent.** API currently has no DB integration/validation/authorization; DB constraints must be complemented by backend checks.

## Safe execution order (when approved)
1. Member 1 confirms PK/FK/enum/naming decisions.
2. Integrate central `schema.prisma` + generate reviewed migrations.
3. In `club_tracking_member4_test` only: create test DB (manual, outside tx) -> `member4-test-parents.sql` -> `member4-tables.sql` -> `member4-test-setup.sql` (ROLLBACK).
4. Add negative SQL tests for every CHECK/FK/UNIQUE before production use.
