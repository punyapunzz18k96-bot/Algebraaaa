# Leave Management Module

**Member 4 – Attendance Management and Club Activities**
**Technology:** PostgreSQL + Prisma ORM (Node.js + TypeScript)
**Status:** Proposed Member-4 design, **pending team confirmation and Member 1 integration review**. No confirmed project business rules exist for this module; **nothing is invented**; nothing applied to `schema.prisma`; no migrations; SQL not executed.

## 1. Module overview

Leave Management stores leave requests and their review outcome. Core table `leave_requests`. DDL in `database/database-scripts/member4-tables.sql`; ERD in `database/database-diagrams/attendance-erd.md`. Separate from Attendance (`attendance.md`). **No leave limits, leave balances, or approval hierarchies are invented.**

## 2. Purpose

Let a valid member submit a leave request with type, date range, reason; store request status; support **approval and rejection**; record the **authorized reviewer**, review date, remarks; enforce valid date ranges; prevent inconsistent records. Authorization of *who* may review is **pending** (not invented).

## 3. Functional requirements

- Every leave request belongs to a valid member. **[member model pending, Member 2]**
- Fields: leave request id, member id, leave type, start date, end date, reason, request/approval status, reviewed by, review date, review remarks, created timestamp; updated timestamp **if required**. **[`updated_at` optionality pending]**
- Support approval **and rejection** (status + reviewer + reviewed time + remarks). **[status enumeration pending; named "approval and rejection"]**
- Identify the authorized reviewer. **[exact role(s) pending; confirmed roles exist but not which can review leave]**
- Validate date ranges (`end_date >= start_date`).
- Prevent invalid/inconsistent records (NOT NULL, FK, CHECK).
- **Not invented:** leave types, leave limits, leave balances, accrual, approval hierarchies, who can approve.

## 4. Actors and permissions
- **Requesting member/student:** submit own leave; view own (view permission **pending**).
- **Reviewer (authorized):** approve/reject; role(s) **pending**; not invented. Confirmed roles exist (Admin/Project Manager/Team Leader/Student) but **no confirmed leave-approval rule**; `reviewed_by → users`.
- No leave-balance or hierarchy actors added.

## 5. Entity descriptions
- **`leave_requests`** — one leave request; PK `leave_id`; FK `member_id → members`; nullable `reviewed_by → users`. *(Parents pending; not created here.)*

## 6. Complete table definitions

### `leave_requests`
| Column | PostgreSQL type | Description | Null | Default |
|---|---|---|---|---|
| `leave_id` | `INTEGER` (identity) | PK; proposal, not approved | NOT NULL | identity |
| `member_id` | `INTEGER` | FK → `members(member_id)` (pending) | NOT NULL | — |
| `leave_type` | `VARCHAR(50)` | type; **enumeration pending** | NOT NULL | — |
| `start_date` | `DATE` | start | NOT NULL | — |
| `end_date` | `DATE` | end; `>= start_date` | NOT NULL | — |
| `reason` | `TEXT` | reason; NOT NULL per task; **nullable variant pending** | NOT NULL | — |
| `approval_status` | `VARCHAR(50)` | request status; **proposed `{pending,approved,rejected}`; pending** | NOT NULL | `'pending'` |
| `reviewed_by` | `INTEGER` | FK → `users(user_id)` authorized reviewer (pending) | NULL | — |
| `reviewed_at` | `TIMESTAMPTZ` | review date; nullable until reviewed | NULL | — |
| `review_remarks` | `TEXT` | nullable | NULL | — |
| `created_at` | `TIMESTAMPTZ` | created | NOT NULL | `now()` |
| `updated_at` | `TIMESTAMPTZ` | **if required; app-maintained; no trigger; pending** | NULL | — |

## 7. Column descriptions and data types
See §6. PostgreSQL-compatible. `approval_status` proposed CHECK set **flagged pending**; not a confirmed rule. Prisma-compatible conceptually; `schema.prisma` not modified.

## 8. PK and FK details
- **PK:** `leave_id` INTEGER identity (proposal, pending).
- **FKs:** `member_id → members(member_id)` `ON DELETE RESTRICT ON UPDATE CASCADE`; `reviewed_by → users(user_id)` `ON DELETE SET NULL ON UPDATE CASCADE`. INTEGER-compatible. Parents **pending**; not created here.

## 9. Relationships and cardinalities
- `members` **1:N** `leave_requests`. Participation `member_id` mandatory.
- `users` **1:N** `leave_requests.reviewed_by` (reviewer; nullable until reviewed). Reviewer entity pending Member 2.
- Leave `approval_status` 1 per request. No `leave_balances` (not added). `attendance` separate.

## 10. Constraints
- **PK** `leave_id`; **FK** `member_id`,`reviewed_by`.
- **NOT NULL:** `member_id`,`leave_type`,`start_date`,`end_date`,`reason`,`approval_status`,`created_at`.
- **CHECK:** `chk_leave_dates end_date >= start_date`; **proposed** `chk_leave_approval_status IN ('pending','approved','rejected')` (pending confirmation).
- **DEFAULT:** `approval_status='pending'`, `created_at=now()`. `updated_at` app-maintained (no trigger).
- **UNIQUE:** none added (no invented uniqueness).

## 11. Indexing recommendations
`idx_leave_member_id`, `idx_leave_dates(start,end)`, `idx_leave_status`, `idx_leave_reviewed_by`. FK indexes; pending extras.

## 12. Business rules
**No confirmed leave business rules.** Task-stated requirements only + confirmed global rules. **Not invented:** leave types, limits, balances, accrual, hierarchy, approval role, `updated_at` trigger. Unconfirmed = pending. No confirmed project rule changed.

## 13. Example use cases
Submit request for date range; reject invalid range; mark `approved`/`rejected` by authorized reviewer with `reviewed_at` + remarks **[role + status strings pending]**; review own history.

## 14. Validation requirements
- valid member; valid `reviewed_by`; `end_date >= start_date`; required NOT NULL; FK compatibility; status consistent (e.g., reviewed fields when reviewed **[not DB-enforced; app-level pending]**); SQL valid PostgreSQL; order respects dependency; ERD matches SQL; no invented rules.

## 15. Dependencies on other modules
- **Member 1:** PK approval; naming; `members`/`users` resolution; integration; migrations (not created); `schema.prisma` (not touched).
- **Member 2:** `members`,`users`; reviewer identity.
- **Member 3:** none. **Member 4:** separate from `attendance`, `meeting_attendees`.

## 16. Pending decisions
- [ ] leave type enumeration; `approval_status` final set; `reason` nullable; `updated_at`; authorized reviewer role(s); reviewed-field consistency enforcement; `reviewed_at` vs `review_date` naming; `members` vs "student" name; PK approval; PR review.
