# Team Algebra - Club Tracking System: Database

## Project overview

This `database/` folder contains the database architecture, documentation, diagrams, module designs, Prisma setup, and SQL scripts for the **Team Algebra - Club Tracking System**. It is part of the main repository alongside `frontend/` and `backend/`, and work here must not modify those folders.

**Current status:** structure and starter documentation only. No final schema, no ERD approval, no migrations, no seeded data.

**Database team:** 4 members. **Member 1 - Database Team Leader** reviews and integrates the work of the other three database members.

## Database technology

- **PostgreSQL** - relational database.

## ORM

- **Prisma ORM** - schema in `prisma/schema.prisma`, migrations in `prisma/migrations/`, seed in `prisma/seed.ts`.
- `prisma/schema.prisma` is currently a **TODO stub**; the integrated schema will be developed after ERD approval.
- The central `schema.prisma` and migration history are maintained by **Member 1**; members 2-4 prepare module documentation and Prisma-compatible model definitions for integration, but do not independently replace the central schema or generate competing migration histories.

## Folder structure

```text
database/
|
+-- database-docs/
|   +-- phase1/
|   |   +-- requirements.md
|   |   +-- business_rules.md
|   |   +-- functional_requirements.md
|   |   +-- system_users.md
|   |   +-- scope.md
|   |   +-- phase1_summary.md
|   |
|   +-- phase2/
|   |   +-- entity_identification.md
|   |   +-- attribute_identification.md
|   |   +-- primary_key_identification.md
|   |   +-- foreign_key_identification.md
|   |   +-- relationship_identification.md
|   |   +-- cardinality_participation.md
|   |   +-- unique_constraint_identification.md
|   |   +-- business_rules_constraint_mapping.md
|   |
|   +-- relationships.md
|   +-- table-documentation.md
|   +-- indexing-strategy.md
|
+-- database-diagrams/
|   +-- complete-erd.md
|   +-- authentication-erd.md
|   +-- member-erd.md
|   +-- project-erd.md
|   +-- task-erd.md
|   +-- progress-erd.md
|   +-- attendance-erd.md
|   +-- activities-erd.md
|
+-- modules/
|   +-- authentication.md
|   +-- members.md
|   +-- projects.md
|   +-- teams.md
|   +-- tasks.md
|   +-- progress.md
|   +-- submissions.md
|   +-- attendance.md
|   +-- leave-management.md
|   +-- meetings.md
|   +-- documents.md
|   +-- communication.md
|   +-- supporting-modules.md
|
+-- prisma/
|   +-- schema.prisma
|   +-- seed.ts
|   +-- migrations/          (empty; no migrations generated)
|
+-- database-scripts/
|   +-- sample-data.sql
|   +-- test-queries.sql
|
+-- .env.example
+-- README.md
```

## Purpose of each major folder

- **`database-docs/`** - database documentation.
  - **`phase1/`** - Phase 1 outputs: requirements, business rules, functional requirements, system users, scope, Phase 1 summary.
  - **`phase2/`** - Phase 2 outputs: entity, attribute, key, relationship, cardinality, uniqueness identification and business-rule to constraint mapping.
  - **`relationships.md`** - cross-entity relationship documentation.
  - **`table-documentation.md`** - per-table reference documentation (to be completed after schema approval).
  - **`indexing-strategy.md`** - PostgreSQL indexing strategy (to be finalized after schema approval; no indexes created yet).
- **`database-diagrams/`** - ER diagrams as Markdown. Currently **placeholders**; no diagram has been designed or approved. When diagrams are added, use **Mermaid ER diagram syntax** (`erDiagram`) where appropriate. Includes module ERDs (authentication, member, project, task, progress, attendance, activities) integrated by Member 1 into `complete-erd.md`.
- **`modules/`** - per-module database design documentation (authentication, members, projects, teams, tasks, progress, submissions, attendance, leave management, meetings, documents, communication, supporting modules).
- **`prisma/`** - Prisma setup: `schema.prisma`, `seed.ts`, and empty `migrations/`. No migrations are generated in this phase.
- **`database-scripts/`** - SQL scripts: `sample-data.sql`, `test-queries.sql` (currently TODO stubs; nothing destructive; not executed).
- **`.env.example`** - environment template with **placeholder credentials only**. Copy to a local `.env` and fill real values locally; never commit `.env` or real secrets.

## Database development phases

Official nine-phase working order. Unconfirmed items stay **pending confirmation**; current status noted per phase.

