# Authentication Management Module

**Member 2 – Authentication and Member Management**
**Technology:** PostgreSQL + Prisma ORM (Node.js + TypeScript)
**Status:** **PROPOSED** Member-2 design, pending Member-1 review + team approval. No confirmed rules are created/changed; **nothing invented**; `schema.prisma` untouched; no migrations; no SQL executed.

## Finding legend
- **CONFIRMED** – from existing approved/confirmed project docs + rules.
- **PROPOSED** – Member-2 suggested design.
- **PENDING CONFIRMATION** – needs Member-1 + team decision.
- **ISSUE FOUND** – conflict/gap.

## 1. Module overview

Authentication + authorization for Club Tracking System. Entities: `users`, `roles`, `permissions`, `role_permissions`, and `user_roles` **[PROPOSED; include `user_roles` only if multiple roles per user are supported]**. Shared `members` (student profiles) in `members.md`. Prisma proposal: `member2-prisma-proposal.prisma`. ERD: `database-diagrams/authentication-erd.md`. 

## 2. Purpose
Individual login accounts; secure credentials; account activation/deactivation; roles; permissions; access-control support. **Confirmed:** every student has an **individual login account**; roles include **Admin, Student, Project Manager, Team Leader**. Confirmed role→permission facts below. 

## 3. Functional requirements

### Users
- `users` **[PROPOSED attributes]:** `user_id`, `name`, `email`, `password_hash`, `account_status`, `created_at`, `updated_at`.
- **Unique email** (canonical normalization e.g. lowercase pending); **`password_hash` only; NEVER plaintext.** Hashing algorithm/format choice runtime **[PENDING]**; no real passwords anywhere.
- **Account activation + deactivation** [task + proposed]; `account_status`; exact statuses **[PENDING; proposed `{pending,active,inactive,suspended}` not asserted]**; transitions; whether `account_status` replaces separate `email_verified_at`, `is_active`, `activated_at`, `deactivated_at` **[PENDING]**. 
- Proper `created_at`,`updated_at`. 

### Roles
- `roles`: `role_id`, `name`, `description` [PROPOSED]; `name` unique; `created_at`,`updated_at` [pending].
- Four confirmed app roles **[CONFIRMED names; DB strings canonical pending Member1]:** `Admin`, `Student`, `Project Manager`, `Team Leader`. *(Naming conflict flagged in `member1_architecture_review`: alternate `ProjectManager`/`TeamLeader`.)* 
- **Multiple roles?** Not assumed. **Options:** (a) single `users.role_id→roles.role_id` if one role per user; (b) `user_roles` M:N junction + `UNIQUE(user_id,role_id)` if multiple roles supported; possibly `user_roles.assigned_at`/`assigned_by`, `revoked_at`. **Request confirmation from Member 1.** 
- Confirmed whether Admin/PM/TL are *also* students/members **[PENDING].** 

### Permissions
- `permissions`: `permission_id`, `name`, `description`, `module` [PROPOSED]; `name` unique. 
- `role_permissions`: `role_permission_id`, `role_id`, `permission_id`, `created_at` [PROPOSED]; `UNIQUE(role_id, permission_id)`; `role_permissions` M:N role↔permission. 
- **No invented permissions.** Permissions **implied by confirmed rules** **[PROPOSED mapping; approval pending]:**

| Permission name (proposed) | Source confirmed rule | Roles per confirmed rules [CONFIRMED scope; mapping PROPOSED] |
|---|---|---|
| `projects.create` | Admin + Project Manager can create projects | Admin, Project Manager |
| `tasks.create` | PM + TL can create + assign tasks | Project Manager, Team Leader |
| `tasks.assign` | PM + TL can create + assign tasks | Project Manager, Team Leader |
| `tasks.review` | Admin + PM + TL can review completed tasks | Admin, Project Manager, Team Leader |
| `tasks.approve` | Admin + PM + TL can review/approve completed tasks (approve confirmed in repo) | Admin, Project Manager, Team Leader |
| `progress.submit_daily_update` | Students submit daily work updates | Student |
| `progress.view_all` | Only Admin can view all students' daily progress | Admin |
| `progress.view_managed_projects` | PM can view projects they manage + progress | Project Manager |
| `progress.view_team` | TL can view own-team students across sections | Team Leader |
| `progress.view_own` | Students can view only own progress | Student |
| `documents.upload` | Students can upload project-related documents | Student |

