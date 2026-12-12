# Authentication ER Diagram

**Member 2 – Authentication and Member Management** · PostgreSQL + Prisma · **PROPOSED** pending Member-1 review + approval. No unapproved production schema implied; `schema.prisma` not modified; no migrations; no SQL. Confirmed rules + pending separated. 

## Purpose

Authentication + authorization subset: `users`, `roles`, `permissions`, `role_permissions`, `user_roles`. Confirmed: individual login; four roles (Admin, Student, Project Manager, Team Leader); confirmed permission scope. Conditional `user_roles` + `role_permissions`; `role_permissions` proposed. 

## Scope

Member-2 auth entities; external `members` (1:1 user profile) referenced not owned here. **Role model unresolved:** single-role `users.role_id→roles` **OR** multi-role `user_roles`; not assumed. **Permission list not invented;** sample `role_permissions` rows shown only in module doc. **Referential policy pending.** 

## Status
**PROPOSED diagram – pending Member-1 review + team approval.** `complete-erd` not modified. 

## Relevant database design details
- `users.user_id` PK; `email` UNIQUE; `password_hash` (hash-only); `account_status`; `created_at`,`updated_at`. 
- `roles.role_id` PK; `name` UNIQUE; confirmed names [proposed DB strings]. 
- `permissions.permission_id` PK; `name` UNIQUE. 
- `role_permissions` + `user_roles` + no-dup UNIQUE. 
- Role→permission M:N; user→role M:N conditional. 

```mermaid
erDiagram
    users ||--o{ user_roles : "assigned"
    roles ||--o{ user_roles : "includes"
    roles ||--o{ role_permissions : "granted"
    permissions ||--o{ role_permissions : "granted_to"
    users ||--o| members : "has profile"

    users {
        integer user_id PK
        varchar name
        varchar email UK
        varchar password_hash
        varchar account_status
        timestamptz created_at
        timestamptz updated_at
    }

    roles {
        integer role_id PK
        varchar name UK
        text description
    }

    permissions {
        integer permission_id PK
        varchar name UK
        text description
        varchar module
    }

    user_roles {
        integer user_role_id PK
        integer user_id FK
        integer role_id FK
        timestamptz created_at
    }

    role_permissions {
        integer role_permission_id PK
        integer role_id FK
        integer permission_id FK
        timestamptz created_at
    }
```

**Uniqueness:** `user_roles (user_id, role_id)`; `role_permissions (role_id, permission_id)`. **Alternative:** `users.role_id→roles.role_id`, drop `user_roles`. **`members`** in member-erd. 

## Confirmed
Roles named; individual login; confirmed role permissions in `modules/authentication.md`. **Not confirmed:** multi-role; permission set; exact DB names. 

## Pending decisions
- [ ] canonical DB role strings; single vs multi-role; `user_roles`; `role_permissions`; permission set + mapping; `account_status`; `updated_at`; email normalization; `members` link; referential actions; Member-1 PK approval; render + review. 