- **Phase 1 - Requirement analysis:** All four members. Folder `database-docs/phase1/`. *Starter templates; confirmed rules recorded; not formally approved.*
- **Phase 2 - Entity identification:** All four members. Folder `database-docs/phase2/`. *Starter templates; not finalized.*
- **Phase 3 - Individual module ER diagrams:** Each member. Folder `database-diagrams/`. *Placeholders; not designed.*
- **Phase 4 - Complete ER diagram integration:** Member 1. `database-diagrams/complete-erd.md`. *Placeholder; not started.*
- **Phase 5 - Module model development:** Members 2, 3 and 4. Members prepare Prisma-compatible model definitions in module docs. *Pending; nothing generated.*
- **Phase 6 - Schema integration:** Member 1. Central `prisma/schema.prisma`. **After ER diagrams and requirements are reviewed and approved.** *Not started.*
- **Phase 7 - Prisma migrations:** Member 1 with the team. `prisma/migrations/`. *Not started; none generated.*
- **Phase 8 - Database testing:** All four members. `database-scripts/test-queries.sql`, test scenarios in module docs. *Not started.*
- **Phase 9 - Final documentation:** Member 1 with the team. Table docs, indexing, README. *Not started.*

No `prisma migrate`, `prisma db push`, `prisma db seed`, `prisma db reset`, or other destructive database operations are part of the current task. No final database models are generated until ER diagrams and requirements are reviewed and approved.

## Team member responsibilities

**Team Algebra - Club Tracking System. Database team: 4 members.**

- **Member 1 - Database Team Leader** (official branch `database-lead`): Database Architecture, ER Diagram Design, Database Documentation, and Integration; reviews other members' work; maintains central `prisma/schema.prisma` and migration history; integrates members 2-4 models; checks foreign keys/relationships; resolves duplicate/conflicting models; naming conventions; normalization; indexing; constraints; Prisma migrations; relationship testing; PR reviews.
  - Assigned: `database-docs/phase1/`, `database-docs/phase2/`, `database-docs/relationships.md`, `database-docs/table-documentation.md`, `database-docs/indexing-strategy.md`, `database-diagrams/complete-erd.md`, `prisma/schema.prisma`, `prisma/seed.ts`, `prisma/migrations/`.
- **Member 2 - Authentication and Member Management** (official branch `database-users-auth`): Users, Roles, Permissions and Member Profiles. Assigned: `modules/authentication.md`, `modules/members.md`, `database-diagrams/authentication-erd.md`, `database-diagrams/member-erd.md`.
- **Member 3 - Project, Team, Task and Progress Management** (official branch `database-projects-tasks`): Core Club Work Tracking. Assigned: `modules/projects.md`, `modules/teams.md`, `modules/tasks.md`, `modules/progress.md`, `modules/submissions.md`, `database-diagrams/project-erd.md`, `database-diagrams/task-erd.md`, `database-diagrams/progress-erd.md`.
- **Member 4 - Attendance and Club Activity Management** (official branch `database-club-activities`): Attendance, Leave, Meetings and Supporting Modules. Assigned: `modules/attendance.md`, `modules/leave-management.md`, `modules/meetings.md`, `modules/documents.md`, `modules/communication.md`, `modules/supporting-modules.md`, `database-diagrams/attendance-erd.md`, `database-diagrams/activities-erd.md`.
- **Frontend:** owns `frontend/` (not modified by database work).
- **Backend:** owns `backend/` (not modified by database work).

Per-module member work should include (mark pending until completed): entity identification, attribute identification, data types, primary keys, foreign keys, relationships, cardinality, nullable/non-nullable fields, unique constraints, business rules, module ER diagram, Prisma-compatible model definitions, sample records, test scenarios.

## Git collaboration guidelines

- Work inside `database/` only for database tasks; **do not modify `frontend/`, `backend/`, root `README.md`, or root `.gitignore`.**
- Use the official branch allocation (Member 1 `database-lead`, Member 2 `database-users-auth`, Member 3 `database-projects-tasks`, Member 4 `database-club-activities`). Coordinate branch naming with the team; do not silently rename existing branches.
- Keep changes small and reviewable; open pull requests for review before merging; **Member 1 reviews** member contributions.
- **Never commit secrets:** no real `.env`, credentials, keys, or tokens. Commit only `.env.example` with placeholder values.
- **Do not create another Git repository** or nested `.git` inside `database/`.
- **Only Member 1 replaces/updates central `schema.prisma`;** members 2-4 submit model definitions for integration, not competing schemas or migration histories.
- **Do not commit generated migrations** until schema is approved and migrations are explicitly requested; `prisma/migrations/` stays empty in this phase.
- **Do not run** `prisma migrate`, `prisma db push`, `prisma db seed`, `prisma db reset`, SQL drops/truncates, or any destructive database operation without explicit approval.
- Preserve existing approved documentation; do not delete, rename, or overwrite files without explicit instruction.
- Update relevant documentation in the same PR as design changes.
- Commit messages should be clear (e.g., `docs(database): add Phase 1 business rules`, `feat(database): add approved Prisma schema`).