- Attendance + Meetings are confirmed required modules, but **no specific permission names/rules are confirmed** → pending; don't invent. 

## 4. Actors and permissions
- **Confirmed:** Admin; Student; Project Manager; Team Leader + permission facts in §3. 
- Permission enforcement location: **backend app-level vs DB/RLS** **[PENDING]**; database stores mapping; **backend authentication + authorization** presumably; no invented DB triggers. 
- Password reset, MFA, session/token, account recovery **[PENDING].** 

## 5. Entity descriptions
- **`users`** auth account. 
- **`roles`** app role. 
- **`permissions`** capability [proposed]. 
- **`role_permissions`** role→permission junction [proposed]. 
- **`user_roles`** user→role junction [proposed; conditional]. 
- **`members`** student profile linked to `users` (see `members.md`). 

## 6. Complete table definitions

### `users`
| Column | PostgreSQL type | Description | Nullable | Default |
|---|---|---|---|---|
| `user_id` | `INTEGER` `GENERATED BY DEFAULT AS IDENTITY` | PK; Member-1 proposal not approved | NOT NULL | identity |
| `name` | `VARCHAR(255)` | display/full name | NOT NULL | — |
| `email` | `VARCHAR(255)` | login + contact; **UNIQUE**; normalization pending | NOT NULL | — |
| `password_hash` | `VARCHAR(255)` | **hash only; never plaintext**; algorithm pending | NOT NULL | — |
| `account_status` | `VARCHAR(50)` | activation/deactivation status; **value set + DEFAULT pending** | NOT NULL | pending |
| `created_at` | `TIMESTAMPTZ` | created | NOT NULL | `now()` |
| `updated_at` | `TIMESTAMPTZ` | updated; **app-maintained or trigger pending**; Prisma `@updatedAt` proposed | NULL/pending | pending |
- PK `user_id`; UNIQUE `email`. 

### `roles`
`role_id` INTEGER identity PK; `name` VARCHAR(50) NOT NULL UNIQUE; `description` TEXT NULL; timestamps pending. **Confirmed name values proposed; pending DB strings.** 

### `permissions`
`permission_id` INTEGER identity PK; `name` VARCHAR(100) NOT NULL UNIQUE; `description` TEXT NULL; `module` VARCHAR(50) NULL. 

### `role_permissions`
`role_permission_id` INTEGER identity PK; `role_id` INTEGER NOT NULL FK→`roles.role_id`; `permission_id` INTEGER NOT NULL FK→`permissions.permission_id`; **UNIQUE(role_id,permission_id)**; `created_at`. 

### `user_roles` [PROPOSED; only if multi-role confirmed]
`user_role_id` INTEGER identity PK; `user_id` INTEGER NOT NULL FK→`users.user_id`; `role_id` INTEGER NOT NULL FK→`roles.role_id`; **UNIQUE(user_id,role_id)**; `created_at`; `assigned_by` FK→users NULL [pending]. 

## 7. Column descriptions and data types
PostgreSQL-compatible; integer-conditional pending Member1; FK type must match referenced PK. No real secrets. 

## 8. Primary keys + foreign keys
- `users.user_id`, `roles.role_id`, `permissions.permission_id`, `role_permissions.role_permission_id`, `user_roles.user_role_id`, `members.member_id`. 
- `members.user_id→users.user_id`; `members.team_id→teams.team_id`; `members.section_id→sections.section_id`. 
- `role_permissions.role_id→roles`; `role_permissions.permission_id→permissions`; `user_roles.user_id→users`; `user_roles.role_id→roles`. 
- Referential policy **[PENDING; no CASCADE/RESTRICT/SET NULL approved].** 

## 9. Relationships + cardinality
- **User→member:** `users` **1:1** `members` [proposed; confirmed every student login + student profile; members vs students name pending; Admin/PM/TL extra members pending]; `members.user_id` NOT NULL UNIQUE. 
- **User→role:** `users` **1:N** `user_roles` + `roles` **1:N** `user_roles`, combined **M:N** if `user_roles`; OR `users` **N:1** `roles` if single-role. 
- **Role→permission:** `roles` **1:N** `role_permissions`; `permissions` **1:N** `role_permissions`; combined **M:N** + no duplicate. 
- **Member→member skills** see `members.md`. 

## 10. Unique constraints
- `users.email` UNIQUE. **Password hash not unique.** 
- `roles.name` UNIQUE; `permissions.name` UNIQUE. 
- `UNIQUE(user_id,role_id)`, `UNIQUE(role_id,permission_id)`. 
- **Duplicate email test** required. 

## 11. Indexing
`idx_users_email` (UNIQUE already indexes; verify redundancy); `idx_users_account_status`; `idx_users_created_at`; `idx_role_permissions_role_id`; `idx_role_permissions_permission_id`; `idx_user_roles_user_id`; `idx_user_roles_role_id`; UNIQUE auto-indexes; avoid duplicate uniqueness + FK overlap. 

## 12. Business rules
**Confirmed:** individual login; four roles; permission facts. **No new rules.** Security requirements from task: hash-only; no duplicate email; activation/deactivation; user↔member link; appropriate FKs. Not invented: password policy, MFA, login attempts, session, account recovery, multi-role, role hierarchy, permission lists beyond confirmed. 

## 13. Example use cases
Admin logs in; Student registered + member created + role `Student`; Admin grants `Admin` role; PM assigned `projects.create`; TL assigned `tasks.create`/`tasks.assign`; deactivate account; reject duplicate email; query permissions for a user. 

## 14. Validation requirements
Unique email; required fields; `password_hash` present + hash-format validated by app [not DB content check]; status value pending; FK validity; type match; no duplicate user-role / role-permission; `members.user_id` unique; no plaintext; nothing executed. 

## 15. Dependencies
**Member1:** canonical table name, `members` vs `students`, key type, FK policy, naming, `users`+`members` relation, single vs multi-role, `user_roles`, permission list + mapping, `account_status`, `updated_at`, section/team ownership. **Member2:** complete `members`. **Member3:** `projects` etc. consume `users`. **Member4:** FKs→`users`. 

## 16. Pending decisions
- [ ] members/students; users+members; PK + type; single vs `user_roles`; `user_roles` fields; `role_permissions` final; canonical role DB strings; `account_status` set + DEFAULT + transitions; `email` normalization; `updated_at`; `password_hash` `VARCHAR` size + algorithm; `student_usn`; permissions; auth mechanism; backend vs DB/RLS; FK policy; Prisma `@updatedAt`. 

### Sample records [test-only; no real PII/passwords]
```text
users: (1,'Test Student','student.test@example.invalid','TEST_ONLY_NOT_A_REAL_PASSWORD_HASH','active',...)
       (2,'Test Admin','admin.test@example.invalid','TEST_ONLY_NOT_A_REAL_PASSWORD_HASH','active',...)
roles: (1,'Admin'), (2,'Student'), (3,'Project Manager'), (4,'Team Leader')   [names proposed]
permissions: (1,'projects.create'), (2,'tasks.create'), (3,'tasks.assign'), (4,'progress.view_own')  [proposed subset]
role_permissions: (1,1,1), (2,2,4), (3,3,1), (4,4,2), (5,4,3)  [role_permission_id,role_id,permission_id; illustrative ids; proposed]
members: see members.md
```

### Test scenarios
- insert valid user; **duplicate email rejected**; required `email`/`password_hash` rejected when missing; `password_hash` not plaintext (app check); account `active`/`inactive`; activation/deactivation. 
- assign role; duplicate `user_role` rejected; duplicate `role_permission` rejected; invalid `role_id`/`permission_id`/`user_id` rejected; one-member-per-user; permission resolution for Admin/Student/PM/TL per confirmed scope. 
- **not executed.** 
