# Team Algebra - Club Tracking System: All Files Merged

> Generated consolidation of every file under `database/`.
> Original files are unchanged. File path is shown before each section.

## Table of contents

- [README.md](#readmemd)
- [.env.example](#envexample)
- [database-docs/phase1/business_rules.md](#database-docsphase1businessrulesmd)
- [database-docs/phase1/functional_requirements.md](#database-docsphase1functionalrequirementsmd)
- [database-docs/phase1/phase1_summary.md](#database-docsphase1phase1summarymd)
- [database-docs/phase1/requirements.md](#database-docsphase1requirementsmd)
- [database-docs/phase1/scope.md](#database-docsphase1scopemd)
- [database-docs/phase1/system_users.md](#database-docsphase1systemusersmd)
- [database-docs/phase2/attribute_identification.md](#database-docsphase2attributeidentificationmd)
- [database-docs/phase2/business_rules_constraint_mapping.md](#database-docsphase2businessrulesconstraintmappingmd)
- [database-docs/phase2/cardinality_participation.md](#database-docsphase2cardinalityparticipationmd)
- [database-docs/phase2/entity_identification.md](#database-docsphase2entityidentificationmd)
- [database-docs/phase2/foreign_key_identification.md](#database-docsphase2foreignkeyidentificationmd)
- [database-docs/phase2/primary_key_identification.md](#database-docsphase2primarykeyidentificationmd)
- [database-docs/phase2/relationship_identification.md](#database-docsphase2relationshipidentificationmd)
- [database-docs/phase2/unique_constraint_identification.md](#database-docsphase2uniqueconstraintidentificationmd)
- [database-docs/indexing-strategy.md](#database-docsindexing-strategymd)
- [database-docs/member1_architecture_review.md](#database-docsmember1architecturereviewmd)
- [database-docs/member1_audit_report.md](#database-docsmember1auditreportmd)
- [database-docs/member1_decision_register.md](#database-docsmember1decisionregistermd)
- [database-docs/relationships.md](#database-docsrelationshipsmd)
- [database-docs/table-documentation.md](#database-docstable-documentationmd)
- [database-diagrams/activities-erd.md](#database-diagramsactivities-erdmd)
- [database-diagrams/attendance-erd.md](#database-diagramsattendance-erdmd)
- [database-diagrams/authentication-erd.md](#database-diagramsauthentication-erdmd)
- [database-diagrams/complete-erd.md](#database-diagramscomplete-erdmd)
- [database-diagrams/member-erd.md](#database-diagramsmember-erdmd)
- [database-diagrams/progress-erd.md](#database-diagramsprogress-erdmd)
- [database-diagrams/project-erd.md](#database-diagramsproject-erdmd)
- [database-diagrams/task-erd.md](#database-diagramstask-erdmd)
- [modules/attendance.md](#modulesattendancemd)
- [modules/authentication.md](#modulesauthenticationmd)
- [modules/communication.md](#modulescommunicationmd)
- [modules/documents.md](#modulesdocumentsmd)
- [modules/leave-management.md](#modulesleave-managementmd)
- [modules/meetings.md](#modulesmeetingsmd)
- [modules/member2-prisma-proposal.prisma](#modulesmember2-prisma-proposalprisma)
- [modules/member3-prisma-proposal.prisma](#modulesmember3-prisma-proposalprisma)
- [modules/members.md](#modulesmembersmd)
- [modules/progress.md](#modulesprogressmd)
- [modules/projects.md](#modulesprojectsmd)
- [modules/submissions.md](#modulessubmissionsmd)
- [modules/supporting-modules.md](#modulessupporting-modulesmd)
- [modules/tasks.md](#modulestasksmd)
- [modules/teams.md](#modulesteamsmd)
- [prisma/schema.prisma](#prismaschemaprisma)
- [prisma/seed.ts](#prismaseedts)
- [database-scripts/create-member4-test-database.sql](#database-scriptscreate-member4-test-databasesql)
- [database-scripts/member4-tables.sql](#database-scriptsmember4-tablessql)
- [database-scripts/member4-test-parents.sql](#database-scriptsmember4-test-parentssql)
- [database-scripts/member4-test-setup.sql](#database-scriptsmember4-test-setupsql)
- [database-scripts/sample-data.sql](#database-scriptssample-datasql)
- [database-scripts/test-queries.sql](#database-scriptstest-queriessql)

---

## README.md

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

---

## .env.example

```dotenv
# Team Algebra - Club Tracking System
# PostgreSQL + Prisma environment template.
# Placeholder values only - NO real credentials or secrets.
# Copy to a local `.env` and fill in real values locally; never commit `.env`.

# PostgreSQL connection string (placeholder credentials only):
DATABASE_URL="postgresql://USERNAME:PASSWORD@localhost:5432/DATABASE_NAME?schema=public"

# Optional examples (placeholders only):
# DIRECT_URL="postgresql://USERNAME:PASSWORD@localhost:5432/DATABASE_NAME?schema=public"
# POSTGRES_USER="USERNAME"
# POSTGRES_PASSWORD="PASSWORD"
# POSTGRES_DB="DATABASE_NAME"
# POSTGRES_HOST="localhost"
# POSTGRES_PORT="5432"
``````

---

## database-docs/phase1/business_rules.md

# Phase 1 Business Rules

> **Status:** Starter template. Only the rules listed as **Confirmed** are established; nothing else has been added. Phase 1 output not yet formally approved.

## Purpose

Record the business rules that constrain the Club Tracking System database design. These rules feed Phase 2 constraint identification (see `database-docs/phase2/business_rules_constraint_mapping.md`).

## Scope

- Only rules confirmed for this project are listed.
- **No additional business rules are invented.** Undecided items are marked **Pending confirmation**.
- Rule-to-constraint mapping is produced in Phase 2.

## Relevant database design details

### Confirmed business rules

1. **BR-01** Every student has an individual login account.
2. **BR-02** Each student belongs to only one team.
3. **BR-03** Each team has Frontend, Backend, and Database sections.
4. **BR-04** Each student belongs to one section within their team.
5. **BR-05** Admin and Project Manager can create projects.
6. **BR-06** Project Manager and Team Leader can create and assign tasks.
7. **BR-07** Each task is assigned to one student.
8. **BR-08** A student can work on only one project at a time.
9. **BR-09** A student can have multiple tasks within their project.
10. **BR-10** Students submit daily work updates.
11. **BR-11** Only one daily work update is allowed per student per task per day.
12. **BR-12** Daily work updates cannot be edited after submission.
13. **BR-13** Admin, Project Manager, and Team Leader can review and approve completed tasks.
14. **BR-14** Only Admin can view all students' daily progress.
15. **BR-15** Project Manager can view projects they manage and their progress.
16. **BR-16** Team Leader can view students in their own team across all sections.
17. **BR-17** Students can view only their own progress.
18. **BR-18** Students can upload project-related documents.

### Constraint translation notes (pending validation in Phase 2)

- BR-01 → individual login per student; unique login identifier (exact column pending).
- BR-02 → at most one team per student (foreign key to team; cardinality pending confirmation).
- BR-03 → each team has exactly three sections named Frontend, Backend, Database (enforcement mechanism pending).
- BR-04 → exactly one section per student within their team (pending confirmation of reference model).
- BR-05 / BR-06 → role-based creation permissions (application-level checks pending).
- BR-07 → each task references exactly one assigned student.
- BR-08 → a student is on at most one active project at a time ("at a time" semantics pending confirmation).
- BR-09 → no limit on number of tasks per student within a project.
- BR-10 / BR-11 / BR-12 → daily work update rules; unique constraint per student + task + day (exact day column pending); immutability after submission (enforcement pending).
- BR-13 → role-based review/approval permissions; approval state model pending confirmation.
- BR-14 – BR-17 → progress visibility rules; enforcement pending.
- BR-18 → students can upload project-related documents; storage model pending confirmation.

## Pending decisions

- [ ] Confirm whether rule numbering/prefixes (BR-xx) are adopted project-wide.
- [ ] Confirm enforcement layer for each rule (database constraint vs. application logic).
- [ ] Confirm any additional business rules in later review — **do not add rules here without confirmation**.
- [ ] Business rules for attendance, leave management, meetings, communication, and supporting modules — pending confirmation.

---

## database-docs/phase1/functional_requirements.md

# Phase 1 Functional Requirements

> **Status:** Starter template. Only confirmed behaviors are listed; everything else is pending. Phase 1 output not yet formally approved.

## Purpose

Describe what the system must do from a database perspective — which data must be stored, created, updated, and queried — to support Phase 2 design and later Prisma schema integration.

## Scope

- Functional requirements relevant to the **database layer** of the Club Tracking System.
- Confirmed behaviors come from the confirmed project rules; no additional requirements are invented.

## Relevant database design details

### Confirmed functional requirements

#### Authentication & accounts
- **FR-01** Every student has an individual login account; login credentials must be stored per student (exact auth model pending).

#### Roles & access control
- **FR-02** Roles include Admin, Project Manager, Team Leader, and Student (see `system_users.md`); role storage pending confirmation.
- **FR-03** Admin can create projects; Project Manager can create projects.
- **FR-04** Project Manager can create and assign tasks; Team Leader can create and assign tasks.
- **FR-05** Admin, Project Manager, and Team Leader can review and approve completed tasks.
- **FR-06** Only Admin can view all students' daily progress.
- **FR-07** Project Manager can view projects they manage and their progress.
- **FR-08** Team Leader can view students in their own team across all sections.
- **FR-09** Students can view only their own progress.

#### Teams, sections & membership
- **FR-10** Store teams; each team has Frontend, Backend, and Database sections.
- **FR-11** Store student membership: each student belongs to exactly one team and one section within that team.

#### Projects & tasks
- **FR-12** Store projects; a student can work on only one project at a time.
- **FR-13** Store tasks; each task is assigned to exactly one student; a student can have multiple tasks within their project.
- **FR-14** Support task review/approval status transitions for completed tasks (state model pending confirmation).

#### Daily work updates (progress / submissions)
- **FR-15** Students submit daily work updates.
- **FR-16** Only one daily work update per student per task per day.
- **FR-17** Daily work updates cannot be edited after submission.

#### Documents
- **FR-18** Students can upload project-related documents (storage model pending confirmation).

### Non-goals for now
- No final Prisma schema is written in Phase 1.
- No migrations are generated in Phase 1.

## Pending decisions

- [ ] Non-functional requirements (performance, concurrency, auditing, backups) — pending confirmation.
- [ ] Exact data fields for each entity — to be finalized in Phase 2 attribute identification.
- [ ] Functional requirements for attendance, leave management, meetings, communication, supporting modules — pending confirmation.
- [ ] Approval workflow details for completed tasks (states, who sets them, timestamps) — pending confirmation.
- [ ] Document types, file storage location, and size limits — pending confirmation.

---

## database-docs/phase1/phase1_summary.md

# Phase 1 Summary

> **Status:** Starter template. Phase 1 is **not complete**; summary reflects current confirmed inputs only.

## Purpose

Summarize Phase 1 outputs (requirements, business rules, functional requirements, system users, scope) and hand off to Phase 2 entity/relationship design.

## Scope

- Summary of Phase 1 documentation in `database-docs/phase1/`.
- Lists confirmed items, open questions, and handoff notes.

## Relevant database design details

### Current status
- Phase 1 documents created as starter templates; only project-confirmed rules are recorded.
- No schema, ERD, or migrations created yet.

### Confirmed inputs (summary)
- **Technology:** PostgreSQL + Prisma ORM.
- **Users/roles:** Admin, Project Manager, Team Leader, Student; every student has an individual login account.
- **Teams:** one team per student; each team has Frontend, Backend, Database sections; one section per student.
- **Projects:** created by Admin and Project Manager; a student works on only one project at a time.
- **Tasks:** created and assigned by Project Manager and Team Leader; one student per task; multiple tasks per student; review/approval by Admin, Project Manager, Team Leader.
- **Daily work updates:** submitted by students; one per student per task per day; cannot be edited after submission.
- **Progress visibility:** Admin sees all; Project Manager sees managed projects + progress; Team Leader sees own-team students across sections; Student sees own progress only.
- **Documents:** students can upload project-related documents.

### Open questions carried to Phase 2
- Entity list, attributes, keys, relationships, cardinality, uniqueness — to be identified in Phase 2.
- Constraint mapping from confirmed rules — to be produced in `phase2/business_rules_constraint_mapping.md`.
- Anything not explicitly confirmed is **pending confirmation**.

## Pending decisions

- [ ] Formal approval of Phase 1 documents.
- [ ] Completion of Phase 2 outputs.
- [ ] Resolution of open questions listed in each Phase 1 document.
- [ ] Confirmation of scope for attendance, leave management, meetings, communication, and supporting modules.

---

## database-docs/phase1/requirements.md

# Phase 1 Requirements

> **Status:** Starter template — Phase 1 output not yet completed or formally approved.

## Purpose

Capture the requirements for the **Team Algebra – Club Tracking System** database so that Phase 2 (entity/relationship design), ERD review, and the Prisma schema can build on an agreed foundation. This document belongs to Phase 1 of the database development process.

## Scope

- Database-related requirements for the Club Tracking System.
- Confirmed project rules are listed as **Confirmed requirements** below; everything else is marked **Pending confirmation**.
- This document does not define the final schema; schema work starts only after ERD approval.

### Confirmed requirements

The following rules are confirmed for this project:

1. Every student has an individual login account.
2. Each student belongs to only one team.
3. Each team has Frontend, Backend, and Database sections.
4. Each student belongs to one section within their team.
5. Admin and Project Manager can create projects.
6. Project Manager and Team Leader can create and assign tasks.
7. Each task is assigned to one student.
8. A student can work on only one project at a time.
9. A student can have multiple tasks within their project.
10. Students submit daily work updates.
11. Only one daily work update is allowed per student per task per day.
12. Daily work updates cannot be edited after submission.
13. Admin, Project Manager, and Team Leader can review and approve completed tasks.
14. Only Admin can view all students' daily progress.
15. Project Manager can view projects they manage and their progress.
16. Team Leader can view students in their own team across all sections.
17. Students can view only their own progress.
18. Students can upload project-related documents.

## Relevant database design details

- Target technology: **PostgreSQL**. ORM: **Prisma**.
- Confirmed requirements above translate into entity, relationship, uniqueness, and access-control constraints in Phase 2; see `database-docs/phase2/`.
- Access-control requirements (who can create/view/approve what) need to be reflected in role modeling and application-level checks; exact database enforcement mechanism is pending.

## Pending decisions

- [ ] Full functional and non-functional requirement list (see `functional_requirements.md`).
- [ ] Roles beyond Admin, Project Manager, Team Leader, and Student — pending confirmation.
- [ ] Whether access-control rules are enforced at the application layer, database layer, or both.
- [ ] Non-functional requirements (performance, auditing, backup, retention) — pending confirmation.
- [ ] Requirements for attendance, leave management, meetings, communication, and supporting modules — pending confirmation (not covered by confirmed rules).

---

## database-docs/phase1/scope.md

# Phase 1 Scope

> **Status:** Starter template. Scope boundaries are partially confirmed; remaining items pending confirmation.

## Purpose

Define what is in scope and out of scope for Phase 1 database requirements and overall database design for the Club Tracking System.

## Scope

- **In scope (this task):** organizing the `database/` folder structure and starter documentation; not schema implementation.
- **Confirmed boundaries** from project rules are listed under Relevant database design details.

## Relevant database design details

### In scope (confirmed for this project)
- Individual student login accounts.
- Teams and sections (Frontend, Backend, Database sections per team; one team + one section per student).
- Projects and project assignment (one project per student at a time).
- Tasks and task assignment (one task → one student; multiple tasks per student; creation/assignment by Project Manager and Team Leader; projects created by Admin and Project Manager).
- Daily work updates (one per student per task per day; no editing after submission).
- Task review/approval by Admin, Project Manager, Team Leader.
- Progress visibility rules for Admin, Project Manager, Team Leader, Student.
- Student upload of project-related documents.
- Modules scaffolded in `database/modules/` (attendance, leave management, meetings, communication, supporting modules) — **content pending confirmation**.

### Confirmed out of scope for this task
- Writing the final Prisma schema (`schema.prisma` stays a TODO stub until ERD approval).
- Generating Prisma migrations; running `prisma migrate`, `prisma db seed`, `prisma db push`, resets, or any destructive database operations.
- Modifying `frontend/` or `backend/`.
- Creating real `.env` files or real credentials.
- Inventing business rules, schema fields, or ER diagrams.

## Pending decisions

- [ ] Full in-scope module list (attendance/leave/meetings/communication/supporting details).
- [ ] Out-of-scope items to be confirmed with the team.
- [ ] Integration approach with `backend/` (Prisma client location, schema ownership) — pending.
- [ ] Data retention, archival, auditing scope — pending confirmation.

---

## database-docs/phase1/system_users.md

# Phase 1 System Users

> **Status:** Starter template. Only confirmed roles are listed; additional roles and permission details are pending confirmation.

## Purpose

Identify the system users and roles that must be represented in the database and reflected in access-control rules for the Club Tracking System.

## Scope

- Users/roles relevant to database access rules.
- Confirmed facts only; **no additional roles or permissions are invented**.

## Relevant database design details

### Confirmed system users

| Role | Confirmed facts from project rules |
|------|------------------------------------|
| **Admin** | Can create projects; can review and approve completed tasks; can view all students' daily progress. |
| **Project Manager** | Can create projects; can create and assign tasks; can review and approve completed tasks; can view projects they manage and their progress. |
| **Team Leader** | Can create and assign tasks; can review and approve completed tasks; can view students in their own team across all sections. |
| **Student** | Every student has an individual login account; belongs to only one team; belongs to one section within their team; can work on only one project at a time; can have multiple tasks within their project; submits daily work updates; can view only their own progress; can upload project-related documents. |

### Notes
- Students are individuals with individual login accounts (not shared accounts).
- Team Leader scope is limited to their own team across all three sections (Frontend, Backend, Database).
- Project Manager visibility is limited to projects they manage.
- Whether Admin/Project Manager/Team Leader are also students is **pending confirmation**.
- Exact role-name strings in the database are **pending confirmation**.

## Pending decisions

- [ ] Confirm whether any roles exist beyond Admin, Project Manager, Team Leader, Student.
- [ ] Confirm role naming conventions and storage (role table vs. enum).
- [ ] Confirm permission granularity and enforcement layer.
- [ ] Confirm user profile fields (name, email, etc.) — pending.
- [ ] Confirm Team Leader assignment model (team-level role vs. separate entity).
- [ ] Confirm Project Manager assignment model (per-project assignment entity).

---

## database-docs/phase2/attribute_identification.md

# Phase 2 Attribute Identification

> **Status:** Starter template. No final attribute list; confirmed facts only, rest pending.

## Purpose

Identify attributes (fields/columns) for each entity, including required vs. optional and data-type considerations, for later Prisma schema integration. Schema fields are **not invented** here.

## Scope

- Attributes relevant to confirmed entities and rules.
- Only attributes implied by confirmed project rules are listed; everything else pending.

## Relevant database design details

### Confirmed attribute facts
- Student has an individual login (a login identifier exists; exact field pending).
- Each student belongs to one team and one section.
- Section values include Frontend, Backend, Database (names confirmed; storage pending).
- Each task is assigned to one student.
- Daily work update records: student, task, day, submission content (exact fields pending); uniqueness per student + task + day; cannot be edited after submission.
- Project creation requires knowing who created it (pending field modeling).
- Task assignment + review/approval implies references to assigned student and reviewer (pending field modeling).

### Conventions under consideration (pending — not decided)
- Primary key strategy (UUID vs. auto-increment integer) — see `primary_key_identification.md`.
- Timestamps (`created_at`, `updated_at`) — pending.
- Soft delete vs. hard delete — pending.
- Data types mapped to PostgreSQL/Prisma — pending.

## Pending decisions

- [ ] Final per-entity attribute lists.
- [ ] Required vs. optional (nullable) fields.
- [ ] Data types (PostgreSQL + Prisma mapping).
- [ ] Login identifier choice (email vs. username) — pending confirmation.
- [ ] Timestamp/audit fields — pending.
- [ ] Attributes for unconfirmed modules (attendance, leave, meetings, communication, documents, supporting) — pending confirmation.

---

## database-docs/phase2/business_rules_constraint_mapping.md

# Phase 2 Business Rules → Constraint Mapping

> **Status:** Starter template. Mapping is **proposed, not approved**. No constraints are applied to any schema yet.

## Purpose

Map each confirmed business rule (`phase1/business_rules.md`, BR-01…BR-18) to its intended database/ORM constraint type so it can later be encoded in PostgreSQL and Prisma. Nothing is invented; enforcement layers are pending.

## Scope

- Confirmed rules only.
- Constraint types: NOT NULL, UNIQUE, PRIMARY KEY, FOREIGN KEY, CHECK, composite UNIQUE, immutability (application-level), access control (application-level).
- Final mechanism pending; exact columns pending.

## Relevant database design details

| Rule | Constraint type (intended) | Enforcement layer (pending) | Notes |
|------|----------------------------|------------------------------|-------|
| BR-01 individual login per student | UNIQUE on login identifier; NOT NULL | Database + application | Exact login column pending |
| BR-02 one team per student | FOREIGN KEY student→team; structural single reference; NOT NULL | Database | Cardinality pending |
| BR-03 team has Frontend/Backend/Database sections | Section model + at most one per (team, name); exactly three per team | Database + application | Mechanism pending |
| BR-04 one section per student in team | FOREIGN KEY student→section; section belongs to student's team | Database + application | Pending modeling |
| BR-05 projects created by Admin / Project Manager | Access control + creator reference | Application (+ DB record) | Pending |
| BR-06 tasks created/assigned by Project Manager / Team Leader | Access control | Application | Pending |
| BR-07 each task assigned to one student | FOREIGN KEY task→student; NOT NULL | Database | Pending |
| BR-08 one project per student at a time | CHECK / application rule | Application + pending DB approach | "At a time" semantics pending |
| BR-09 multiple tasks per student | No limit constraint | — | Pending modeling |
| BR-10 students submit daily work updates | NOT NULL references; submission timestamp | Database + application | Pending |
| BR-11 one daily update per student per task per day | composite UNIQUE (student, task, day) | Database | Exact day column pending |
| BR-12 daily updates cannot be edited after submission | Immutability | Application + pending DB trigger | Pending |
| BR-13 review/approve by Admin / Project Manager / Team Leader | Access control + approval state | Application + DB state | Pending |
| BR-14 only Admin sees all daily progress | Access control | Application | Pending |
| BR-15 Project Manager sees managed projects + progress | Access control scoped to managed projects | Application | Pending |
| BR-16 Team Leader sees own-team students across sections | Access control scoped to team | Application | Pending |
| BR-17 students see only own progress | Access control scoped to self | Application | Pending |
| BR-18 students can upload project-related documents | FOREIGN KEY document→student/project; storage model | Application + DB references | Pending |

## Pending decisions

- [ ] Finalize enforcement layer per rule.
- [ ] Finalize exact constraint columns and names.
- [ ] Confirm whether immutability of daily updates is enforced via database triggers/rules or application logic only.
- [ ] Confirm access-control enforcement in Prisma + backend vs. database-level policies (e.g., row-level security) — pending; nothing decided.

---

## database-docs/phase2/cardinality_participation.md

# Phase 2 Cardinality & Participation

> **Status:** Starter template. Only cardinalities explicitly implied by confirmed rules are listed; rest pending.

## Purpose

Document cardinality (one-to-one / one-to-many / many-to-many) and participation (mandatory vs. optional) for relationships, to guide ERD design and constraints. Nothing is invented.

## Scope

- Cardinality/participation per relationship.
- Confirmed items from project rules; pending items marked.

## Relevant database design details

### Confirmed cardinality
| Relationship | Cardinality | Notes |
|--------------|-------------|-------|
| Student → Team | Many-to-one (each student exactly one team) | Participation: mandatory for student; team side pending (a team may have zero or more students — pending) |
| Team → Section | One-to-many (each team has 3 sections: Frontend, Backend, Database) | Exactly three sections per team per rule; enforcement pending |
| Student → Section | Many-to-one (each student one section in own team) | Mandatory for student |
| Task → Student | Many-to-one (each task one assigned student; student many tasks) | Mandatory for task |
| Student → Project | Many-to-one at any time (one project per student at a time; multiple students per project pending) | "At a time" semantics pending confirmation |
| Task → Project | Many-to-one | Pending confirmation |
| Student → DailyWorkUpdate | One-to-many (one update per student per task per day) | Mandatory uniqueness per (student, task, day) |
| DailyWorkUpdate → Task | Many-to-one | Mandatory |
| Task review → Task | One-to-many (multiple reviews possible; exact model pending) | Pending confirmation |
| Student → Document | One-to-many | Pending confirmation |
| Project Manager → Project | Many-to-many or one-to-many (manages projects; sees managed projects) | Pending confirmation |
| Team Leader → Team | Pending confirmation | Scope is own team |

## Pending decisions

- [ ] Confirm mandatory vs. optional participation for every relationship.
- [ ] Confirm "one project at a time" semantics and whether project assignment is a separate entity.
- [ ] Confirm whether a team can have zero students; whether sections must always exist.
- [ ] Confirm review/approval cardinality.
- [ ] Confirm any many-to-many relationships (e.g., Project Manager ↔ Project).

---

## database-docs/phase2/entity_identification.md

# Phase 2 Entity Identification

> **Status:** Starter template. Entity list is **not finalized**; candidates below are pending confirmation. No ER diagram has been approved.

## Purpose

Identify the entities (tables) required for the Club Tracking System database, starting from confirmed project rules, and record which are confirmed vs. candidates vs. pending.

## Scope

- Entities relevant to the Club Tracking System database.
- Confirmed facts only; candidates are explicitly marked and require review.
- Final entity list depends on ERD review (`database-diagrams/complete-erd.md`).

## Relevant database design details

### Confirmed facts from project rules
- Students have individual login accounts.
- Students belong to exactly one team; teams have Frontend, Backend, Database sections; each student belongs to one section in their team.
- Projects exist; a student works on only one project at a time.
- Tasks exist; each task is assigned to one student; a student can have multiple tasks in their project.
- Daily work updates exist; one per student per task per day; immutable after submission.
- Task review/approval exists (Admin, Project Manager, Team Leader); approval data model pending.
- Project-related documents uploaded by students; document model pending.
- Roles: Admin, Project Manager, Team Leader, Student.

### Candidate entities (pending confirmation — not final)
| Candidate entity | Basis | Status |
|------------------|-------|--------|
| User / Student | Individual login accounts; students | Pending confirmation |
| Role | Admin / Project Manager / Team Leader / Student | Pending confirmation |
| Team | Students belong to one team | Pending confirmation |
| Section | Frontend / Backend / Database sections per team | Pending confirmation |
| Project | Projects created by Admin / Project Manager | Pending confirmation |
| Task | Tasks assigned to one student | Pending confirmation |
| DailyWorkUpdate / Submission | Daily work updates; one per student per task per day | Pending confirmation (naming + scope) |
| TaskReview / Approval | Review and approval of completed tasks | Pending confirmation |
| Document | Student-uploaded project-related documents | Pending confirmation |
| Attendance / Leave / Meeting / Communication / Supporting entities | Modules scaffolded but rules unconfirmed | Pending confirmation |

## Pending decisions

- [ ] Final entity list and naming conventions.
- [ ] Separate auth account entity vs. fields on Student/User.
- [ ] Whether Section is a fixed enum vs. a table.
- [ ] Distinction between progress and submissions modules.
- [ ] Entities for attendance, leave management, meetings, communication, supporting modules — pending confirmation.

---

## database-docs/phase2/foreign_key_identification.md

# Phase 2 Foreign Key Identification

> **Status:** Starter template. Foreign keys are **not finalized**; confirmed relationships are listed, exact columns pending.

## Purpose

Identify foreign keys required to enforce relationships between entities in PostgreSQL/Prisma. Confirmed relationships from project rules are recorded; nothing is invented.

## Scope

- Foreign key relationships between entities.
- Referential integrity expectations.
- Confirmed facts only; column names and cascade behavior pending.

## Relevant database design details

### Confirmed relationships that imply foreign keys (pending final modeling)
- Student → Team (each student belongs to only one team).
- Student → Section (each student belongs to one section within their team; section belongs to a team).
- Section → Team (each team has Frontend, Backend, Database sections).
- Task → Project (tasks belong to projects; pending confirmation).
- Task → assigned Student (each task is assigned to one student).
- DailyWorkUpdate → Student and DailyWorkUpdate → Task (daily updates reference a student and a task).
- Project → creator (Admin / Project Manager who created it; pending).
- Project Manager → managed Projects (Project Manager views projects they manage; assignment model pending).
- TaskReview/Approval → Task + reviewing user (Admin / Project Manager / Team Leader; pending).
- Document → Student + Document → Project (student-uploaded project-related documents; pending).
- Team Leader → Team (scope of team leader; model pending).
- Student → current Project (one project at a time; model pending — FK vs. separate assignment entity).

### Conventions under consideration (pending — not decided)
- Referential actions (`ON DELETE` / `ON UPDATE`, Prisma `onDelete`/`onUpdate`) — pending.
- Nullable vs. required foreign keys — pending.

## Pending decisions

- [ ] Final foreign key list with column names.
- [ ] Join/assignment entities vs. direct foreign keys.
- [ ] Cascade behavior — pending confirmation.
- [ ] Foreign keys for unconfirmed modules — pending confirmation.

---

## database-docs/phase2/primary_key_identification.md

# Phase 2 Primary Key Identification

> **Status:** Starter template. **Primary key strategy is not yet decided.** Nothing here is approved.

## Purpose

Identify the primary key for each entity once entities are finalized. Confirmed facts that constrain keys are recorded; key strategy remains open.

## Scope

- Primary key selection per entity.
- Confirmed uniqueness facts that interact with keys.
- No keys are invented; strategy is pending approval.

## Relevant database design details

### Confirmed constraints relevant to keys
- Individual login account per student implies a unique per-student identity (exact key/login column pending).
- One daily work update per student per task per day implies a composite uniqueness on (student, task, day) — but this is a **unique constraint**, not necessarily the primary key (see `unique_constraint_identification.md`).
- One team per student and one section per student constrain relationships, not necessarily key choice.

### Options under consideration (pending — not decided)
- **Surrogate keys:** auto-increment integer vs. UUID (Prisma `@default(autoincrement())` / `@default(uuid())` vs. `cuid`/`nanoid`) — pending.
- **Natural keys:** e.g., login identifier as key for students — pending.
- **Composite keys:** e.g., daily work update keyed by (student, task, day) — pending.

## Pending decisions

- [ ] Choose global primary key strategy.
- [ ] Per-entity key choice after entity finalization.
- [ ] Prisma `@id` mapping details.
- [ ] Whether composite unique constraints remain separate from `@id`.

---

## database-docs/phase2/relationship_identification.md

# Phase 2 Relationship Identification

> **Status:** Starter template. No ER diagram has been created or approved. Confirmed relationships are listed; everything else pending.

## Purpose

Identify relationships between entities for Phase 2 design and the later Mermaid ERD. Final relationships require ERD review.

## Scope

- Confirmed relationships from project rules.
- No invented relationships; unconfirmed items pending.
- Cardinality details go in `cardinality_participation.md`; key details in `foreign_key_identification.md`.

## Relevant database design details

### Confirmed relationships
- Student **belongs to** exactly one Team.
- Team **has** Frontend, Backend, and Database Sections.
- Student **belongs to** exactly one Section (within their team).
- Admin / Project Manager **can create** Projects.
- Project Manager **can create and assign** Tasks; Team Leader **can create and assign** Tasks.
- Task **is assigned to** exactly one Student.
- Student **works on** at most one Project at a time; can have multiple Tasks in that project.
- Student **submits** DailyWorkUpdates (one per student per task per day; immutable).
- Admin / Project Manager / Team Leader **can review and approve** completed Tasks.
- Student **can upload** project-related Documents.

### Unconfirmed relationship areas (pending)
- Project manager assignment to projects; team leader assignment model.
- Project → Team relationships.
- Task → Section or Task → Team relationships.
- Attendance, leave, meeting, communication, supporting-module relationships.

## Pending decisions

- [ ] Final relationship list with names.
- [ ] Relationship naming conventions.
- [ ] Confirmation of all pending relationship areas.
- [ ] ERD review sign-off (`database-diagrams/complete-erd.md`).

---

## database-docs/phase2/unique_constraint_identification.md

# Phase 2 Unique Constraint Identification

> **Status:** Starter template. Confirmed uniqueness requirements are listed; exact columns pending. No constraints are applied yet.

## Purpose

Identify uniqueness requirements that must be enforced (e.g., PostgreSQL `UNIQUE`, Prisma `@unique` / `@@unique`) in addition to primary keys. Nothing is invented.

## Scope

- Unique constraints on single or multiple columns.
- Confirmed uniqueness from project rules; pending details marked.

## Relevant database design details

### Confirmed uniqueness requirements
1. **Individual login account per student** → unique login identifier per user/student (exact column pending; e.g., unique login/email — not assumed).
2. **One daily work update per student per task per day** → composite uniqueness on (student, task, day) for daily work updates; exact day column name/type pending.
3. **One team per student** → enforced structurally by a single team reference; whether a separate membership table is used pending.
4. **One section per student** → single section reference; pending modeling.
5. **Each team has Frontend, Backend, Database sections** → at most one section per (team, section-name); pending modeling.

### Under consideration (pending — not decided)
- Unique team names; unique section names per team; unique project names; unique document names per project — **not confirmed**; pending.

## Pending decisions

- [ ] Exact unique column lists.
- [ ] Composite unique key naming.
- [ ] Null handling in unique constraints (PostgreSQL NULL semantics).
- [ ] Confirm any additional uniqueness not implied by confirmed rules — **do not add without confirmation**.

---

## database-docs/indexing-strategy.md

# Indexing Strategy

> **Status:** Starter template. **No indexes have been created.** Strategy pending; nothing applied to any database.

## Purpose

Document the indexing strategy for PostgreSQL tables once the schema is approved. Confirmed rules imply certain lookup patterns, but no indexes are created in this phase.

## Scope

- Primary key / unique indexes (created automatically by PostgreSQL/Prisma for PK/UNIQUE — pending confirmation of exact schema).
- Additional secondary indexes for query patterns.
- No indexing SQL or Prisma `@@index` is added yet.

## Relevant database design details

### Confirmed uniqueness implying unique indexes (pending schema)
- Unique login identifier per student (column pending).
- Composite uniqueness (student, task, day) for daily work updates (column names pending).

### Likely secondary index candidates (pending — NOT created)
- Student → team / section references (membership lookups).
- Task → project; task → assigned student (task queries per student/project).
- DailyWorkUpdate → student / task / day (progress queries; access-control scoping).
- Project Manager → managed projects; Team Leader → team scoping.
- Document → student / project.

### Notes
- PostgreSQL automatically indexes PRIMARY KEY and UNIQUE columns; avoid redundant manual indexes.
- Prisma `@@index` mapping pending.
- No conclusions drawn without schema; no indexes are created in this task.

## Pending decisions

- [ ] Final index list after schema approval and query analysis.
- [ ] Confirm composite index column order.
- [ ] Confirm whether access-control queries require additional indexes.
- [ ] Confirm no manual index duplicates automatic PK/UNIQUE indexes.

---

## database-docs/member1_architecture_review.md

# Member 1 – Database Architecture Review & Integration Planning

**Project:** Team Algebra – Club Tracking System
**Author role:** Member 1 – Database Team Leader (architecture, requirements validation, entity/relationship integration, PK/FK standards, complete ERD planning, documentation review, Member 2/3/4 integration, central Prisma planning)
**Technology:** PostgreSQL + Prisma ORM; backend Node.js + TypeScript
**Database:** shared database, **Member 1 owns** central `schema.prisma` + migration history
**Mode:** **READ-ONLY review.** No schema, SQL, ERD, module, Phase 1/2, Member 2/3/4, Prisma, migration, or config file was modified. **This report is the only file created.** No SQL/Prisma/DB commands run; no DB connection; no secrets.

## Finding tags

- **[CONFIRMED]** – verified in repo files, or an established/confirmed project requirement; not changed.
- **[PROPOSED]** – drafts/conventions in docs (incl. Member-4 detailed tables, Member-1 PK proposal); **not** officially approved.
- **[PENDING CONFIRMATION]** – open; needs team/Member confirmation; not invented.
- **[ISSUE FOUND]** – inconsistency, conflict, duplication, gap, or risk to resolve.

---

## 1. Executive summary

**Overall.** `database/` has a **correct, complete folder scaffold** (Phase 1 ×6, Phase 2 ×8, member1 docs, 8 module-area ERDs [6 placeholder + Member-4 `attendance-erd`/`activities-erd` diagrams], 13 module docs, `schema.prisma` TODO stub, empty `migrations/`, `seed.ts` TODO, `database-scripts`, `.env.example`, `README`). **Confirmed project rules** are recorded (my Phase-1 list BR-01..BR-18 verified; this review checks against the 20 confirmed items incl. Attendance + Meetings). **Member 4** has produced the most advanced member contribution: full proposed docs + Mermaid + **11-table PostgreSQL DDL `member4-tables.sql`** + **review-only `member4-test-setup.sql`** + test scaffolding. **Members 2 + 3** docs are **starter templates**, not finalized. **No member's design is `[CONFIRMED]` approved for integration.** **Complete ERD is empty**; central Prisma schema is a **stub**; **no migrations**; no contradictions with confirmed rules were *introduced*, but **cross-member naming/modeling conflicts + provenance gaps** (detailed in §12/§14) block integration. **Readiness: foundation ready; integration NOT ready.** Nothing new invented; all uncertainty tagged.

## 2. Existing database structure assessment

**[CONFIRMED] Present + correct:** folder tree per required structure; `modules/` 13; `database-diagrams/` 8; `database-docs/phase1/` 6 + `phase2/` 8 + `relationships`,`table-documentation`,`indexing-strategy`, `member1_audit_report`, `member1_decision_register`. `prisma/schema.prisma`, `seed.ts`, `migrations/` (empty). `.env.example` placeholders; no real `.env`. **`database-scripts/`:** `sample-data.sql`, `test-queries.sql`, **Member-4 `member4-tables.sql`, `member4-test-setup.sql`** + test scaffolding **`member4-test-parents.sql`, `create-member4-test-database.sql`, `Untitled-1.sql`** + `member4`-test DB name `club_tracking_member4_test`. 

**[ISSUE FOUND] Structure vs. authorization mismatches:** `Untitled-1.sql`, `create-member4-test-database.sql`, `member4-test-parents.sql` exist in `database-scripts`; not part of required baseline + not on any member's allowed list in my records; `Untitled-1.sql` name incorrect. Cannot verify authorship. No modify. 
**[ISSUE FOUND] Content completeness:** scaffolding complete; approved content incomplete. Phase1/Phase2 = starter; confirmed vs proposed vs pending explicitly marked in most; `phase1` list = my earlier recorded confirmed rules, **not** necessarily full official PDF (absent from repo). 
**[CONFIRMED] Git:** working tree has earlier session changes + untracked member4 test helpers; `schema.prisma`, `migrations`, frontend/backend untouched; branch name irrelevant here; no commits/pushes. 

## 3. Confirmed business rules validation

Checked docs against the **20 confirmed rules** (nothing changed; conflicts flagged, not silently fixed). **[CONFIRMED]** = supported by repo/confirmed; **[ISSUE FOUND]** = gap/conflict in current docs; phase1 repo currently lists 18 BR-xx (BR-01..18); mapping `member1_audit_report` + `business_rules_constraint_mapping` reference BR-18 numbering.

| # | Rule | Validation | Tag |
|---|------|-----------|-----|
| 1 | Individual login per student | `authentication` + `members`; BR-01; confirmed | CONFIRMED |
| 2 | One team per student | `members` + `teams`; BR-02; `uq`... confirmed | CONFIRMED |
| 3 | One section within team | `members` + `teams`; BR-04; confirmed | CONFIRMED |
| 4 | Sections Frontend/Backend/Database | `teams` + BR-03; confirmed; storage enum-vs-table pending | CONFIRMED |
| 5 | Admin + Project Manager create projects | `projects` + BR-05; confirmed | CONFIRMED |
| 6 | PM + Team Leader create + assign tasks | `tasks` + BR-06; confirmed | CONFIRMED |
| 7 | Task → one student | `tasks` + BR-07; confirmed; `task_assignments` suggested-but-unresolved | CONFIRMED |
| 8 | Daily work updates | `progress` + `submissions` + BR-10; confirmed | CONFIRMED |
| 9 | Admin + PM + TL review completed tasks | `tasks` + BR-13; **repo says review + approve**; confirmed | CONFIRMED |
| 10 | Attendance required | `attendance` module + `attendance` table + `attendance-erd`; BUT phase1 confirmed list doesn't explicitly say "attendance required"; member4 says no extra confirmed rules | **ISSUE FOUND** (provenance) |
| 11 | Meetings required | `meetings` + `meeting_attendees` + `meeting_minutes` + `meeting_action_items` + `activities-erd`; BUT phase1 confirmed list doesn't explicitly say "meetings required"; member4 says no extra confirmed rules | **ISSUE FOUND** (provenance) |
| 12 | Students upload project docs | `documents` + BR-18; confirmed; `project_id`; separate from task submission | CONFIRMED |
| 13 | Only Admin sees all daily progress | `progress` BR-14; confirmed | CONFIRMED |
| 14 | PM sees managed projects + progress | `progress` BR-15; confirmed | CONFIRMED |
| 15 | TL sees own-team across sections | `progress` BR-16; confirmed | CONFIRMED |
| 16 | Student sees own progress only | `progress` BR-17; confirmed | CONFIRMED |
| 17 | One project per student at a time | `projects` BR-08; confirmed; **enforcement pending** | CONFIRMED |
| 18 | Multiple tasks per student in project | `tasks` BR-09; confirmed | CONFIRMED |
| 19 | One daily update per student per task per day | `progress`/`submissions` BR-11; confirmed; **DB enforcement pending; exact `work_date` pending** | CONFIRMED |
| 20 | No editing after submission | `progress`/`submissions` BR-12; confirmed; **enforcement pending** | CONFIRMED |

**[ISSUE FOUND] Phrasing reconciliation:** my repo's BR-13 includes **approve**; this task says **review completed tasks**; both match; no rule changed. **[ISSUE FOUND] BR numbering:** repo BR-01..18 vs. task lists 20 items; mapping must be renumbered to 20 by Member 1 in a later approved edit; **not changed here**. 

## 4. Member-wise design review

### Member 1 – Central Architecture  [PROPOSED + PENDING; nothing approved]
- **Entity/relationship integration:** consolidated inventory in §5; conflicts in §12/§14; `member1_audit_report`, `member1_decision_register`. 
- **PK/FK standards:** proposal `INTEGER GENERATED BY DEFAULT AS IDENTITY`; per-table `<entity>_id`; integer-compatible FKs; **not approved**. 
- **Complete ERD:** `complete-erd.md` **placeholder**; member module ERDs to integrate; only Member-4 diagrams currently populated. 
- **Naming:** conventions proposed in §8; **not applied**. 
- **Prisma planning:** `schema.prisma` stub; integration plan in §13; **not implemented**. 
- **Issues:** attendance/meeting provenance; naming conflicts; no full official requirement PDF; confirmed rules count discrepancy. 

### Member 2 – Authentication & Member Management [PROPOSED suggestions + PENDING; starter docs]
- **users** (suggested `user_id`,`name`,`email`,`password_hash`,`account_status`,`created_at`,`updated_at`; unique email; hash-only; activation/deactivation) — pending; **no passwords/credentials in repo**. 
- **members/students** (`member_id`,`user_id`,`student_usn`,`department`,`phone`,`joining_date`,`member_status`,`member_skills`, `members`/`students` naming; confirmed each student individual login + team/section; **one team + one section**; `team_members` vs direct FK; extra member types pending). 
- **roles + permissions:** suggested `roles`,`permissions`,`user_roles`,`role_permissions`; **role-name conflict** `ProjectManager`/`TeamLeader` vs `Project Manager`/`Team Leader`; **confirmed roles** Admin/Project Manager/Team Leader/Student; permissions mapping (who creates/reviews/views per confirmed rules) pending; **app-level vs DB/RLS** pending. 
- **Auth relationships:** user↔member link; `users.user_id` referenced by Member-4 `created_by`/`uploaded_by`/`sender_id`/etc.; `members.member_id` referenced; types integer-conditional; **not created**. 
- **Corrections needed:** canonical table name; PK name; `users` vs `members`; section storage. 

### Member 3 – Projects/Teams/Tasks/Progress/Submissions [PROPOSED suggestions + PENDING; starter docs]
- **projects:** `project_id`,`project_name`,`description`,`manager_user_id`,`start_date`,`end_date`,`project_status`,`created_at`; Admin+PM create; PM managed view; one project per student; `project_id→members`?; `project_teams`; `manager_user_id`. 
- **teams + team sections:** `teams`,`team_members`,`project_teams`, team leader assignment, membership history; sections Frontend/Backend/Database; `team_id`; confirmed one team + one section per student; **"one team per student" vs "no multiple active teams"** reconcile. 
- **tasks:** suggested `tasks`,`task_assignments`,`task_comments`; title/description/due/priority/status/project; assigned date; **confirmed one student per task; multiple tasks; PM+TL create+assign; Admin+PM+TL review/approve**; `task→project`? `task→team/section`?; approval-state. 
- **progress + daily updates:** `progress` + `submissions`; confirmed **daily work update; one/student/task/day; immutable; no edit**; suggested `progress_updates` (`completion_percentage`,`work_description`,`work_date`,`assignment_id`, history-preserving) + `submissions`,`submission_files`,`submission_reviews`,`ai_reviews` (if implemented); **`progress` vs `submissions` vs `progress_updates` vs confirmed "daily work update" naming unresolved**; `progress_updates` history-preserving vs confirmed immutable+1/day; **must reconcile**. 
- **submission_files:** **NOT** created anywhere; `documents` separation pending. 

### Member 4 – Attendance & Club Activities [PROPOSED in full detail; pending approval; verified consistent within member4]
- `attendance`, `leave_requests`, `meetings`, `meeting_attendees`, `meeting_minutes`, `meeting_action_items`, `documents`, `notifications`, `messages`, `activities`, `activity_participants`. 
- Consistency verified within member4 SQL: `members.member_id`, `users.user_id`, `projects.project_id`, `meetings`, `activities`; integer; order; no `submission_files`. 
- `attendance-erd` + `activities-erd` match SQL. 
- `member4-tables.sql` + `member4-test-setup.sql` + `member4-test-parents.sql` (test-only; creates member1/2/3-owned `users`/`members`/`projects` in disposable test DB; conflicts flagged). 
- **Duplicates/extra test helpers** `Untitled-1.sql`, `create-member4-test-database.sql`, `member4-test-parents.sql`. 
- Confirmed rules incl. attendance/meetings/documents preserved; no confirmed attendance/leave/meeting/communication/activity rules invented. 

## 5. Complete entity inventory

### 5a. Confirmed facts implying entities; NOT final
- **User / Student / Member** (individual login; `users`+`members`; confirmed term "student"). 
- **Role** (Admin, Project Manager, Team Leader, Student; naming pending). 
- **Team** + **Section** (Frontend/Backend/Database; one team + one section/student). 
- **Project** + **project assignment** (one active project/student; created by Admin/PM; `project_teams` pending). 
- **Task** + **task assignment** (one task→one student; multi/student; PM+TL; `task_assignments` pending; `task_comments` pending). 
- **DailyWorkUpdate** / **submission** (one/student/task/day; immutable; exact name + `progress`/`submissions` split pending). 
- **Review / approval** on completed tasks (Admin/PM/TL; model pending). 
- **Document** (student project docs; `project_id`; pending; BR-18). 

### 5b. Proposed Member-4 tables [PROPOSED; not approved; not created centrally]
`attendance`, `leave_requests`, `meetings`, `meeting_attendees`, `meeting_minutes`, `meeting_action_items`, `documents`, `notifications`, `messages`, `activities`, `activity_participants`. 

### 5c. Proposed Member-2 tables [PROPOSED; not created]
`users`, `members`, `roles`, `permissions`, `user_roles`, `role_permissions`, `member_skills`. 

### 5d. Proposed Member-3 tables [PROPOSED; not created]
`projects`, `teams`, `team_members`, `project_teams`, `tasks`, `task_assignments`, `task_comments`, `progress`/`progress_updates`, `submissions`, `submission_files`, `submission_reviews`, `ai_reviews`. 

### 5e. Supporting / pending [PENDING; no confirmed rules; not added by Member4]
`attendance_sessions`, `leave_balances`, `announcements`, `feedback`, `achievements`, `audit_logs`, `analytics_records`. 

### 5f. External referenced parents (by Member-4 SQL; pending; not created)
`members(member_id)`, `users(user_id)`, `projects(project_id)`. 

## 6. Primary key and foreign key review

**Primary keys [PROPOSED]:** `INTEGER` + `GENERATED BY DEFAULT AS IDENTITY` (Member-1 register; not approved); per-table key; integer-compatible FKs; `<entity>_id`. **[PENDING]** official approval; final names; `INTEGER` vs `BIGINT` vs **UUID** (UUID evaluated; not chosen); natural keys; per-entity exceptions. **Junction tables:** `meeting_attendees`, `activity_participants` = surrogate identity PK + `UNIQUE` no-dup; alternative composite PK possible pending; `meeting_minutes.meeting_id` UNIQUE for 1:1; `leave_requests`, etc. single key. 

**Foreign keys [PROPOSED]; must reference existing PK/UNIQUE; integer-compatible.** Member-4 FKs verified to `members(member_id)`,`users(user_id)`,`projects(project_id)`,`meetings(meeting_id)`,`activities(activity_id)`. **Cross-member:** members→team/section; member→user; task→project/student; progress/submission→task + student; review→task+reviewer; documents→users/projects/members; Member-4→users/members/projects. **[ISSUE]** can't verify external column names + PK type + no unintended extra FKs until Member2/3 finalize. **[ISSUE]** `members` vs `students` + `member_id` vs `student_id`. **[ISSUE]** confirmed says student not member. 

**Referential actions [PROPOSED; NOT auto-approved].** Member-4 examples: attendance/leave member `RESTRICT`; meeting_attendees meeting `CASCADE`, member `RESTRICT`; meeting_minutes meeting `CASCADE`, created_by `SET NULL`; meeting_action_items meeting `CASCADE`, assignee `SET NULL`; documents uploader `RESTRICT`, project/member `SET NULL`; notifications recipient `CASCADE`; messages sender/receiver `RESTRICT`. Consider history preservation + confirmed no-edit/immutable + protect attendance/leave history + club doc retention + message retention; **final policy pending; no CASCADE/RESTRICT/SET NULL approved.** 

## 7. Relationship and cardinality review

- `members` 1:N attendance, leave_requests, meeting_attendees, meeting_action_items, activity_participants, documents.member_id; `users` 1:N documents.uploaded_by, leave.reviewed_by, meetings.created_by, meeting_minutes.created_by, notifications, messages.sender/receiver, activities.created_by; `projects` 1:N documents.project_id. 
- `meetings` 1:N meeting_attendees + meeting_action_items; `meetings` 1:1 meeting_minutes; **meeting↔member M:N**; `meetings` minutes **optional**; `meeting_action_items` **optional/if supported**. 
- `activities` 1:N activity_participants; **activity↔member M:N**; no duplicates. 
- Member-3 `meeting`... n/a. **Member-3 `projects`1:N tasks + teams/progress/submissions; `teams`1:N members; team membership M:N `team_members`; project M:N team `project_teams`; member→project one-active-at-a-time; task→student N:1; student→task N:M; daily update N:1 task + N:1 member + uniqueness (member,task,day).** [PROPOSED/PENDING]. 
- Member-2 users1:N member; roles/permissions M:N `user_roles` + `role_permissions`. 
- **Many-to-many** uses junction tables. **No-dup UNIQUE.** Participation mandatory vs optional per markings. 

## 8. Naming convention review  [PROPOSED recommendations; nothing applied]

- **Tables:** snake_case, **plural** (`members`,`projects`,`meetings`,`activities`, `activity_participants`, `leave_requests`, `meeting_action_items`); reconcile `members` vs `students`, `documents` vs `submission_files`, `progress` vs `submissions` vs `progress_updates`. Junction `<a>_<b>`. 
- **Columns:** snake_case; `<table>_id` FK name = referenced `<parent>_id` (`member_id`,`user_id`,`project_id`,`team_id`,`section_id`,`task_id`,`meeting_id`,`activity_id`,`document_id`,`notification_id`,`message_id`,`leave_id`,`minutes_id`,`action_item_id`); pick `member_id` OR `student_id`. 
- **PKs:** `<entity>_id` INTEGER identity. **FK names:** `fk_<table>_<column>` / `fk_<table>_<referenced>`. 
- **Constraints:** `uq_<table>_<cols>`; `chk_<table>_<rule>`; `pk_<table>`. 
- **Indexes:** `idx_<table>_<cols>`; avoid duplicating PK/UNIQUE auto-indexes. 
- **Status fields:** `<entity>_status` vs `approval_status` vs `is_read`; canonical enums pending. 

## 9. Constraint and indexing review

**Constraints [PROPOSED/PENDING].** `PRIMARY KEY`, `FOREIGN KEY`, `NOT NULL`, `UNIQUE`, `CHECK`, `DEFAULT`. Confirmed uniqueness candidates: unique login/email; one attendance per member+date/session; no duplicate meeting participant; no duplicate activity participant; `meeting_minutes` 1:1; **daily update `(student/member,task,day)`**; one team + one section per student; 3 sections per team; task/student rules. Confirmed `CHECK`s: date ranges; leave `end_date>=start_date`; meeting `end_time>=start_time`; attendance check-out≥check-in; one-project-at-a-time (DB mechanism pending); `approval_status` **proposed** set; BR-11 immutability (app-level + pending DB trigger); BR-12. **Defaults:** `created_at=now()`, `upload_date=now()`, `sent_at=now()`, `is_read=false`, `approval_status='pending'` (proposed); `updated_at` app-maintained pending. 

**Indexing [PROPOSED; none created].** FK indexes; uniqueness auto-indexes; query indexes: member+date (attendance), member (leave), leave status + reviewed_by + date range, meeting_date + created_by + status, attendee meeting+member, minutes meeting, action meeting+assigned+status+due, documents uploader+project+member+date+type, notifications recipient+read+created+type, messages sender+receiver+sent+read, activity date+created_by+status + participant activity+member; member1 `indexing-strategy` notes. **Redundant indexes:** avoid re-indexing PK/UNIQUE; check overlapping `(member_id)` + `(member_id, attendance_date)`; notifications recipient + (recipient,is_read) may be redundant depending queries; don't index low-value columns. 

## 10. Duplicate or overlapping entity analysis

- `members`/`students`, `users`/`members`, `team_members`/`project_teams`/`task_assignments`, `progress`/`submissions`/`progress_updates`, `documents`/`submission_files`, `meetings`/`activities`, `notifications`/`messages`, `attendance`/`meeting_attendees`, `leave_requests`/`attendance`, `submission_reviews`/`meeting_minutes`. **No duplicates created**; all flagged pending. 
- Member-4 `documents` vs Member-3 `submissions` + `submission_files` + `documents` separation; confirmed `documents`(M4) + `submissions`(M3); no `submission_files`. 
- **`Untitled-1.sql`** duplicate `CREATE DATABASE club_tracking_member4_test;` + incorrect name; conflicts with `create-member4-test-database.sql`. 
- `sample-data.sql`,`test-queries.sql`,`member4-test-parents`,`member4-test-setup`,`member4-tables`,`create-member4-test-database`,`Untitled-1`,`member4-test-parents`. 
- **Skeletal `member4-test-parents` `users`/`members`/`projects`** would conflict with full Member1/2/3 schemas if run in same test DB; test-only clean-DB. 

## 11. Missing relationships and dependencies

- member→team; member→section; section→team; member→user; member→active project; member→task; task→project; task→member; daily update→member + task; review→task + reviewer; document→uploader + project/member; team leader→team; PM→project; progress visibility scoping. 
- `documents.member_id` + `documents.project_id` optional but **which docs require which** pending. 
- Attendance **session** linkage pending; `recorded_by`/`marked_by` pending. 
- `meeting_attendees` read/unread + `meetings` `documents`/`notifications` links pending; `meeting_action_items` assigned/project linkage pending; notification `source`/`entity_id` pending; message `conversation` pending. 
- Confirmed-rule enforcement locus: app vs DB/RLS; access-control for 13 progress + doc + module permissions. 
- **Matching parent key confirmation**; `members.member_id`, `users.user_id`, `projects.project_id`, integer type; external FK names. 

## 12. Unresolved architecture decisions (12) — each: current · problem · recommendation · reason · approval

1. **Canonical student table `members` or `students`?** Current: confirmed says **student**; Member2 suggests `members`; Member4 references `members`; pending. Problem: FK target + `member_id` vs `student_id`. Recommend `members` **or** `students` (one); alias view if needed. Reason: consistency; confirmed language. **PENDING CONFIRMATION.** 
2. **`users` + `members` relationship.** Current `users` + `members`, `user_id`, `member_id`; pending; roles `user_roles`. Problem: which holds login + profile; whether Admin/PM/TL are members; `members.user_id`. Recommend `users` (auth) **1:1** `members` (student profile); extra identity modeling later. Reason: individual login + profile separation. **PENDING.** 
3. **Final PK names + types.** Current `INTEGER` identity `_id` proposal; pending. Recommend `INTEGER` identity per table `<entity>_id`; `BIGINT` only if scale; UUID rejected-for-now. Reason: simple + FK compatible. **PENDING (Member1 proposal).** 
4. **Team sections representation.** Current confirmed names; `teams`/`sections` pending; suggests enum. Recommend `sections` table per team OR DB enum + `CHECK`, but exactly 3 per team + member `section_id` + member-team match; simpler enum `section_name`. Reason: 3 fixed sections/team + one section/student. **PENDING.** 
5. **Projects ↔ teams.** Current `project_teams`,`team_members`,`manager_user_id`; pending. Recommend `project_teams` M:N OR one `projects.team_id` if truly one team/project (not confirmed); `project_managers` pending. Reason: no confirmed project-team cardinality. **PENDING.** 
6. **One-active-project-per-student.** Current confirmed; enforcement pending. Recommend separate `student_projects`/assignment + `UNIQUE(member_id) WHERE status='active'` partial unique OR app check; `project_teams` doesn't enforce per-student; define active/closed semantics + history. Reason: confirmed BR; exact semantics. **PENDING.** 
7. **Daily updates + task submissions.** Current `progress`+`submissions`+`submissions.md`, confirmed daily-update + member3 `submissions`=daily updates; suggested `progress_updates`,`submission_files`,`submission_reviews`,`ai_reviews`. Problem: naming + shape. Recommend `daily_work_updates` OR `submissions`, one/student/task/day immutable; separate `submission_files`; `progress` = views/history; separate `reviews`. Reason: confirmed immutable + one/day + document separation. **PENDING.** 
8. **`documents` separate from task submission files?** Current `documents` proposed; `submission_files` not created; member3 checked. Recommend `documents` general/project club + `submission_files` task evidence + shared `file_storage` metadata ref; no duplication. Reason: confirmed BR-18 + member3 + member4 scope. **PENDING.** 
9. **Attendance session + daily attendance.** Current `attendance` + `UNIQUE(member,date)`; session pending; location-based check-in pending (not confirmed). Recommend `attendance_sessions` + `attendance` session link OR daily `attendance`; `UNIQUE(member,session)` OR `UNIQUE(member,date)` per rule; no GPS/geofencing. Reason: confirmed attendance; session unclear. **PENDING.** 
10. **Final status values** attendance/leave/meeting/task. Current attendance enum pending; leave proposed `{pending,approved,rejected}`; meeting pending; member3 `{scheduled...}` unknown; task review/approval pending. Recommend define canonical `check` enums or FK status tables + transitions. Reason: don't invent; confirmed only task `approval` + not `attendance`. **PENDING.** 
11. **FK deletion policy.** Current proposed `RESTRICT`/`SET NULL`/`CASCADE`; none approved. Recommend `RESTRICT` for history + audit; `SET NULL` only optional non-history refs; avoid `CASCADE` on member/progress/submission/document/attendance; `CASCADE` only junction cleanup. Reason: confirmed history + immutability. **PENDING.** 
12. **Backend vs DB permissions.** Current app-level + pending RLS; confirmed roles + scope. Recommend backend auth + role checks; DB RLS optional; enforce per-member scope; Admin all; PM managed; TL team; student own; who-can-create/review per confirmed; no permission invented. Reason: confirmed access rules. **PENDING.** 

## 13. Recommended integration sequence (for later; NOT performed)

1. **Freeze confirmed rules** (20); preserve approved Phase1/Phase2; don't alter. 
2. **Resolve §12 Q1-12** + conflicts §14 + provenance (attendance/meeting required; BR numbering; review+approve). 
3. **Member2 finalize** `users`,`members`,`roles`,`permissions`,`teams`/`sections` + names/PKs; Member3 finalize `projects`,`teams`,`tasks`,`progress/submissions`,`project_teams`,`task_assignments`; Member4 adapt member4 FKs to canonical names (no edit now). 
4. **Per-member ERDs completed** + reviewed. 
5. **Build `complete-erd.md`** Mermaid; verify PKs/FKs/cardinality/uniqueness. 
6. **Member1 approve** naming + PK + constraint + index + referential policy. 
7. **Build central `schema.prisma`** (Member1 only); reconcile models; no member independent schemas. 
8. **Lint + render**; generate reviewed **Prisma migration** in clean disposable DB; **rollback/test**. 
9. **Test** confirmed rules + relationships + constraints + permissions + member4 test (+ `member4-test-parents` in clean test DB OR applied real schemas; **not** `Untitled-1` + `create-member4-test-database` together; `CREATE DATABASE` only if absent, outside transaction). 
10. **Final table + index + `.env` docs**; team PR review. 

## 14. Risks and potential conflicts

1. **[ISSUE]** No confirmed official "Final Responsibility & Work Allocation" PDF inside repo; checks rely on provided + recorded rules. 
2. **[ISSUE]** Confirmed-rule **provenance gap**: phase1 list (18) doesn't explicitly list **attendance required + meetings required + one-active + multiple + etc. renumbering**; this review checks task-provided 20; not modifying phase1. 
3. **[ISSUE]** **Role naming** `ProjectManager`/`TeamLeader` vs `Project Manager`/`Team Leader`. 
4. **[ISSUE]** **Student vs member** + `members` vs `students`. 
5. **[ISSUE]** **Progress/submissions/daily-update** naming + **shape** (`progress_updates`,`submission_files`,`submission_reviews`,`ai_reviews`, immutable + one/day vs history-preserving). 
6. **[ISSUE]** **Documents** separation + `submission_files`. 
7. **[ISSUE]** **Attendance session** + `UNIQUE` wording + status + `recorded_by` + location-based check-in not confirmed. 
8. **[ISSUE]** **Meetings** `meeting_minutes` + `meeting_action_items` optionality; `created_at`; `meeting_link`; `end_time`. 
9. **[ISSUE]** **PK** `INTEGER` proposal vs `UUID`/`BIGINT`; not approved. 
10. **[ISSUE]** **FK `ON DELETE`** + history + confirmed no-edit + CASCADE risk. 
11. **[ISSUE]** **Cross-member FK type + name + PK match**; skeletal test-parents. 
12. **[ISSUE]** `Untitled-1.sql` duplicate + misnamed; `CREATE DATABASE` conflict + transaction; `member4-test-parents` ownership + test-db + re-run + sender/receiver OFFSET 0; `member4-test-setup` ordering. 
13. **[ISSUE]** **Scope/permission conflicts:** member4 test helpers + this task's allowed-file lists; this audit can create only `member1_architecture_review.md`. 
14. **[PENDING]** all unconfirmed status enums, fields, indexes, access policies, pending modules; no invented rules. 

## 15. Final Member 1 action checklist

- [ ] Read official allocation PDF; reconcile my recorded BR list to confirmed 20; **note attendance + meetings** requirement. 
- [ ] Resolve Q1-12 + §14; record decisions (recommendation ≠ approved); tag CONFIRMED/PROPOSED/PENDING. 
- [ ] Team confirm **members/students**, **users+members**, roles + naming + PK + FK + type + uniqueness + referential + status. 
- [ ] **Member2** finalize; **Member3** finalize; **Member4** align proposed member4 SQL/ERDs + resolve test helpers; no member edits central. 
- [ ] Build + render `complete-erd.md`; verify §5-§9 + confirmed 20 + cross-member. 
- [ ] **Central `schema.prisma`** (Member1) **after approval**; reconcile; Prisma migrations **only after approval + snapshot + disposable test**; tests; docs. 
- [ ] Confirm safety: no frontend/backend, no schema/migration edit, no SQL/DB, no secrets, no commit/push; report to team. 

---

## Appendix A – Confirmed inventory snapshot
Confirmed facts preserved. **CONFIRMED** facts · **PROPOSED** (member drafts + recommendations incl. my Member-1 PK) · **PENDING CONFIRMATION** · **ISSUE FOUND**. No `[CONFIRMED]` marking of proposed designs. Confirmed rules unchanged. No additional business rules invented. 

## Safety verification
This report is the **only** file created. No other file created/modified/renamed/deleted. `schema.prisma`, `seed.ts`, `migrations/`, `complete-erd.md`, all other ERDs, all modules, Phase1/Phase2, Member1-existing, Member2/3/4, `database-scripts`, `.env.example`, `README`, frontend/backend, root configs **untouched**. **No SQL executed; no Prisma commands; no migrations; no DB connection; no SQLTools; no secrets; no Git commit/push; no branch change.** No actual database implementation performed.

---

## database-docs/member1_audit_report.md

# Member 1 Audit Report – Database Documentation

**Project:** Club Tracking System
**Team:** Team Algebra
**Role:** Member 1 – Database Team Leader (database architecture, requirements validation, ERD integration, documentation)
**Technology:** PostgreSQL + Prisma ORM (Node.js + TypeScript)
**Report type:** Read-only audit. No existing files were deleted, renamed, overwritten, or modified. No PostgreSQL tables, SQL migrations, or Prisma schema changes were created. No new business rules were invented. This is the only file created by this audit.

## Conventions used in this report

- **Confirmed requirement:** explicitly agreed project decision (e.g., the 18 confirmed project rules; source wording preserved). Not changed here.
- **Proposed design:** suggested entity/attribute/key/relationship or phrasing found in documents; **not yet approved**; sourced suggestions are marked as such. Not treated as confirmed.
- **Pending decision:** open item requiring confirmation; listed, not silently resolved.

---

## 1. Documents reviewed

Reviewed every file in scope individually (no assumption that a file is correct because it exists). PostgreSQL/Prisma context noted; central `schema.prisma` intentionally **not** reviewed for change.

### database/database-docs/phase1/ (6 files)
- `requirements.md`, `business_rules.md`, `functional_requirements.md`, `system_users.md`, `scope.md`, `phase1_summary.md`

### database/database-docs/phase2/ (8 files)
- `entity_identification.md`, `attribute_identification.md`, `primary_key_identification.md`, `foreign_key_identification.md`, `relationship_identification.md`, `cardinality_participation.md`, `unique_constraint_identification.md`, `business_rules_constraint_mapping.md`

### database/database-docs/ (root, 3 files + this report)
- `relationships.md`, `table-documentation.md`, `indexing-strategy.md` (+ `member1_audit_report.md` created by this audit)

### database/database-diagrams/ (8 files)
- `complete-erd.md`, `authentication-erd.md`, `member-erd.md`, `project-erd.md`, `task-erd.md`, `progress-erd.md`, `attendance-erd.md`, `activities-erd.md`

### database/modules/ (13 files)
- `authentication.md`, `members.md`, `projects.md`, `teams.md`, `tasks.md`, `progress.md`, `submissions.md`, `attendance.md`, `leave-management.md`, `meetings.md`, `documents.md`, `communication.md`, `supporting-modules.md`

**Note:** each reviewed file currently states its own status honestly (starter template / pending / placeholder / proposed-not-approved). Cross-checks were run on actual on-disk content (e.g., confirmed-rule presence, section coverage, role naming, duplicates), not just file existence.

---

## 2. Coverage against the 12 checks

Legend: **Covered (template)** = correct file exists with relevant confirmed facts + pending markers; **Partial** = partially addressed; **Pending** = present but content not finalized; **Gap** = not covered. Nothing here implies completed/approved work.

| # | Check | Status | Where |
|---|-------|--------|-------|
| 1 | Project requirements | Covered (template) | `phase1/requirements.md`, `scope.md`, `functional_requirements.md`, `phase1_summary.md`; 18 confirmed rules; pending marked |
| 2 | System users and roles | Covered (template) | `phase1/system_users.md`; roles Admin/Project Manager/Team Leader/Student; exact DB role strings **Pending**; extra roles **Pending** |
| 3 | Functional requirements | Covered (template) | `phase1/functional_requirements.md` (FR-01..FR-18 + pending); non-functional **Pending** |
| 4 | Confirmed business rules | Covered (verified 18/18) | `phase1/business_rules.md` BR-01..BR-18; re-checked individually; none missing/invented; no silent changes |
| 5 | Entity identification | Partial | `phase2/entity_identification.md`; confirmed facts + **proposed** candidate entities (pending); final list **Pending**; no approved ERD |
| 6 | Attribute identification | Partial | `phase2/attribute_identification.md`; confirmed attribute facts + pending; no final per-entity columns; **no data-type mapping finalized**; nothing invented |
| 7 | Primary keys | Pending | `phase2/primary_key_identification.md`; key strategy (UUID vs. auto-increment vs. natural vs. composite) **not decided**; only key-adjacent confirmed uniqueness recorded |
| 8 | Foreign keys | Partial | `phase2/foreign_key_identification.md`; confirmed relationships → implied FKs listed as proposed; exact columns + referential actions **Pending**; join-entity vs. direct FK **Pending** |
| 9 | Relationships | Covered (template) | `phase2/relationship_identification.md`, `database-docs/relationships.md`, modules; confirmed relationships listed; unconfirmed areas pending; no unapproved diagram |
| 10 | Cardinality and participation | Partial | `phase2/cardinality_participation.md`; only explicitly confirmed cardinalities; mandatory/optional mostly **Pending**; `progress_updates`/`task_assignments`-style suggestions kept separate |
| 11 | Unique constraints | Partial | `phase2/unique_constraint_identification.md`; confirmed uniqueness: individual login; one update/student/task/day; one team/section per student; 3 sections/team; exact columns **Pending**; no invented uniqueness |
| 12 | Business-rule-to-constraint mapping | Partial | `phase2/business_rules_constraint_mapping.md`; all 18 mapped (NOT NULL/UNIQUE/PK/FK/CHECK/composite UNIQUE/immutability/access-control); marked **proposed-not-approved**; enforcement layer **Pending** |

### Cross-cutting
- **table-documentation.md:** template only; **no tables defined yet**; per-table checklist ready. (Gap: content.)
- **indexing-strategy.md:** template only; **no indexes created**; confirmed-uniqueness-derived + likely candidates marked pending. (Gap: final list.)
- **All ERDs (8):** correct titles/purposes/scope + **"must be designed and reviewed"** placeholder; no inaccurate/unapproved diagram; Mermaid ER noted for later. (Gap: actual diagrams.)
- **Module docs (13):** correct per-module template + confirmed rules where applicable. Common requirement coverage in `modules/` (count/13): entity 8 · attribute 3 · relationships 8 · business rules 4 · module ERD 13 · unique constraints 2; **data types 0 · primary keys 0 · foreign keys 0 · cardinality 0 · nullable 0 · Prisma model 0 · sample records 0 · test scenarios 0.** → structure present; **member content pending.**

---

## 3. Completed work

What genuinely exists and is verifiable (not pretending unfinished work is done):

- **Required folder structure** complete inside `database/`; all required files present in reviewed folders; no missing/extra/misnamed/duplicate/empty files in scope.
- **Phase 1 (6 docs)** complete as starter templates; confirmed rules recorded verbatim; roles captured; pending marked. **Not formally approved.**
- **Phase 2 (8 docs)** complete as starter templates; confirmed inputs listed; proposed items explicitly marked pending. **Not finalized.**
- **18 confirmed business rules** documented (BR-01..BR-18) in `phase1/business_rules.md`, propagated to `requirements`, `functional_requirements`, `system_users`, `phase1_summary`, `relationships`, modules, and `business_rules_constraint_mapping`. Verified individually. **None invented; none altered.**
- **Confirmed facts** faithfully captured: individual login per student; one team per student; 3 sections/team (Frontend/Backend/Database); one section per student; Admin+PM create projects; PM+TL create/assign tasks; one student per task; one project at a time; multiple tasks per student; daily updates; one update/student/task/day; immutable after submission; Admin/PM/TL review+approve; visibility rules (Admin all; PM managed; TL own team across sections; student own); student document upload.
- **Constraint mapping skeleton** (`phase2/business_rules_constraint_mapping.md`) with per-rule intended constraint type + enforcement pending.
- **Cross-references** between phase1/phase2/modules/diagrams; consistent naming; honest status markers ("Starter template", "pending", "placeholder", "proposed-not-approved", "no schema", "no migrations").
- **No unapproved ER diagrams; no final Prisma schema; no migrations; no invented rules; no modifications** to existing files. (Earlier structural scaffolding added `activities-erd.md`, updated `database/README.md`, and renamed a Git branch **on explicit user request** in prior steps; this audit changes nothing.)

**Confirmed requirements vs. proposed designs vs. pending:** confirmed = the 18 rules + stated facts; proposed = candidate entities/attributes/PK-FK/unique/cardinality/mapping + official-PDF "suggested" lists (kept separate, pending); pending = everything marked. None of the proposed items are presented as approved.

---

## 4. Missing information

Structure exists; **content is not finalized.** Marked pending, not invented.

### Phase 1
- Formal approval of Phase 1; full non-functional requirements; out-of-scope finalization; exact data fields; access-control enforcement layer.
- Confirmation whether **any roles exist beyond** Admin/Project Manager/Team Leader/Student; exact DB role-name strings; role storage (table vs. enum); whether Admin/PM/TL are also students; Team Leader assignment model; Project Manager assignment model.
- Scope for **attendance, leave management, meetings, communication, supporting modules**; rules for these are **not confirmed**.
- Integration approach with `backend/` (Prisma client location, schema ownership); data retention/archival/auditing.

### Phase 2
- Final entity list + naming; confirmed-vs-suggested reconciliation.
- Final per-entity attribute lists; nullable vs. required; **data types (PostgreSQL/Prisma mapping)**; login identifier choice (email vs. username); timestamps/audit fields; soft vs. hard delete.
- **Primary key strategy** + per-entity keys; whether daily-update composite uniqueness also serves as key.
- **Foreign key** list + names; join/assignment tables vs. direct FK; `ON DELETE`/`ON UPDATE`; required vs. nullable FK.
- Final relationship list + names; confirm pending areas (manager assignment, team-leader model, project-team, task-section/team, attendance/leave/meeting/communication).
- **Participation** (mandatory vs. optional) per relationship; cardinality confirmations (team-empty, 3-sections enforcement, review cardinality, PM↔project, one-project-at-a-time semantics).
- **Unique constraint** exact columns; null handling; any uniqueness not implied by confirmed rules.
- **Constraint mapping** finalization; enforcement (application vs. DB e.g. RLS vs. both); immutability mechanism (app vs. DB trigger); approval-state model.
- **Uniqueness/immutability for daily updates** exact day column + enforcement; distinction between `progress` and `submissions`; progress history model vs. immutable rule.

### Tables & indexing
- Table list/names + per-table docs; no tables yet. Index list + composite order + RLS implications; nothing created.

### ERDs (all 8)
- Actual diagrams; entities/attributes/keys/relationships/cardinality; review sign-off; Mermaid content. `complete-erd` not integrated yet. Member-specific ERD content (incl. Member 4 `activities-erd`, Member 2 `authentication-erd`/`member-erd`, Member 3 `project/task/progress`, `attendance-erd`) not provided.

### Modules
- Per-member module content (see §2 coverage): data types, keys, FKs, cardinality, nullability, Prisma models, sample records, test scenarios; suggested entities not yet adopted. **Unconfirmed modules** (attendance/leave/meetings/communication/supporting; e.g., `leave_requests`, `meeting_*`, `announcements`, `notifications`, `feedback`, `achievements`, `audit_logs`, `analytics_records`) need rule confirmation. `documents` vs. `submission_files` separation pending. Password-hash details, session/token model, account activation pending.

### Prisma / schema / integration (read-only note)
- `schema.prisma` stub; integrated schema after approval; consistent naming; model reconciliation; central-schema ownership. (Not modified.)

---

## 5. Inconsistencies or conflicts

**No contradiction exists within the 18 confirmed rules**, and my documents contain no internal contradiction with them. Items below are **tensions/ambiguities to clarify**, not silently resolved. Confirmed rules take precedence; nothing was silently changed.

1. **Role naming.** Confirmed wording = "Project Manager" / "Team Leader" (and Admin/Student). Official-PDF *suggested* DB role names = `ProjectManager` / `TeamLeader`. My docs keep these **separate** and mark exact DB strings **pending**. → confirm one canonical form.
2. **Progress vs. submissions vs. suggested `progress_updates`.** Confirmed: "daily work update"; **one per student per task per day**; **cannot be edited after submission**. Suggested separately: `progress_updates` with `completion_percentage` and "preserve history instead of overwriting", plus `submissions`, `submission_files`, `submission_reviews`. → immutability (confirmed) vs. history-preserving suggestion; `progress` vs. `submissions` module split; entity modeling all **pending**. No confirmed conflict, but naming/model must be reconciled.
3. **Daily-update immutability vs. uniqueness phrasing.** Confirmed BR-11 + BR-12 together; suggested history-preserving wording (see #2). → confirm enforcement (app + DB) and that "one per day" + "no edit after submit" are both required.
4. **Team membership.** Confirmed BR-02 "only one team". Suggested `team_members`/`project_teams` + "no multiple active teams simultaneously". → confirmed rule is stronger; modeling pending; my phase-2 candidate `team_members` marked pending.
5. **Task assignment.** Confirmed BR-07 "one student per task". Suggested `task_assignments`. → can coexist; modeling pending.
6. **Review/approval scope.** Confirmed BR-13: Admin, PM, TL review+approve completed tasks. Suggested "Team Leaders can review submissions". → no contradiction; align exact verbs/states.
7. **Project–team relationship & "one project at a time."** Confirmed BR-08; project-team linkage + "multiple students per project" suggested. → "one project per student at a time" semantics + project-team model pending. No contradiction with confirmed.
8. **Sections.** Confirmed names Frontend/Backend/Database + one section/student + 3 sections/team. Storage (fixed enum vs. table) pending. No contradiction.
9. **Conditional suggestions.** `ai_reviews` (only if AI evidence assessment implemented), `analytics_records` (only if persistent snapshots required), `user_roles` (only if multiple roles supported). → not added; pending. (No confirmed rule vs. suggestion conflict.)
10. **Suggested vs. confirmed provenance.** Official-PDF "suggested" entities/attributes vs. confirmed project decisions; documents distinguish. No confirmed rule is contradicted by a suggestion; suggestions are pending. No conflict with this audit's requirement to separate proposed designs from confirmed.
11. **Process mismatch (not a data conflict; recorded).** Task says no renames; note prior explicit renames/branch changes occurred on user request in earlier steps; this audit makes no git or file changes. Official branch `database-lead` vs. actual current branch `data-base`; not changed here.
12. **Honest-status note.** No file claims completion/approval; no conflict, but confirms these are not finished. 

**Duplicate check:** no duplicate filenames; no identical-content duplicates. Cross-file repetition (e.g., BR list in phase1 + summary + modules + mapping) is intentional cross-reference, not duplicate files. **No approved-content conflict found** because no approved schema/ERD exists yet.

---

## 6. Decisions requiring team confirmation

Routed to the whole database team (and Member 1 to chair), since current docs mark them pending. **Not** decided by this audit.

### Roles & access
- Canonical role names + DB strings (`Project Manager` vs `ProjectManager`, etc.); any roles beyond the four; are Admin/PM/TL also students; role storage.
- Exact permission/enforcement model; app vs. DB (RLS) vs. both; who can mark attendance (unconfirmed module).
- Team Leader assignment model; Project Manager assignment model; exact scope of "team across all sections."

### Naming & keys
- Table naming (singular/plural, snake_case); entity naming; relationship naming.
- **Primary key strategy** (UUID vs. auto-increment vs. natural vs. composite); per-entity keys.
- Nullable vs. required; timestamps (`created_at`/`updated_at`); soft vs. hard delete; cascade behavior.

### Relationships & cardinality
- Final entity + relationship lists; join tables vs. direct FK; participation (mandatory/optional); `team_members`/`project_teams`/`task_assignments` adoption.
- `progress_updates` + `submissions` reconciliation; `progress` vs. `submissions` module distinction; `documents` vs. `submission_files` separation.
- Review/approval model + states; `ai_reviews` (only if implemented).
- Project-team linkage; project-manager assignment; one-project-at-a-time semantics; can a team have zero students; always-3-sections enforcement.

### Daily updates / progress
- `progress` vs. `submissions`; `progress_updates` vs. `submissions`; `completion_percentage`; exact `work_date`/day column + type; **uniqueness (student, task, day)** exact columns; **immutability enforcement** (app vs. DB trigger); history preservation; progress visibility enforcement (already-confirmed scope, mechanism pending).

### Unique constraints
- Exact unique columns; composite key naming; NULL handling; uniqueness of email/login (exact column); unique team/section/project/document names (only pending suggestions, **not** confirmed).

### Unconfirmed modules
- **No confirmed rules** for attendance, leave management, meetings, communication, supporting modules. Confirm scope + rules before design. Suggested entities (e.g., `attendance_sessions`, `attendance`, `leave_requests`, `meetings`, `meeting_attendance`, `meeting_minutes`, `action_items`, `announcements`, `notifications`, `communication`, `feedback`, `achievements`, `audit_logs`, `analytics_records`, `member_skills`, `submission_files`, `submission_reviews`, `ai_reviews`) are **not** adopted. `activities-erd` module specifics pending.

### Authentication
- Auth mechanism; password hashing; unique email; activation/deactivation; session/token; MFA; `password_hash`-only; `user`↔`member` link. (Confirmed: individual login per student; password hashes only; no plaintext.)

### Process
- Official branch `database-lead` vs. actual `data-base` (reported; not changed). Member 2/3/4 official branches not verifiable here. PR/review flow; commit conventions.
- Whether proposed suggestions in docs are adopted, rejected, or deferred; record confirmed decisions explicitly.

### Not decided (confirmed-rule-adjacent but open)
- "one project at a time" exact semantics; approval-state model; progress-vs-submission naming; "one update per day" day boundary; section-storage model.

---

## 7. Recommended next steps for Member 1

Keep auditing/preparing; **do not start actual database implementation**; preserve all confirmed rules; no schema/migration until ERD + requirements approval.

1. **Resolve §5/§6** with the team; capture outcomes explicitly as **Confirmed** (and what is rejected/deferred); never silently rewrite approved content. Record canonical role names + separate proposed→confirmed.
2. **Finalize Phase 1** sign-off (requirements, rules, users/roles, scope); get formal approval. Keep confirmed vs. proposed vs. pending visible.
3. **Drive Phase 2 completion** per member (members 2–4 supply per-module entity/attribute/key/FK/cardinality/uniqueness/rule lists + ERDs + Prisma-compatible model *drafts* for integration — not independent schemas); fill pending in `phase2/*`.
4. **Reconcile conflicts:** role naming; progress/submissions; suggested-vs-confirmed; conditional entities. Decide `progress_updates`/`submissions` modeling + `progress`/`submissions` split.
5. **Choose conventions:** naming; **PK strategy**; nullability; timestamps; delete; **FK + referential actions**; **uniqueness** lists; day boundary for daily updates.
6. **Define enforcement layer** per rule; especially BR-11/BR-12 (uniqueness + immutability) and access-control (app vs. RLS). Keep confirmed rules intact.
7. **Build ERDs** with Mermaid (per module + `complete-erd`); confirm participation/cardinality; review sign-off; then **Member-1-owned** integration.
8. **Fill `table-documentation.md`** + **`indexing-strategy.md`** after schema; keep no-index-yet now. 
9. **Confirm unconfirmed modules** (attendance/leave/meetings/communication/supporting; `activities-erd`; `documents` vs. evidence) before designing.
10. **Verify safety/consistency:** no extra files beyond approved starters; no duplicates; no invented rules; confirmed-vs-proposed separation; no secrets; no migrations.
11. **Integration prep (later, after approval, Member 1 only):** own central `schema.prisma`; integrate members' models; resolve duplicates/conflicts; naming; then (separate approved step) migrations + tests + docs. *(Not performed.)*

---

## Status statement

This audit verifies **foundation + documentation completeness**, not database completeness. Confirmed requirements are preserved; proposed designs and pending items are clearly separated; gaps and conflicts are listed; **no existing file was modified, no schema/migration/table created, no rule invented, no approval claimed.**

---

## database-docs/member1_decision_register.md

# Member 1 Decision Register

**Project:** Club Tracking System
**Team:** Team Algebra
**Owner / role:** Member 1 – Database Team Leader
**Technology:** PostgreSQL + Prisma ORM (Node.js + TypeScript)
**Purpose:** Record Member 1 design decisions and their approval status. Entries are **proposals** until the team approves them. No confirmed business rule is created or changed here; no schema/migration is applied.

---

## Primary Key Strategy

- **Status:** Proposed – Awaiting Team Approval
- **Decision owner:** Member 1 – Database Team Leader
- **Approval date:** Pending / not approved (no date yet)

### Explanation of the proposed strategy

Every database entity/table gets its **own surrogate primary key**. The key type is **INTEGER** (a 4-byte signed integer), generated automatically by **PostgreSQL** using **IDENTITY** (SQL-standard auto-increment; `GENERATED ... AS IDENTITY`). On insert, PostgreSQL assigns the next value; applications do not supply the PK. Actual stored values are real integers: `1`, `2`, `3`, `4`, `5`, … Each PK value is **unique within its table** and identifies exactly one record. **Foreign keys referencing these PKs must use a compatible integer type** (same `INTEGER`, nullable only where the relationship itself is optional).

Concrete per-entity naming pattern `<entity>_id` (naming still pending team confirmation):

- **Students:** `student_id = 1`, `student_id = 2`, `student_id = 3`
- **Teams:** `team_id = 1`, `team_id = 2`
- **Projects:** `project_id = 1`, `project_id = 2`

**Important clarification (confirmed for this proposal):**
- Store **actual integer values** such as `1`, `2`, `3`.
- **Do not store IDs as strings** such as `"001"`, `"002"`, `"003"`.
- **Leading-zero display formatting**, if ever needed, belongs to the **application layer** (frontend/Node.js/TypeScript) and is **not** part of the primary key.

**Prisma mapping note (documentation only; `schema.prisma` not modified):** in Prisma this corresponds conceptually to `@id @default(autoincrement())` on an `Int`. The exact attribute name and model are **pending** and will be set by Member 1 only after ERD approval.

### Advantages

- **Simplicity:** small 4-byte integers; trivial to compare, sort, and debug.
- **Compact storage & faster indexes/joins:** integer PKs and integer FKs are space-efficient; B-tree indexes stay tight.
- **Ordered inserts:** monotonic keys append at the end of the index, reducing page splits versus random keys.
- **Readable references:** easy to correlate across tables and logs during development.
- **Compatible FKs:** PK and referencing FK share the same integer type; no type-mismatch risk.
- **Widely supported:** first-class in PostgreSQL IDENTITY and Prisma `autoincrement()`.
- **Separation of concerns:** a surrogate key is independent of business data; natural values can change without touching keys.
- **Display independence:** leading zeros / formatting handled in the app, not stored in the key.

### Disadvantages

- **Sequential values are visible:** `1,2,3,...` can reveal approximate record counts or insertion order; gaps appear after rollbacks/deletes (not a correctness issue). Mitigation: never expose PKs publicly if sensitive.
- **Central sequence dependence:** generation relies on a single database sequence per table; highly concurrent inserts contend on it; IDs are not known before commit.
- **Not globally unique:** uniqueness is per table only; merging data from multiple databases/shards can collide; not suitable for offline/client-generated IDs.
- **32-bit limit:** `INTEGER` caps at ~2.1 billion rows per table; `BIGINT` would be needed beyond that (this proposal specifies `INTEGER`).
- **No business meaning:** still need separate `UNIQUE` constraints for real-world uniqueness (e.g., unique login/email; one daily update per student + task + day); a PK does not replace confirmed business rules.
- **Migration cost later:** switching key type/strategy after data exists is a real migration; hence approval before schema work.

### Alternative considered: UUID

A **UUID** (128-bit, e.g., PostgreSQL `uuid`, Prisma `@default(uuid())` / `cuid`) would key each record with a globally unique value generated in app or DB; **no central sequence**, safe for offline/multi-source generation and sharding, **opaque** (no count/order leakage).

Why it was **not** preferred here (this proposal only; final choice pending team approval):
- **Larger keys** (16 bytes vs. 4) inflate PK + every FK + indexes.
- **Random versions (e.g., v4) fragment index inserts** (more page splits); ordered variants add complexity.
- **Less readable** for debugging/support; harder to reference in tests/logs.
- **Integer auto-increment in PostgreSQL + Prisma is simpler** for a single-database, server-side Prisma application, which is the confirmed stack.

UUID is documented as a **valid alternative**, not rejected permanently; team may reverse.

### Reason for preferring auto-increment integers

Given **PostgreSQL + Prisma ORM (Node.js/TypeScript)**, a single authoritative database, and server-side inserts, **INTEGER + PostgreSQL IDENTITY auto-increment** is the simplest, most compact, and best-performing default: native support, smallest keys, integer-compatible FKs, ordered inserts, readable IDs, and no application-side ID generation. Confirmed rules do not require globally unique keys or client-generated IDs; real-world uniqueness is enforced with **separate `UNIQUE` constraints**, not the PK. (Not a security argument; sequential IDs are a known minor disclosure trade-off listed above.)

### Team approval status

- **Proposed – Awaiting Team Approval.** **Not approved.**
- No confirmed business rule is created, changed, or implied by this proposal.
- This is documentation only; **no PostgreSQL tables, SQL scripts, Prisma schema changes, or migrations** are created.

### Decision owner

**Member 1 – Database Team Leader.** Responsible for finalizing the PK strategy, obtaining team approval, and (separately, after ERD approval) applying it in central `schema.prisma`. Members 2–4 may contribute per-module inputs but do not independently replace central schema. *(Recorded; `schema.prisma` not modified.)*

### Approval date

**Pending / not approved** — to be filled in when the team approves. *(No date recorded; not marked approved.)*

### Pending decisions (not decided here)

- Exact per-entity PK column names (`student_id`, etc.); singular/plural + naming conventions.
- Final team decision: **INTEGER IDENTITY (this proposal) vs. UUID** vs. other; `BIGINT` if scale demands.
- Whether any separate natural-key `UNIQUE` constraints are added; exact composite-uniqueness columns (e.g., student + task + day).
- Formal recording of approval + approval date.

---

## database-docs/relationships.md

# Relationships

> **Status:** Starter template. No ER diagram has been designed or approved. See Phase 2 `relationship_identification.md` for current candidate analysis.

## Purpose

Document final relationships between database entities once Phase 2 output is reviewed and the ERD is approved. For now, record confirmed relationships from project rules only.

## Scope

- Entity-to-entity relationships for the Club Tracking System.
- Confirmed facts only; final modeling pending ERD review.
- Diagrams live in `database-diagrams/`; when diagrams are added, use **Mermaid ER diagram syntax** where appropriate.

## Relevant database design details

### Confirmed relationships (summary)
- Student belongs to exactly one Team.
- Team has Frontend, Backend, Database Sections.
- Student belongs to exactly one Section within their team.
- Admin and Project Manager can create Projects.
- Project Manager and Team Leader can create and assign Tasks.
- Task is assigned to exactly one Student.
- Student works on at most one Project at a time; a Student can have multiple Tasks within their project.
- Student submits DailyWorkUpdates; one per student per task per day; immutable after submission.
- Admin, Project Manager, Team Leader can review and approve completed Tasks.
- Student can upload project-related Documents.

### Structure to be finalized
- Cardinality and participation per relationship (`phase2/cardinality_participation.md`).
- Foreign keys and referential actions (`phase2/foreign_key_identification.md`).
- Whether assignments (project, task, manager, leader) are direct references or separate tables.

## Pending decisions

- [ ] Final relationship list after ERD review.
- [ ] Mermaid ERD creation in `database-diagrams/complete-erd.md` and module ERDs.
- [ ] Confirmation of pending relationship areas (manager assignment, project-team, attendance/leave/meeting/communication).

---

## database-docs/table-documentation.md

# Table Documentation

> **Status:** Starter template. **No tables have been defined yet.** Table docs will be added after ERD approval and schema integration.

## Purpose

Document each database table: name, purpose, columns, primary key, foreign keys, constraints, and notes. Filled in once the Prisma schema is approved.

## Scope

- Per-table reference documentation for PostgreSQL tables created via Prisma migrations (not yet created).
- Confirmed facts inform future entries; no tables are invented.

## Relevant database design details

### Planned template (per table)
- **Table name** (naming convention pending).
- **Purpose.**
- **Module** (see `modules/`).
- **Columns:** name, type (PostgreSQL/Prisma), nullable, default.
- **Primary key** (see `phase2/primary_key_identification.md`).
- **Foreign keys** (see `phase2/foreign_key_identification.md`).
- **Unique constraints** (see `phase2/unique_constraint_identification.md`).
- **Check constraints.**
- **Indexes** (see `indexing-strategy.md`).
- **Related tables.**
- **Notes / pending decisions.**

### Candidate tables (pending confirmation — not created)
See `phase2/entity_identification.md`. No table exists in any schema yet.

## Pending decisions

- [ ] Final table list and names.
- [ ] Naming conventions (singular vs. plural, snake_case).
- [ ] Completion of per-table docs after approved schema + migrations (none generated yet).

---

## database-diagrams/activities-erd.md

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

---

## database-diagrams/attendance-erd.md

# Attendance ER Diagram

## Purpose

Show entities and relationships for **Member 4 Attendance Management** + **Leave Management**, including member relationships. Member 4 assigned; integrated by Member 1 into `complete-erd.md` **only after review**. 

## Scope

- Member-4 tables: `attendance`, `leave_requests`. 
- External parents (not owned/created here; **pending** final name/PK): `members(member_id)` (Member 2; confirmed term "student"), `users(user_id)` (Member 2). 
- Confirmed-rule alignment: individual login (BR-01); member-team/section facts (BR-02..04); **no confirmed attendance/leave rules**; nothing invented. 
- PostgreSQL + Prisma ORM. PK convention: INTEGER + `GENERATED BY DEFAULT AS IDENTITY` (**Member-1 proposal, not approved**); FKs integer-compatible. 

## Status

**Member 4 proposed diagram — pending review.** Not yet merged into `complete-erd.md`. No unapproved schema implied; `schema.prisma` untouched; no migrations. `attendance_status`, `leave_type`, `approval_status`, etc. value sets are **pending** (not asserted). 

## Relevant database design details

- `attendance`: `attendance_id` PK; `member_id` FK; `attendance_date`; `attendance_status`; `check_in_at`; `check_out_at`; `notes`; `created_at`; **UNIQUE(member_id, attendance_date)**; CHECK check_out≥check_in. 
- `leave_requests`: `leave_id` PK; `member_id` FK; `leave_type`; `start_date`; `end_date`; `reason`; `approval_status` (proposed `pending/approved/rejected`, pending); `reviewed_by` FK→users; `reviewed_at`; `review_remarks`; `created_at`; `updated_at`; **CHECK end_date≥start_date**. 
- Cardinality: `members` 1:N both. No separate attendance-session table (pending). 

## Diagram (Mermaid)

```mermaid
erDiagram
    members ||--o{ attendance : "has"
    members ||--o{ leave_requests : "submits"
    users ||--o{ leave_requests : "reviews"

    attendance {
        integer attendance_id PK
        integer member_id FK
        date attendance_date
        varchar attendance_status
        timestamptz check_in_at
        timestamptz check_out_at
        text notes
        timestamptz created_at
    }

    leave_requests {
        integer leave_id PK
        integer member_id FK
        varchar leave_type
        date start_date
        date end_date
        text reason
        varchar approval_status
        integer reviewed_by FK
        timestamptz reviewed_at
        text review_remarks
        timestamptz created_at
        timestamptz updated_at
    }
```

### External references (not defined here; pending Member 2 / Member 1)
- `members.member_id`, `users.user_id`. Confirmed term "student"; final name/PK pending. No parent tables created; nothing invented. 

## Pending decisions

- [ ] Confirm `attendance_status`, `leave_type`, `approval_status` enumerations; attendance-session model; `reviewed_by`/`reviewed_at`; `updated_at`; check-out/notes requirement; `members` vs `student` naming; PK official approval; leave `reason` nullable; reviewer role(s). 
- [ ] Confirm no confirmed attendance/leave business rules are added.

---

## database-diagrams/authentication-erd.md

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

---

## database-diagrams/complete-erd.md

# Complete ER Diagram

## Purpose

Show the full Club Tracking System entity-relationship diagram across all modules once entities, attributes, keys, relationships, and cardinality are confirmed.

## Scope

- All entities and relationships for the complete system.

## Status

**Diagram not yet designed.** This file is a placeholder.

**TODO: The complete ERD must be designed and reviewed before it is added here.**

- No diagram is included yet; nothing unapproved is drawn.
- When added, use **Mermaid ER diagram syntax** (`erDiagram`) where appropriate.
- Base entities/relationships on confirmed project rules only; see `database-docs/phase2/`.

## Relevant database design details

- Placeholder only; no diagram content yet; no entities, attributes, keys, or relationships are asserted.
- Design inputs: confirmed project rules in `database-docs/phase1/business_rules.md`, Phase 2 analysis in `database-docs/phase2/`, and module docs in `modules/`.
- Target output format when added: Mermaid `erDiagram`.

## Pending decisions

- [ ] Entity list, attributes, keys, relationships, cardinality.
- [ ] ERD review sign-off.
- [ ] Mermaid ERD content.

---

## database-diagrams/member-erd.md

# Member ER Diagram

**Member 2 – Member Management** · PostgreSQL + Prisma · **PROPOSED** pending Member-1 + team. `schema.prisma`, migrations, other ERDs untouched. 

## Purpose

Member profile + team + section + skills. `members`, `member_skills`; conditional `skills`; `users`. Confirmed: one team; one section in team; sections Frontend/Backend/Database; individual login. 

## Scope

- `members` (student; `members` vs `students` pending; `member_id` vs `student_id`.) 
- `teams`,`sections` external references; pending Member1/3; team→section. 
- `member_skills` simple vs normalized `skills`. 
- `member_status`,`student_usn`,`department`,`phone`,`joining_date`, timestamps proposed + pending. 

## Status
**PROPOSED – not yet designed-approved;** Mermaid render + review pending. 

## Relevant database design details
- `users` **1:1** `members`. 
- `teams` **1:N** `members`. `sections` **1:N** `members`. `teams` **1:N** `sections`. 
- `members` **1:N** `member_skills`. `skills` **1:N** `member_skills`; `members` **M:N** `skills`. 
- No duplicate `member_skills`. Section→team match. 

```mermaid
erDiagram
    users ||--o| members : "has profile"
    teams ||--o{ members : "has"
    sections ||--o{ members : "contains"
    teams ||--o{ sections : "has"
    members ||--o{ member_skills : "has"
    skills ||--o{ member_skills : "linked"

    users {
        integer user_id PK
        varchar name
        varchar email UK
    }

    members {
        integer member_id PK
        integer user_id FK
        varchar student_usn UK
        varchar department
        varchar phone
        date joining_date
        varchar member_status
        integer team_id FK
        integer section_id FK
        timestamptz created_at
        timestamptz updated_at
    }

    teams {
        integer team_id PK
        varchar name
    }

    sections {
        integer section_id PK
        integer team_id FK
        varchar name
    }

    member_skills {
        integer member_skill_id PK
        integer member_id FK
        integer skill_id FK
        varchar skill_name
        varchar skill_level
    }

    skills {
        integer skill_id PK
        varchar name UK
    }
```

**Simple vs normalized `member_skills`.** Simple: `member_skills(member_skill_id, member_id, skill_name, skill_level)`, `UNIQUE(member_id,skill_name)`; drop `skills`. Normalized: `member_skills(member_id,skill_id,skill_level)`, `UNIQUE(member_id,skill_id)`, `skills`. Shown diagram includes conditional `skills` + `skill_id`, while `skill_name` noted for simple. `skills` not created if simple chosen; **not unsupported** if chosen; pending. 

## Confirmed
**[CONFIRMED]** individual login; one team; one section in team; Frontend/Backend/Database. **[PROPOSED]** `members`,`member_skills`,`skills`, attributes. **[PENDING]** parent key names/types; `student_usn` + UNIQUE; `member_status`; `skill_level`. 

## Pending decisions
- [ ] members vs students; PK name/type; `user_id`; `team_id`,`section_id`; section→team; `student_usn`; `member_status`; `department`,`phone`,`joining_date`; timestamps; `member_skills` simple/normalized; `skill_level`; `skills`; FK policy; render + review.

---

## database-diagrams/progress-erd.md

# Progress ER Diagram

**Member 3 – Daily Progress Tracking** · PostgreSQL + Prisma · **PROPOSED** pending Member1 + team. `complete-erd`,`schema.prisma`,migrations,other-members untouched. No invented rules. 

## Purpose

`progress_updates`, confirmed daily-update + immutable + uniqueness + visibility; reconcile `submissions`; keys + relationships + cardinality. 

## Scope

**Confirmed:** daily work update; one per student per task per day; no edit after submission; Admin all; PM managed; TL own team across all sections; student own; Admin+PM+TL review/approve. **Proposed:** `progress_updates` attrs `progress_id`,`assignment_id`,`work_date`,`completion_percentage`,`work_description`,`created_at`; `member_id`,`task_id`. `progress_updates` + `submissions`. 

## Status
PROPOSED; render + Member1 review + `progress_updates`/`submissions` reconciliation pending. 

## Relevant database design details
- `UNIQUE(member_id,task_id,work_date)` [alternate `assigned_to_member_id`; `student_id`; `assignment_id`; `UNIQUE(assignment_id,work_date)`; `UNIQUE(member_id,task_id,work_date)`.] 
- insert-only + `CHECK 0<=completion_percentage<=100`. `work_date` DATE + day boundary. `created_at`. no overwrite. 
- visibility queries `members.team_id`,`members.section_id`,`projects.manager_user_id`,`project_teams`, `members.user_id`. 

```mermaid
erDiagram
    members ||--o{ progress_updates : "submits"
    tasks ||--o{ progress_updates : "has"
    assignments ||--o{ progress_updates : "has"
    members ||--o{ tasks : "assigned"
    projects ||--o{ tasks : "contains"
    teams ||--o{ members : "has"
    sections ||--o{ members : "contains"

    progress_updates {
        integer progress_id PK
        integer member_id FK
        integer task_id FK
        integer assignment_id FK
        date work_date
        integer completion_percentage
        text work_description
        timestamptz created_at
    }

    members {
        integer member_id PK
        integer user_id FK
        integer team_id FK
        integer section_id FK
    }

    tasks {
        integer task_id PK
        integer project_id FK
        integer assigned_to_member_id FK
    }

    assignments {
        integer task_assignment_id PK
        integer task_id FK
        integer member_id FK
    }

    projects {
        integer project_id PK
        integer manager_user_id FK
    }

    teams {
        integer team_id PK
    }

    sections {
        integer section_id PK
        integer team_id FK
        varchar name
    }

    submissions {
        integer submission_id PK
        integer task_id FK
        integer member_id FK
    }
```

**`assignments`** conditional (vs. `task_id`,`member_id` on `progress_updates`). **`submissions`** separate [pending]. 

**`UNIQUE(member_id,task_id,work_date)`. No `UNIQUE` on `progress_id`. `submissions` reconciliation.** 

## Confirmed + proposed + pending
Confirmed listed; proposed attr + model separated. 

## Pending
final table name; `assignment_id`; `member_id`,`task_id`,`student_id`; `work_date`; `completion_percentage`; `work_description`; `created_at`,`submitted_at`; `UNIQUE`; immutable enforcement; `submissions`; `progress` vs `submissions`. render + review.

---

## database-diagrams/project-erd.md

# Project ER Diagram

**Member 3 – Project Management** · PostgreSQL + Prisma · **PROPOSED** pending Member1 + team. `complete-erd`, `schema.prisma`, migrations + other members untouched. No unapproved final schema; no invented rules. 

## Purpose

Projects + project-teams + project-manager + project-history subset; relationships + cardinality + keys. 

## Scope

**Confirmed:** Admin + PM create projects; PM views managed + progress; projects connected to teams [task-stated; model pending]; per-student one active project; project status. **Proposed:** `projects`,`project_teams`,`project_managers`,`project_history`; `projects.manager_user_id`,`projects.created_by`,`project_status`,`start_date`,`end_date`. `teams`,`users`,`members`,`tasks`. 

## Status
PROPOSED diagram; Mermaid render + Member1 review pending. 

## Relevant database design details
`projects` PK `project_id`; `project_teams` M:N + no-dup; `manager_user_id→users`; `created_by→users`; `projects`1:N`tasks`. **One active project per member is enforced in teams/progress membership, not by `project_teams`.** 

```mermaid
erDiagram
    users ||--o{ projects : "created"
    users ||--o{ projects : "managed"
    users ||--o{ project_teams : "assigned"
    projects ||--o{ project_teams : "connected"
    teams ||--o{ project_teams : "connected"
    projects ||--o{ tasks : "contains"
    projects ||--o{ progress_updates : "tracks"
    projects ||--o{ documents : "related"
    projects ||--o{ project_managers : "has"
    projects ||--o{ project_history : "records"
    users ||--o{ project_managers : "manages"

    projects {
        integer project_id PK
        varchar project_name
        text description
        integer manager_user_id FK
        integer created_by_user_id FK
        date start_date
        date end_date
        varchar project_status
        timestamptz created_at
        timestamptz updated_at
    }

    project_teams {
        integer project_team_id PK
        integer project_id FK
        integer team_id FK
        timestamptz assigned_at
        timestamptz removed_at
    }

    project_managers {
        integer project_manager_id PK
        integer project_id FK
        integer manager_user_id FK
        timestamptz assigned_at
        timestamptz revoked_at
    }

    project_history {
        integer project_history_id PK
        integer project_id FK
        varchar event_type
        integer changed_by_user_id FK
        text old_value
        text new_value
        timestamptz changed_at
    }

    teams {
        integer team_id PK
        varchar team_name
    }

    users {
        integer user_id PK
        varchar name
    }

    tasks {
        integer task_id PK
        integer project_id FK
        integer assigned_to_member_id FK
    }

    progress_updates {
        integer progress_id PK
        integer member_id FK
        integer task_id FK
        date work_date
    }

    documents {
        integer document_id PK
        integer project_id FK
    }
```

**Optional** `project_managers`,`project_history`; `documents` Member4; `progress_updates` reconciliation pending; `project_teams`; `UNIQUE(project_id,team_id)`. 

## Confirmed + proposed + pending
Confirmed rules listed; proposed attrs + model tagged. 

## Pending
status; `manager_user_id`; `created_by`; dates; `project_teams`; `project_managers`; history vs `audit_logs`; `projects`1:N`teams`; `UNIQUE(project_name)`; FK policy; render + review.

---

## database-diagrams/task-erd.md

# Task ER Diagram

**Member 3 – Task Management** · PostgreSQL + Prisma · **PROPOSED** pending Member1 + team. `complete-erd`, `schema.prisma`, migrations, other members untouched. No invented rules. 

## Purpose

Tasks + assignments + comments + progress + submissions + review; relationships + cardinality + keys. 

## Scope

**Confirmed:** PM + TL create + assign; **task→one student**; task→project; multi tasks/student in one project; student one project at a time; Admin + PM + TL review/approve completed; task `title`,`description`,`assigned date`,`deadline`,`priority`,`status`,`project`. **Proposed:** `tasks`,`task_assignments`,`task_comments`,`reviewed_*`, `progress_updates`,`submissions`. 

## Status
PROPOSED; render + Member1 review pending. 

## Relevant database design details
`tasks.assigned_to_member_id` + `UNIQUE(task_id)` `task_assignments` alternative; **no M:N**; review vs `submission_reviews`. 

```mermaid
erDiagram
    projects ||--o{ tasks : "contains"
    members ||--o{ tasks : "assigned"
    users ||--o{ tasks : "created"
    users ||--o{ tasks : "assigned_by"
    users ||--o{ tasks : "reviewed_by"
    tasks ||--o{ task_comments : "has"
    tasks ||--o{ progress_updates : "has"
    tasks ||--o{ submissions : "has"
    tasks ||--o{ task_assignments : "has"
    members ||--o{ task_assignments : "assigned"
    users ||--o{ task_comments : "writes"

    tasks {
        integer task_id PK
        integer project_id FK
        varchar title
        text description
        integer assigned_to_member_id FK
        integer created_by_user_id FK
        integer assigned_by_user_id FK
        timestamptz assigned_at
        timestamptz deadline
        varchar priority
        varchar task_status
        integer reviewed_by_user_id FK
        timestamptz reviewed_at
        timestamptz created_at
        timestamptz updated_at
    }

    task_assignments {
        integer task_assignment_id PK
        integer task_id FK
        integer member_id FK
        integer assigned_by_user_id FK
        timestamptz assigned_at
        timestamptz unassigned_at
    }

    task_comments {
        integer task_comment_id PK
        integer task_id FK
        integer comment_by_user_id FK
        text comment_text
        timestamptz created_at
        timestamptz updated_at
    }

    progress_updates {
        integer progress_id PK
        integer task_id FK
        integer member_id FK
        date work_date
        integer completion_percentage
    }

    submissions {
        integer submission_id PK
        integer task_id FK
        integer member_id FK
        timestamptz submitted_at
    }

    members {
        integer member_id PK
    }

    projects {
        integer project_id PK
    }

    users {
        integer user_id PK
    }
```

**Conditional `task_assignments`.** **Confirmed `task→student` cannot create M:N.** `task_comments`. Review `approved`/`rejected`; not asserted. 

## Confirmed + proposed + pending
Confirmed marked; proposed attrs marked in `tasks.md`. 

## Pending
`assigned_to_member_id`,`task_assignments`,`task_comments`,`priority`,`task_status`,`deadline`,`assigned_at`,`review`,`reviewed_*`,`submission_reviews`,`progress_updates`. FK policy. render + review.

---

## modules/attendance.md

# Attendance Management Module

**Member 4 – Attendance Management and Club Activities**
**Technology:** PostgreSQL + Prisma ORM (Node.js + TypeScript)
**Status:** Proposed Member-4 design, **pending team confirmation and Member 1 integration review**. No confirmed project business rules exist for this module beyond those noted; **nothing is invented**; nothing applied to `schema.prisma`; no migrations; SQL not executed.

## 1. Module overview

Attendance Management records member attendance with full history. Core entity `attendance`. Related DDL in `database/database-scripts/member4-tables.sql`; ERD in `database/database-diagrams/attendance-erd.md` (includes leave management). No separate attendance-session entity is required by this task; session modeling is **pending**.

## 2. Purpose

Store daily attendance per member, preserve attendance history, prevent duplicate records for the same member and attendance session/date (per approved rules — **none finalized**), and identify who can record/view attendance. Distinct from Leave Management (this module) and from meeting attendance (`meeting_attendees`, see `meetings.md`).

## 3. Functional requirements

- Record attendance for a valid member. **[confirmed: every student has an individual login; membership model pending]**
- Attendance fields: attendance id, member id, attendance date, attendance status, check-in date/time; check-out date/time **only if required**; notes **if required**; created timestamp. **[check-out/notes optionality pending]**
- Prevent duplicate attendance records for the same member and attendance session/date according to approved attendance rules. **[approved rules pending; implemented as UNIQUE(member_id, attendance_date); session modeling pending]**
- Support attendance history (no overwriting).
- Identify who can record attendance and who can view attendance (**pending** role rules; not invented).
- Apply appropriate constraints and indexes.
- **Not assumed:** location tracking, GPS verification, check-out, notes — **pending**.

## 4. Actors and permissions

- **Student/member:** own attendance history **visibility is pending**; confirmed general rule: students view only own progress (BR-17, progress) — does **not** automatically grant attendance views. No confirmed attendance permission rule. **[pending]**
- **Team Leader / Admin / Project Manager / attendance recorder role:** who can record/view attendance **pending**; not invented. Confirmed roles exist (Admin, Project Manager, Team Leader, Student) but attendance-specific permissions are **not** confirmed.

## 5. Entity descriptions

- **`attendance`** — one record per member per attendance occasion/date. Owns surrogate PK `attendance_id`; references `members(member_id)`. *(Parent `members` is Member-2-owned; final name/PK pending; not created here.)*

## 6. Complete table definitions

### `attendance`
| Column | PostgreSQL type | Description | Null | Default |
|---|---|---|---|---|
| `attendance_id` | `INTEGER` (`GENERATED BY DEFAULT AS IDENTITY`) | PK; Member-1 proposal, not approved | NOT NULL | identity |
| `member_id` | `INTEGER` | FK → `members(member_id)` (pending) | NOT NULL | — |
| `attendance_date` | `DATE` | attendance date | NOT NULL | — |
| `attendance_status` | `VARCHAR(50)` | status; **enumeration pending** | NOT NULL | — |
| `check_in_at` | `TIMESTAMPTZ` | check-in time | NULL | — |
| `check_out_at` | `TIMESTAMPTZ` | check-out; **only if required; pending** | NULL | — |
| `notes` | `TEXT` | **if required; pending** | NULL | — |
| `created_at` | `TIMESTAMPTZ` | creation timestamp | NOT NULL | `now()` |

## 7. Column descriptions and data types
See §6. PostgreSQL-compatible types. `attendance_status` value set **not** constrained (no invented statuses). Prisma-compatible mapping is conceptual; `schema.prisma` **not** modified.

## 8. PK and FK details
- **PK:** `attendance_id` INTEGER identity (Member-1 proposal, pending approval).
- **FK:** `member_id → members(member_id)` INTEGER, **pending** parent; `ON DELETE RESTRICT ON UPDATE CASCADE` protects history; parent **not** created here. Confirmed term "student"; final table name pending (Member 2).

## 9. Relationships and cardinalities
- `members` **1:N** `attendance` (a member has many attendance records; each record one member). *(Member 2; pending.)*
- `attendance` N:1 `members`. Participation: `member_id` mandatory.
- (Leave management is a separate table in the same ERD; see `leave-management.md`.)
- `meeting_attendees` is a **separate** meeting-attendance relationship (see `meetings.md`); not mixed with `attendance`.

## 10. Constraints
- **PK** `attendance_id`. **FK** `member_id`.
- **NOT NULL:** `member_id`, `attendance_date`, `attendance_status`, `created_at`.
- **UNIQUE:** `uq_attendance_member_date (member_id, attendance_date)` — prevents duplicate per member+date; **session modeling pending**.
- **CHECK:** `chk_attendance_checkout` check_out ≥ check_in when both present.
- **DEFAULT:** `created_at = now()`.
- `attendance_status` enumeration **not** constrained (pending).

## 11. Indexing recommendations
- `idx_attendance_member_id`, `idx_attendance_date`, `idx_attendance_status`; UNIQUE `(member_id, attendance_date)`. FK index on `member_id`. Index `check_in_at`/`check_out_at` only if queried (pending).

## 12. Business rules
**No confirmed attendance business rules.** Only task-stated requirements + confirmed global rules (BR-01 individual login; member-team/section facts). **Not invented:** location/GPS, check-out, notes, status values, who-can-record, session rules. Everything unconfirmed is pending. No confirmed project rule is created/changed.

## 13. Example use cases
- Record a member's `Present`/`Absent`-style status for `attendance_date` **[status value pending]**; reject a duplicate for same member + date; review attendance history; query by member/date. Concrete status strings are **not** asserted.

## 14. Validation requirements
- `member_id` must reference existing `members` **[pending parent]**; `attendance_date` valid; status required; no duplicate (member,date); check-out ≥ check-in; appropriate types; FK type compatibility; history preserved (no destructive update); SQL valid PostgreSQL; order respects dependency; ERD matches SQL.

## 15. Dependencies on other modules
- **Member 1:** PK approval; integration; naming; `members` parent resolution; central `schema.prisma` (not touched); migrations (not created).
- **Member 2:** `members`/`users` + `member_id` finalization; member-team/section links.
- **Member 3:** none required for this table.
- **Member 4 (own):** separate from `leave_requests` + `meeting_attendees`.

## 16. Pending decisions
- [ ] Approved attendance business rules; `attendance_status` enumeration; session modeling; duplicate-rule wording.
- [ ] check-out required?; notes required?; location/GPS? (not assumed).
- [ ] who can record/view attendance; exact role strings; `recorded_by`/`marked_by` column need.
- [ ] `members` vs confirmed "student" table name + `member_id` PK; PK official approval; `ON DELETE` policy; `updated_at`; `created_at` naming.
- [ ] Prisma model integration (not applied); final DB review.

*See `database/database-scripts/member4-tables.sql`. Confirmed vs. proposed vs. pending are explicitly separated; nothing invented.*

---

## modules/authentication.md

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

---

## modules/communication.md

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

---

## modules/documents.md

# Document Management Module

**Member 4 - Attendance Management and Club Activities**
**Technology:** PostgreSQL + Prisma ORM (Node.js + TypeScript)
**Status:** Proposed Member-4 design, **pending team confirmation and Member 1 integration review**. No confirmed business rules beyond noted; **nothing is invented**; nothing applied to `schema.prisma`; no migrations; SQL not executed.

## 1. Module overview

Document Management stores metadata for uploaded files (not the binary blobs by default). Core table `documents`. DDL in `database/database-scripts/member4-tables.sql`; ERD in `database/database-diagrams/activities-erd.md`. This module covers **general club documents and project-related documents**; it is **not** task-submission evidence.

## 2. Purpose

Record document id, title, description, file name, file URL/storage reference, file type, uploader, related project (where applicable), related member (where applicable), document status (if required), upload timestamp. Identify owner/uploader; support **project-related document uploads**; define project/member association; identify access permissions; avoid unnecessary duplicate records. **Not assume every document links to both project and member.**

## Member 3 check (submission design) — performed

Inspected **Member 3 `database/modules/submissions.md`** + `progress.md` + `tasks.md` + `projects.md` (read-only). Findings:
- Member 3 **submissions** = **student-submitted daily work updates**; confirmed BR-10..12; **one daily update per student per task per day; cannot be edited after submission**; review/approval by Admin/Project Manager/Team Leader. **Not a file store.**
- **No `submission_files` table exists** in Member 3's current docs; exact submission-file model is **pending**; Member 3 itself flags *"clarify whether student-uploaded documents are separate from daily updates"* and `submissions` vs `progress` naming.
- Therefore I **do not duplicate submission files or task attachments**; I do **not** create or assume `submission_files`; my `documents` does not recreate Member-3 tables. (No claim `submission_files` exists.)

### Distinction: general project documents vs. task submission files
- **This module `documents`:** general club documents + **project-related documents** uploaded by students (**confirmed BR-18**); optional `project_id` (Member 3); optional `member_id`; storage metadata; **not required** to be tied to a task; **not** a daily-work-update record.
- **Task submission evidence / daily work updates (Member 3):** `submissions` (daily updates) + any task submission-file storage **owned by Member 3** (pending; **not created here**); **separate** from `documents`. Whether a student document may also serve as submission evidence, or shared references are allowed, is a **pending** Member-1/Member-3 integration decision; I do not merge schemas.
- **Confirmed globals remain:** BR-10..12 (daily updates immutable) + BR-18 (students upload project-related documents). No new rule invented.

## 3. Functional requirements

- `documents`: id, title, description, file name, file URL or storage reference, file type, uploaded by, related project (nullable), related member (nullable), upload date, status (if required).
- **Confirmed BR-18:** **Students can upload project-related documents.** **[student-uploader model pending; `uploaded_by`→users/members pending]**
- project linkage `project_id→projects` (Member 3; nullable); member linkage `member_id→members` (nullable); **not both required**.
- Access permissions **pending** (app-level + Member 1); **not invented**.
- No duplicate rule invented; PK prevents duplicates; storage backend pending; no binary blob column by default; **no duplication of Member-3 submission files/task attachments**.
- No unsupported fields.

## 4. Actors and permissions
- **uploaded_by→users**: owner/uploader. Confirmed students can upload project-related documents; exact uploader reference + permissions **pending**. **No invented access model.** `document_status` optional pending. Access to submission evidence is **Member 3**, not here.

## 5. Entity descriptions
- **`documents`** (PK `document_id`; nullable `project_id→projects`, `member_id→members`, `document_status`; `uploaded_by→users` NOT NULL). *(Parents pending; not created.)*

## 6. Complete table definitions

### `documents`
| Column | Type | Null | Default |
|---|---|---|---|
| `document_id` INTEGER identity | PK (proposal) | NOT NULL | identity |
| `title` VARCHAR(255) | NOT NULL | - |
| `description` TEXT | NULL | - |
| `file_name` VARCHAR(255) | NOT NULL | - |
| `file_url` VARCHAR(2048) | NOT NULL (URL or storage ref; storage pending) | - |
| `file_type` VARCHAR(100) | NULL | - |
| `uploaded_by` INTEGER -> `users.user_id` (pending) | NOT NULL | - |
| `project_id` INTEGER -> `projects.project_id` (Member 3; pending) | NULL | - |
| `member_id` INTEGER -> `members.member_id` (pending) | NULL | - |
| `document_status` VARCHAR(50) | NULL (if required; enum pending) | - |
| `upload_date` TIMESTAMPTZ | NOT NULL | `now()` |

## 7. Column descriptions and data types
PostgreSQL-compatible. `file_url` holds URL/storage reference, **not** blob. No invented enums. Prisma-compatible conceptually; `schema.prisma` not modified. See `member4-tables.sql`.

## 8. PK and FK details
- PK `document_id` INTEGER identity (proposal, pending).
- FKs INTEGER-compatible: `uploaded_by→users` `ON DELETE RESTRICT ON UPDATE CASCADE`; `project_id→projects` `ON DELETE SET NULL ON UPDATE CASCADE`; `member_id→members` `ON DELETE SET NULL ON UPDATE CASCADE`. Parents `users`(M2),`members`(M2),`projects`(M3) **pending**; **not created**; nothing invented.

## 9. Relationships and cardinalities
- `users` **1:N** `documents.uploaded_by`; `projects` **1:N** `documents.project_id` (nullable; Member 3); `members` **1:N** `documents.member_id` (nullable). Project-member linkage **not** assumed. **Separate** from Member-3 `submissions` + any task submission-file table; not duplicated.

## 10. Constraints
- PK/FK; **NOT NULL:** `title`,`file_name`,`file_url`,`uploaded_by`,`upload_date`; **DEFAULT** `upload_date=now()`; **UNIQUE:** none invented; **CHECK:** none invented (status enum pending). FK `ON DELETE SET NULL` optional links; `RESTRICT` uploader.

## 11. Indexing recommendations
`idx_documents_uploaded_by`,`idx_documents_project_id`,`idx_documents_member_id`,`idx_documents_upload_date`,`idx_documents_file_type`. FK indexes. Search on title pending. No duplicate uniqueness invented.

## 12. Business rules
**Only confirmed BR-18** (students can upload project-related documents) + confirmed globals; **BR-10..12 daily updates (Member 3) not merged.** **Not invented:** file-type/size limits, storage backend, access permissions, `document_status` set, `documents` vs task submission-file exactness. Pending. General club docs separate from task submission evidence.

## 13. Example use cases
Student uploads project document with `project_id`; upload member-related doc with `member_id` only; upload general club doc with neither; list by uploader/project; pending status. Concrete strings pending. (Daily-update submission evidence → Member 3.)

## 14. Validation requirements
valid `uploaded_by`/`project_id`/`member_id`; required NOT NULL; FK compatibility; no invented uniqueness; SQL valid; order respects dependency; ERD matches SQL; **separate from Member-3 submissions + task submission files; no duplication.**

## 15. Dependencies on other modules
**Member 1:** PK; naming; integration; schema; migrations; access-control decision. **Member 2:** `users`,`members`. **Member 3:** `projects`; **`submissions.md` checked**; clarify `documents` vs task submission files + `submission_files` (not created); `submissions` vs `progress`. **Member 4:** `meetings` refs; `activities` refs.

## 16. Pending decisions
- [ ] `document_status` set; `documents` naming; `file_url` vs `storage_reference`; storage backend; file-type/size rules; access permissions; `uploaded_by`→users vs members; `project_id`/`member_id` requirement; `documents` vs task submission files separation; shared references; `title` naming; PK approval. (Member 3 submission design checked; `submission_files` pending + not created.)

---

## modules/leave-management.md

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

---

## modules/meetings.md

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

---

## modules/member2-prisma-proposal.prisma

```prisma

// ============================================================================
// TEAM ALGEBRA - CLUB TRACKING SYSTEM
// MEMBER 2 - AUTHENTICATION AND MEMBER MANAGEMENT
//
// FILE: member2-prisma-proposal.prisma
//
// STATUS: PROPOSED - FOR MEMBER 1 ARCHITECTURE REVIEW
//
// IMPORTANT:
// 1. This is a separate proposal file.
// 2. Do NOT replace database/prisma/schema.prisma.
// 3. Do NOT generate migrations from this file.
// 4. Do NOT execute database commands using this proposal.
// 5. Primary-key conventions and FK deletion policies are PENDING.
// 6. Relations to Member-3 Team and Section models are not yet integrated.
// 7. Multi-role support and permission requirements require team approval.
//
// DATABASE: PostgreSQL
// ORM: Prisma
// ============================================================================

generator client {
  provider = "prisma-client-js"
}

datasource db {
  provider = "postgresql"
  url      = env("DATABASE_URL")
}

// ============================================================================
// USER MANAGEMENT
// ============================================================================

model User {
  user_id       Int      @id @default(autoincrement())
  name          String
  email         String   @unique @db.VarChar(255)
  password_hash String   @db.VarChar(255)
  account_status String  @db.VarChar(50)
  created_at    DateTime @default(now())
  updated_at    DateTime @updatedAt

  // One User may have one associated Member record.
  member Member?

  // PROPOSED: Multiple roles per user.
  // Retain only if approved by the team.
  user_roles UserRole[]

  @@map("users")
}

// ============================================================================
// ROLE MANAGEMENT
//
// Confirmed application roles:
// Admin, Student, Project Manager, Team Leader.
//
// Exact stored role strings and multi-role support are PENDING.
// ============================================================================

model Role {
  role_id     Int      @id @default(autoincrement())
  name        String   @unique @db.VarChar(50)
  description String?
  created_at  DateTime @default(now())
  updated_at  DateTime @updatedAt

  user_roles       UserRole[]
  role_permissions RolePermission[]

  @@map("roles")
}

// ============================================================================
// PERMISSION MANAGEMENT
//
// PROPOSED: Retain only if the team approves granular permissions.
// ============================================================================

model Permission {
  permission_id Int      @id @default(autoincrement())
  name          String   @unique @db.VarChar(100)
  description   String?
  module        String?  @db.VarChar(50)

  role_permissions RolePermission[]

  @@map("permissions")
}

// ============================================================================
// USER ROLE MAPPING
//
// PROPOSED: Supports multiple roles per user.
// Multi-role requirement is PENDING.
//
// onDelete/onUpdate policies are REVIEW PLACEHOLDERS.
// They are NOT approved referential-action decisions.
// ============================================================================

model UserRole {
  user_role_id Int      @id @default(autoincrement())
  user_id      Int
  role_id      Int
  created_at   DateTime @default(now())

  // Optional audit reference.
  // FK relationship to assigned_by is pending.
  assigned_by Int?

  user User @relation(
    fields: [user_id],
    references: [user_id],
    onDelete: Restrict,
    onUpdate: Cascade
  )

  role Role @relation(
    fields: [role_id],
    references: [role_id],
    onDelete: Restrict,
    onUpdate: Cascade
  )

  // A user cannot receive the same role twice.
  @@unique([user_id, role_id])

  // The unique composite index already supports queries
  // beginning with user_id. No separate user_id index proposed.
  //
  // role_id is not the leading column of the unique index,
  // so a separate role_id index is retained.
  @@index([role_id])

  @@map("user_roles")
}

// ============================================================================
// ROLE PERMISSION MAPPING
//
// PROPOSED: Requires confirmation of granular permission requirements.
// ============================================================================

model RolePermission {
  role_permission_id Int      @id @default(autoincrement())
  role_id            Int
  permission_id      Int
  created_at         DateTime @default(now())

  role Role @relation(
    fields: [role_id],
    references: [role_id],
    onDelete: Restrict,
    onUpdate: Cascade
  )

  permission Permission @relation(
    fields: [permission_id],
    references: [permission_id],
    onDelete: Restrict,
    onUpdate: Cascade
  )

  // Prevent duplicate permission assignment to the same role.
  @@unique([role_id, permission_id])

  // role_id is already the leading column of the unique index.
  // permission_id index is retained for reverse lookups.
  @@index([permission_id])

  @@map("role_permissions")
}

// ============================================================================
// MEMBER MANAGEMENT
//
// CONFIRMED REQUIREMENTS:
// 1. Each student has an individual login.
// 2. Each student belongs to one team.
// 3. Each student belongs to one section within that team.
// 4. Team sections: Frontend, Backend, Database.
//
// PENDING:
// - Final table naming: members or students.
// - Final primary-key convention.
// - Team and Section model integration.
// - Section-to-team consistency enforcement.
// - Student USN requirement and format.
// - Member status values and defaults.
// ============================================================================

model Member {
  member_id Int @id @default(autoincrement())

  // One-to-one relationship with User.
  user_id Int @unique

  // PENDING: Confirm whether every student must have a USN.
  // Uniqueness is proposed; requiredness is not assumed.
  student_usn String? @unique @db.VarChar(50)

  // Additional member attributes are PROPOSED.
  department   String?   @db.VarChar(100)
  phone        String?   @db.VarChar(30)
  joining_date DateTime? @db.Date

  // Status values and default are PENDING.
  member_status String @db.VarChar(50)

  // Required references based on the one-team and one-section
  // requirements. Parent models belong to Member 3.
  team_id    Int
  section_id Int

  created_at DateTime @default(now())
  updated_at DateTime @updatedAt

  // Referential-action policy is a review placeholder.
  user User @relation(
    fields: [user_id],
    references: [user_id],
    onDelete: Restrict,
    onUpdate: Cascade
  )

  member_skills MemberSkill[]

  // Team and Section Prisma relations will be added only after
  // Member-3 model names, primary keys and inverse relations
  // have been reviewed and approved.
  //
  // Scalar FK fields alone do not create database foreign keys.
  // These references must be integrated before final schema approval.

  @@index([team_id])
  @@index([section_id])
  @@index([member_status])

  @@map("members")
}

// ============================================================================
// MEMBER SKILLS
//
// PROPOSED SIMPLE VERSION:
// Store skill names directly against each member.
//
// ALTERNATIVE NORMALIZED VERSION:
// skills + member_skills(member_id, skill_id, skill_level).
//
// Final design is PENDING.
// ============================================================================

model MemberSkill {
  member_skill_id Int @id @default(autoincrement())

  member_id  Int
  skill_name String  @db.VarChar(100)
  skill_level String? @db.VarChar(50)

  // Deletion policy is PENDING.
  // Restrict is used as a review placeholder instead of Cascade.
  member Member @relation(
    fields: [member_id],
    references: [member_id],
    onDelete: Restrict,
    onUpdate: Cascade
  )

  // Prevent duplicate skill names for one member.
  @@unique([member_id, skill_name])

  // Composite unique index already supports member_id lookups.
  // No additional member_id index is proposed.

  @@map("member_skills")
}

// ============================================================================
// ARCHITECTURE REVIEW REGISTER
// ============================================================================
//
// CONFIRMED:
// - Individual student login.
// - One team per student.
// - One section per student within that team.
// - Frontend, Backend and Database sections.
// - Application roles: Admin, Student, Project Manager, Team Leader.
//
// PENDING:
// 1. INTEGER identity primary-key convention.
// 2. Final naming: members or students.
// 3. Final naming of user_id and member_id.
// 4. Whether multiple roles per user are supported.
// 5. Whether granular permissions are required.
// 6. Whether student_usn is mandatory.
// 7. USN format and validation rules.
// 8. User and Member account status values/defaults.
// 9. Team and Section relation integration with Member 3.
// 10. Section-to-team consistency enforcement.
// 11. Final foreign-key deletion/update policies.
// 12. MemberSkill simple or normalized design.
// 13. Skill-level representation.
// 14. Whether assigned_by requires a User foreign key.
//
// IMPORTANT:
// No unresolved decision above is treated as approved.
//
// ============================================================================
// END OF MEMBER 2 PROPOSAL
// ============================================================================
``````

---

## modules/member3-prisma-proposal.prisma

```prisma
// ============================================================================
// MEMBER 3 – PROPOSED Prisma-compatible model definitions (REVIEW ONLY)
// Club Tracking System – Projects, Teams, Tasks, Progress, Submissions
// ----------------------------------------------------------------------------
// STATUS: PROPOSED – pending Member 1 + team. NOT applied. 
// - Separate proposal. **Do NOT** replace or modify `database/prisma/schema.prisma`.
// - No migrations. No DB commands. No confirmed-rule changes. No invented rules.
// - Conventions proposed: `INTEGER` autoincrement; `<entity>_id`; snake_case;
//   timestamps; UNIQUE/CHECK/index; referential policy PENDING; canonical naming
//   pending; `members` vs `students`; `progress_updates` + `submissions`
//   reconciliation; `assigned_to_member_id` + `task_assignments`. 
// PostgreSQL + Prisma + Node.js + TypeScript.
// ============================================================================

generator client { provider = "prisma-client-js" } // match version at integration; not run
datasource db { provider = "postgresql"; url = env("DATABASE_URL") }

// ----------------------------------------------------------------------------
// PROJECTS
// Confirmed: Admin + PM create; PM views managed + progress; project status; 
// one active project per student; multi tasks per student in project.
// ----------------------------------------------------------------------------
model Project {
  project_id       Int      @id @default(autoincrement())
  project_name     String   @db.VarChar(255)
  description      String?
  manager_user_id  Int?     // project-manager relationship; NOT imply PM-only creation; Admin + PM; `manager_user_id`; pending
  created_by_user_id Int?   // creator; Admin + PM; pending
  start_date       DateTime? @db.Date
  end_date         DateTime? @db.Date
  project_status   String   @db.VarChar(50) // value set + DEFAULT pending; `project_status`. proposed not asserted
  created_at       DateTime @default(now())
  updated_at       DateTime @updatedAt // pending

  tasks            Task[]
  project_teams    ProjectTeam[]
  project_managers ProjectManager[] // optional
  project_history  ProjectHistory[] // optional; shared `audit_logs` pending
  // `manager`/`creator` User relations + inverse + `documents`,`progress` at integration.

  @@index([manager_user_id])
  @@index([created_by_user_id])
  @@index([project_status])
  @@index([start_date])
  @@index([end_date])
  // `end_date >= start_date` CHECK pending
  @@map("projects")
}

model ProjectTeam {
  project_team_id Int      @id @default(autoincrement())
  project_id      Int
  team_id         Int
  assigned_at     DateTime? // pending
  removed_at      DateTime? // pending
  created_at      DateTime @default(now())

  project Project @relation(fields: [project_id], references: [project_id], onDelete: Restrict, onUpdate: Cascade) // policy PENDING
  team    Team    @relation(fields: [team_id], references: [team_id], onDelete: Restrict, onUpdate: Cascade)

  @@unique([project_id, team_id])
  @@index([project_id])
  @@index([team_id])
  @@map("project_teams")
}

model ProjectManager { // PROPOSED; include if multi-manager/history; else `projects.manager_user_id`
  project_manager_id Int      @id @default(autoincrement())
  project_id         Int
  manager_user_id    Int
  assigned_at        DateTime? // pending
  revoked_at         DateTime? // pending

  project Project @relation(fields: [project_id], references: [project_id], onDelete: Restrict, onUpdate: Cascade)
  // `manager` User + inverse at integration

  @@index([project_id])
  @@index([manager_user_id])
  @@map("project_managers")
}

model ProjectHistory { // PROPOSED; reconcile shared `audit_logs` + `task_comments` + `progress_updates` + `submission_reviews` + Member4
  project_history_id Int      @id @default(autoincrement())
  project_id         Int
  event_type         String   @db.VarChar(50)
  changed_by_user_id Int? // pending
  old_value          String? // JSON/text; pending
  new_value          String?
  changed_at         DateTime @default(now())

  project Project @relation(fields: [project_id], references: [project_id], onDelete: Restrict, onUpdate: Cascade)

  @@index([project_id])
  @@map("project_history")
}

// ----------------------------------------------------------------------------
// TEAMS + SECTIONS + MEMBERSHIP
// Confirmed: team per student; section per student; Frontend/Backend/Database; 
// one active team; history + active separation; leaders; projects↔teams.
// `members` + `users` OWNED MEMBER 2; not recreated.
// ----------------------------------------------------------------------------
model Team {
  team_id       Int      @id @default(autoincrement())
  team_name     String   @db.VarChar(255) // `team_name` vs `name`; UNIQUE pending
  description   String?
  team_leader_id Int?    // FK→users.user_id OR `team_members.is_leader`; pending
  created_at    DateTime @default(now()) // pending
  updated_at    DateTime @updatedAt      // pending

  sections      Section[]
  team_members  TeamMember[] // if history; may conflict with `members.team_id`
  project_teams ProjectTeam[]
  // `members` confirmed/proposed `team_id`,`section_id`; inverse at integration

  @@index([team_leader_id])
  @@map("teams")
}

model Section {
  section_id   Int      @id @default(autoincrement())
  team_id      Int
  name         String   @db.VarChar(50) // `name` vs `section_name`; confirmed Frontend/Backend/Database
  created_at   DateTime @default(now()) // pending

  team Team @relation(fields: [team_id], references: [team_id], onDelete: Restrict, onUpdate: Cascade)

  // simple confirmed model may use enum + `members.section_name`; or `members.section_id`.
  // `members.section_id→section_id`; `section→team` match; inverse at integration.

  @@unique([team_id, name])
  @@index([team_id])
  @@map("sections")
}

model TeamMember { // PROPOSED history + active; reconcile `members.team_id`,`section_id`. NOT create `members`.
  team_member_id  Int      @id @default(autoincrement())
  member_id       Int
  team_id         Int
  section_id      Int? // confirmed `members.section_id`; NOT NULL currently in member2 proposal; pending
  membership_status String @db.VarChar(50) // proposed; value set + DEFAULT pending
  is_leader       Boolean? // leader alternative; pending
  team_role       String?  @db.VarChar(50) // pending; no invented
  joined_at       DateTime? // `joined_at`,`started_at`; `members.joining_date` separate; pending
  left_at         DateTime? // `left_at`,`ended_at`,`revoked_at`; pending
  created_at      DateTime @default(now())
  updated_at      DateTime @updatedAt

  team    Team    @relation(fields: [team_id], references: [team_id], onDelete: Restrict, onUpdate: Cascade)
  // `member Member`, `section Section`, `assigned_by` at integration

  @@index([member_id])
  @@index([team_id])
  @@index([section_id])
  @@index([membership_status])
  // active partial unique e.g. UNIQUE(member_id) WHERE active + left_at IS NULL 
  // OR `UNIQUE(member_id)` current-only; proposal only; not executed
  @@map("team_members")
}

// ----------------------------------------------------------------------------
// TASKS
// Confirmed: task→project; task→ONE student; multi tasks per student; PM+TL create+assign;
// Admin+PM+TL review/approve completed; one active project per member (projects/teams).
// ----------------------------------------------------------------------------
model Task {
  task_id               Int      @id @default(autoincrement())
  project_id            Int
  title                 String   @db.VarChar(255)
  description           String?
  assigned_to_member_id Int      // one assigned student; `assigned_student_id` pending; NOT M:N
  created_by_user_id    Int? // created/assigned authorization; pending
  assigned_by_user_id   Int? // `assigned_by`; `created_by` separate; pending
  assigned_at           DateTime? // `assigned_date`; type; pending
  deadline              DateTime? // `due_date`; `DATE` vs `TIMESTAMPTZ`; pending
  priority              String?   @db.VarChar(50) // pending; `{low,medium,high}` not asserted
  task_status           String    @db.VarChar(50) // value set + DEFAULT pending; `status`. proposed not asserted
  reviewed_by_user_id   Int? // `reviewed_by`; `approved_by`; Admin+PM+TL; pending
  reviewed_at           DateTime? // `review_date`; pending
  review_remarks        String?   // `reviewer_comments`,`rejection_reason`; pending
  created_at            DateTime @default(now())
  updated_at            DateTime @updatedAt

  project Project @relation(fields: [project_id], references: [project_id], onDelete: Restrict, onUpdate: Cascade)
  // `assigned Member`, `created_by`, `assigned_by`, `reviewed_by` + inverse at integration

  task_assignments TaskAssignment[] // optional history; UNIQUE(task_id) if current-assignment table
  task_comments    TaskComment[]
  progress_updates ProgressUpdate[]
  submissions      Submission[]
  // `submission_reviews` review task or submissions pending

  @@index([project_id])
  @@index([assigned_to_member_id])
  @@index([project_id, assigned_to_member_id])
  @@index([task_status])
  @@index([deadline])
  @@index([priority])
  @@index([created_by_user_id])
  @@index([assigned_by_user_id])
  @@index([reviewed_by_user_id])
  @@map("tasks")
}

model TaskAssignment { // PROPOSED; optional; don't contradict task→one currently assigned member
  task_assignment_id Int      @id @default(autoincrement())
  task_id            Int
  member_id          Int
  assigned_by_user_id Int? // pending
  assigned_at        DateTime? // pending
  unassigned_at      DateTime? // pending
  created_at         DateTime @default(now())

  task Task @relation(fields: [task_id], references: [task_id], onDelete: Cascade, onUpdate: Cascade) // policy PENDING
  // `member`, `assigned_by` at integration

  @@unique([task_id]) // only if `task_assignments` is canonical current assignment; otherwise history + pending
  @@index([task_id])
  @@index([member_id])
  @@map("task_assignments")
}

model TaskComment {
  task_comment_id   Int      @id @default(autoincrement())
  task_id           Int
  comment_by_user_id Int? // `comment_by`; `member_id`; `user_id`. pending
  comment_text      String   // content
  created_at        DateTime @default(now())
  updated_at        DateTime @updatedAt // confirmed immutable applies daily updates, NOT comments; pending
  edited_at         DateTime? // pending

  task Task @relation(fields: [task_id], references: [task_id], onDelete: Restrict, onUpdate: Cascade)
  // `commenter` at integration

  @@index([task_id])
  @@index([created_at])
  @@map("task_comments")
}

// ----------------------------------------------------------------------------
// DAILY PROGRESS – confirmed daily-work-update + `progress_updates` proposed reconciliation
// ----------------------------------------------------------------------------
model ProgressUpdate {
  progress_id          Int      @id @default(autoincrement())
  member_id            Int      // `assigned_to_member_id`,`student_id`,`member_id`. task-stated `assignment_id` alternative
  task_id              Int      // **CONFIRMED member + task + day**; canonical uniqueness `(member_id,task_id,work_date)`. `assignment_id` may augment
  assignment_id        Int?     // task-stated; FK→`task_assignments`. pending; alt UNIQUE(assignment_id,work_date) if canonical
  work_date            DateTime @db.Date // `day`,`date`,`progress_date`; day boundary; `created_at` separate. NOT invented type
  completion_percentage Int?    // task-stated; `CHECK 0..100`; `INTEGER` vs `NUMERIC`. confirm. `0`,`100`. 
  work_description     String? // proposed; `description`,`work_done`. required? pending
  created_at           DateTime @default(now())
  created_by           Int? // proposed; not required if member. pending

  task Task @relation(fields: [task_id], references: [task_id], onDelete: Restrict, onUpdate: Cascade) // policy PENDING
  // `member Member`, `assignment TaskAssignment`, `created_by_user` at integration

  // CONFIRMED + pending DB enforcement; app enforces insert-only. final column pending:
  @@unique([member_id, task_id, work_date])   // **UNIQUE(member_id,task_id,work_date); one per student per task per day**
  // alt if `assignment_id` canonical INSTEAD of member_id/task_id + day checks: @@unique([assignment_id, work_date])
  // no `UPDATE` + no `DELETE` insert-only enforcement pending; no trigger created.
  @@index([member_id])
  @@index([task_id])
  @@index([member_id, task_id])
  @@index([member_id, work_date])
  @@index([task_id, work_date])
  @@index([created_at])
  @@map("progress_updates")
}

// ----------------------------------------------------------------------------
// WORK SUBMISSIONS + FILES + REVIEWS  + `submissions` reconciliation pending
// ----------------------------------------------------------------------------
model Submission {
  submission_id    Int      @id @default(autoincrement())
  task_id          Int
  member_id        Int?     // submitter; if omitted join `tasks.assigned_to_member_id`; `student_id`. pending
  work_date        DateTime? @db.Date // if canonical daily update. `submission_date`. pending
  submitted_at     DateTime? // `created_at`. pending
  created_at       DateTime @default(now())
  work_description String? // `submission_content`,`summary`. pending
  completion_percentage Int? // `CHECK 0..100`. pending
  status           String?  @db.VarChar(50) // `submission_status`,`approval_status`. value set + DEFAULT pending
  // If `submissions` canonical confirmed daily update:
  // @@unique([member_id, task_id, work_date]); insert-only; no edit after submit. 
  // Avoid double-applying BR-11/12 to `progress_updates` + `submissions`. 

  submission_files   SubmissionFile[]
  submission_reviews SubmissionReview[]
  ai_reviews         AiReview[] // [include only if AI evidence assessment approved]; keep separate from human

  task Task @relation(fields: [task_id], references: [task_id], onDelete: Restrict, onUpdate: Cascade)
  // `member`, `created_by`, `submitted_by` at integration

  @@index([task_id])
  @@index([member_id])
  @@index([work_date])
  @@index([submitted_at])
  @@index([status])
  @@map("submissions")
}

model SubmissionFile {
  submission_file_id Int      @id @default(autoincrement())
  submission_id      Int
  file_name          String   @db.VarChar(255)
  file_url           String   @db.VarChar(2048) // `storage_reference`,`file_path`,`storage_key`. storage backend pending; no secrets
  file_type          String?  @db.VarChar(100) // `mime_type`. pending
  file_size_bytes    BigInt? // **BIGINT** not INTEGER; `CHECK >= 0`. Prisma BigInt; serialize JSON BigInt carefully. not JSON `.stringify` raw. 
  uploaded_by        Int? // `users.user_id`,`members.member_id`. pending
  uploaded_at        DateTime @default(now()) // `created_at`. pending

  submission Submission @relation(fields: [submission_id], references: [submission_id], onDelete: Cascade, onUpdate: Cascade) // policy PENDING

  @@index([submission_id])
  @@index([file_type])
  @@index([uploaded_by])
  @@map("submission_files")
}

model SubmissionReview {
  submission_review_id Int      @id @default(autoincrement())
  submission_id        Int
  reviewed_by          Int? // `reviewer_user_id`,`reviewed_by_user_id`,`approved_by`. Admin+PM+TL + Team-Leader-specific. pending
  review_status        String? @db.VarChar(50) // `approval_status`,`decision`. proposed `{approved,rejected,pending_review}`; `approved`,`rejected`. not asserted
  reviewed_at          DateTime? // `review_date`. pending
  review_remarks       String?   // `reviewer_comments`,`rejection_reason`. pending
  approved_at          DateTime? // pending
  rejected_at          DateTime? // pending
  created_at           DateTime @default(now())

  submission Submission @relation(fields: [submission_id], references: [submission_id], onDelete: Cascade, onUpdate: Cascade)

  @@index([submission_id])
  @@index([reviewed_by])
  @@index([reviewed_at])
  @@index([review_status])
  @@map("submission_reviews")
}

model AiReview { // PROPOSED; include only if approved. KEEP SEPARATE from `submission_reviews`. no invented rules.
  ai_review_id   Int      @id @default(autoincrement())
  submission_id  Int
  ai_model_name  String?  @db.VarChar(255) // can't disclose model names in user-facing output; DB name pending; no secrets
  ai_result      String?  // pending
  ai_score       Float?   // type + range pending; not `CHECK` invented
  ai_feedback    String?  // pending
  created_at     DateTime @default(now()) // `ai_generated_at`. pending

  submission Submission @relation(fields: [submission_id], references: [submission_id], onDelete: Cascade, onUpdate: Cascade)

  @@index([submission_id])
  @@map("ai_reviews")
}

// ============================================================================
// SAMPLE DATA + TESTS (not executed; test-only; no real PII/passwords):
//
// Create project Admin/PM; assign PM; create team + Frontend/Backend/Database;
// add member to team+section; reject second active team; assign leader; connect
// project team; create task + assign one student; reject second assigned; add
// multiple tasks same project; reject task on second active project; comment; 
// progress `work_date`,`completion_percentage 0/50/100`, reject `-1`,`101`;
// reject duplicate member+task+day; reject update after submit; submit + file +
// review approve/reject; conditional `ai_reviews` separate; project history; 
// documents separation. 
//
// projects:(1,'Club Tracking',manager_user_id=PM,project_status='active')
// teams:(1,'Team Algebra'); sections Frontend/Backend/Database;
// tasks:(1,project_id=1,title='Build database',assigned_to_member_id=1,task_status='in_progress')
// progress_updates:(1,member_id=1,task_id=1,work_date='2026-12-04',completion_percentage=75,work_description='test')
// submissions/submission_files/submission_reviews sample test-only. 
// ============================================================================
``````

---

## modules/members.md

# Member Management Module

**Member 2 – Authentication and Member Management**
**Technology:** PostgreSQL + Prisma ORM (Node.js + TypeScript)
**Status:** **PROPOSED** Member-2 design pending Member-1 review + team approval. No confirmed rules created/changed; nothing invented; `schema.prisma` untouched; no migrations; no SQL executed.

## Finding legend
CONFIRMED · PROPOSED · PENDING CONFIRMATION · ISSUE FOUND

## 1. Module overview

Member/student profiles + club membership + skills. Entities: `members`, `member_skills`, proposed normalized `skills`. Links `members.user_id→users.user_id`. Confirmed team + section. ERD `database-diagrams/member-erd.md`. 

## 2. Purpose
Represent each **student** member with individual login; one team; one section in team; membership status; skills. Distinguish **auth account (`users`)** from **member profile (`members`)**. Canonical table `members` vs `students`, `member_id` vs `student_id`, key type + naming **[PENDING Member1].** 

## 3. Functional requirements
- `members` **[PROPOSED]:** `member_id`, `user_id`, `student_usn`, `department`, `phone`, `joining_date`, `member_status` + confirmed `team_id`,`section_id`. 
- **Connect member profile to appropriate user account.** 
- **No duplicate USNs where required.** `student_usn` UNIQUE **[conditional]**; nullability **[PENDING]**; **USN itself not in confirmed rules**; no invented format. 
- **Nullability** per field; **FKs**; **user↔member.** 
- **CONFIRMED:** every student individual login; one team; one section within team; sections Frontend/Backend/Database; team leader team across sections; student own progress; team/section confirmed **but `teams`/`sections` are Member-3/integration dependencies.** 
- `member_status` value set + DEFAULT **[PENDING; proposed `{active,inactive,graduated,alumni}` NOT asserted]**; `account_status` (users) separate from `member_status`. 
- Timestamps `created_at`,`updated_at` **[PROPOSED; pending]**; `joining_date`. 
- `department` + `phone` **[PROPOSED; no confirmed requirement; pending]**. 
- **Member types** beyond student **[PENDING];** `users` for Admin/PM/TL membership pending. 

## 4. Actors + permissions
Member creation/update + skill management permissions **[PENDING];** confirmed role facts in `authentication.md`; not invent. 

## 5. Entity descriptions
- **`members`** student profile. 
- **`member_skills`** member↔skill + level. 
- **`skills`** [PROPOSED optional normalized]. 
- **`users`** (auth; `authentication.md`). **`teams`,`sections`,`section`,`team`** external references [Member3 / pending]. 

## 6. Complete table definitions

### `members`
| Column | Type | Null | Notes |
|---|---|---|---|
| `member_id` | `INTEGER` identity | NOT NULL PK | name pending `member_id` vs `student_id` |
| `user_id` | `INTEGER` FK→`users.user_id` | NOT NULL | user↔member; **UNIQUE** if 1:1 |
| `student_usn` | `VARCHAR(50)` | pending | **UNIQUE where required**; USN unconfirmed; no format invented |
| `department` | `VARCHAR(100)` | NULL | proposed; unconfirmed |
| `phone` | `VARCHAR(30)` | NULL | proposed; unconfirmed; format pending |
| `joining_date` | `DATE` | pending | proposed |
| `member_status` | `VARCHAR(50)` | NOT NULL | value set + DEFAULT pending |
| `team_id` | `INTEGER` FK→`teams.team_id` | NOT NULL | **CONFIRMED one team**; FK target pending |
| `section_id` | `INTEGER` FK→`sections.section_id` | NOT NULL | **CONFIRMED one section in team**; FK target pending; team-match pending |
| `created_at` | `TIMESTAMPTZ` | pending | proposed `now()` |
| `updated_at` | `TIMESTAMPTZ` | pending | app-maintained/trigger pending |

### `member_skills` [recommended simpler version]
| Column | Type | Null | Notes |
|---|---|---|---|
| `member_skill_id` | `INTEGER` identity | NOT NULL PK | proposed name; `id` pending |
| `member_id` | `INTEGER` FK→`members.member_id` | NOT NULL | member reference |
| `skill_name` | `VARCHAR(100)` | NOT NULL | simple version; removed if normalized `skills` used; see alternative |
| `skill_level` | `VARCHAR(50)` | NULL | **value set pending**; e.g. numeric vs enum pending; don't invent |
- **UNIQUE(member_id, skill_name).** 

### Normalized alternative [PROPOSED; choice pending]
- `skills`: `skill_id` PK identity; `name` VARCHAR(100) NOT NULL UNIQUE; `category` NULL. 
- `member_skills` junction + attr: `member_skill_id` PK + `member_id` + `skill_id` FKs + `skill_level` + **UNIQUE(member_id,skill_id)**; remove `skill_name`. 
- **Recommend** normalized `skills` + `member_skills` **IF** reusable skills + consistent naming needed; simpler `member_skills.skill_name` if only per-member skill lists. No extra `skills` table created in central; `member_skills` shape pending Member1. 

## 7. Data types
PostgreSQL; INTEGER-conditional; VARCHAR + pending sizes; DATE; TIMESTAMPTZ; no invented domains. 

## 8. PK + FK
`members.member_id`, `member_skills.member_skill_id`, `skills.skill_id`. 
`members.user_id→users`; `members.team_id→teams`; `members.section_id→sections`; `member_skills.member_id→members`; `member_skills.skill_id→skills`. 
**Section→team matching** (section belongs to member's team) **[CONFIRMED section in team; DB enforcement pending].** 
**Referential policy PENDING.** 

## 9. Relationships + cardinality
- `users` **1:1** `members`. 
- `teams` **1:N** `members`. 
- `sections` **1:N** `members`. `teams` **1:N** `sections`. `members.team_id` + `members.section_id`. 
- `members` **1:N** `member_skills`. 
- `members` **1:N** `meeting_attendees` etc. (Member4 pending `members.member_id`.) 
- If `skills`: `skills` **1:N** `member_skills`; `members` **M:N** `skills` + `member_skills`. no duplicate. 

## 10. Unique
`members.user_id` UNIQUE (if 1:1); `members.student_usn` UNIQUE **where required**; `UNIQUE(member_id, skill_name)` or `UNIQUE(member_id,skill_id)`. 

## 11. Indexes
`members.user_id`, `members.team_id`, `members.section_id`, `members.member_status`, `members.student_usn`, `member_skills.member_id`, `member_skills.skill_id`, UNIQUE auto-index; avoid redundancy. 

## 12. Business rules
**Confirmed BR-01..04 + BR-02 one team + BR-04 + confirmed.** No invented `member_status`,`skill_level`,`student_usn`,`department`, phone rules. 

## 13. Example use cases
Create student member + login + team + section (Frontend/Backend/Database); view teammates across sections (Team Leader); view own progress; add skill; change section pending; **reject duplicate USN** if required; reject second team. 

## 14. Validation requirements
`user_id`,`team_id`,`section_id`; `section→team` match; `member_id` FK; `user_id` unique; `student_usn` uniqueness **where required**; NOT NULL per finalization; FK type match; skill no-dup. 

## 15. Dependencies
**Member1:** canonical name `members/students`, key, FK policy, `teams`/`sections`, `member_status`, USN requirement, `created_at`, skills, `members` vs `users`, team-leader. **Member2 auth:** `users`. **Member3:** `teams`,`sections`. **Member4:** `members`. 

## 16. Pending decisions
- [ ] members vs students; member_id vs student_id; PK; `user_id`; `student_usn` + required + UNIQUE + format; `department`,`phone`,`joining_date`; `member_status` + DEFAULT; `team_id`,`section_id` FK targets + section→team; `created_at`,`updated_at`; `member_skills` simple vs normalized + `skill_level` + `skills`; Admin/PM/TL membership; type match. 

### Sample records [test-only]
```text
users:  (1,'Test Student',...)
members:(1, user_id=1, student_usn='TEST-USN-001', department='Computer Science', phone=NULL,
         joining_date='2026-12-01', member_status='active', team_id=1, section_id=1)
        (2, user_id=2, student_usn='TEST-USN-002', team_id=1, section_id=2, ...)   [illustrative ids]
member_skills: (1, member_id=1, skill_name='PostgreSQL', skill_level='proposed')  [value pending]
```
No real PII. 

### Test scenarios
- valid member+user+team+section; missing `team_id`/`section_id` rejected per finalized rules; invalid team/section rejected; second team rejected; section-team mismatch; user↔member 1:1; `student_usn` **duplicate rejected**; `member_skills` duplicate rejected; invalid `member_id`. **not executed.**

---

## modules/progress.md

# Progress Tracking Module

**Member 3 – Project, Team, Task and Progress Management**
**Technology:** PostgreSQL + Prisma ORM (Node.js + TypeScript)
**Status:** **PROPOSED** pending Member1 + team. Confirmed daily-update rules preserved; nothing invented; nothing executed. 

## Finding legend
CONFIRMED · PROPOSED · PENDING CONFIRMATION · ISSUE FOUND

## 1. Module overview
Progress tracking + daily updates + visibility + `progress_updates`. Confirmed daily-work-update constraints must be reconciled with task-stated `progress_updates`; `submissions` separate in `submissions.md`. ERD `database-diagrams/progress-erd.md`. 

## 2. Purpose
Students submit daily work updates; preserve progress history; daily reporting; one update per student per task per day; no editing after submission; validate `completion_percentage`; correct `UNIQUE`; visibility rules; reconcile `progress_updates` + `submissions`. 

## 3. Functional requirements

### Confirmed
- **Students submit daily work updates.** 
- **Only one daily work update per student per task per day.** 
- **Daily work updates cannot be edited after submission.** 
- **Visibility:** **Only Admin views all students' daily progress**; PM views projects they manage + progress; TL views own-team students across all sections; **Student views only own progress.** 
- Admin/PM/TL can review + approve completed tasks. 
- Task→one student; member one team + one section; section Frontend/Backend/Database. 

### Task-stated + proposed
- `progress_updates` `[suggested attributes]` `progress_id`,`assignment_id`,`work_date`,`completion_percentage`,`work_description`,`created_at`. 
- **Preserve progress history;** **do not overwrite previous records**; **daily progress reporting**; **`CHECK 0 <= completion_percentage <= 100`**; **UNIQUE confirmed + coordinate**. 
- `assignment_id` reference + pending `task_id`,`member_id`,`student_id`. Confirmed FK to student+task; member3 `task_assignments` conditional. 
- `progress_updates` name + `submissions` reconciliation pending. 

## 4. Conflict resolution analysis (PROPOSED recommendations; NOT approved)

1. **Confirmed `daily work update` vs `submissions`.** Repo `submissions.md` currently uses `submissions` as daily-work-update records + pending reconciliation. This task adds `progress_updates` + `submissions`. 
2. **Proposed clean split** **[PENDING Member1 + team; not silently asserted]:** 
   - `progress_updates` = **daily immutable progress** entries; `UNIQUE(member_id,task_id,work_date)`; insert-only; `work_description`,`completion_percentage`; 
   - `submissions` = **completed work submission** + `submission_files` + `submission_reviews`. 
   But confirmed BR-11/12 must say **which** table carries them. 
3. **Proposed unify** **[PENDING]:** use `submissions` as canonical daily-work-update table with `UNIQUE(member_id,task_id,work_date)` + insert-only; `progress`/`progress_updates` read model; `submission_files`,`submission_reviews`. `completion_percentage`,`work_description`,`work_date`,`assigned...` map onto `submissions`. 
4. **Recommendation for Member1:** avoid two competing daily-update tables; pick one canonical immutable daily-update table; separate `progress_updates` only if additional progress history is confirmed; keep `submissions` separate only if completed-work submissions are confirmed separate from daily updates. 
5. Confirmed can't contradict: don't name `progress_updates` + `submissions` both claiming BR-11/12 without saying which. 

## 5. Entity descriptions
**`progress_updates`.** Possible canonical `daily_work_updates`,`submissions`. Parent `tasks`,`members`,`users`,`teams`,`sections`,`projects`. 

## 6. Complete table definitions

### `progress_updates`
| Column | Type | Null | Notes |
|---|---|---|---|
| `progress_id` | `INTEGER` identity | NOT NULL PK | suggested name; `progress_update_id`,`id`,`daily_update_id` pending; task-stated `progress_id`. 
| `assignment_id` | `INTEGER` FK→`task_assignments.task_assignment_id` | pending | suggested. Confirmed FK is **member + task + day**; if no `task_assignments`, use `task_id`,`member_id`. `assignment_id` vs `task_id`; don't invent |
| `task_id` | `INTEGER` FK→`tasks.task_id` | pending | **if direct;** confirmed task |
| `member_id`,`student_id` | `INTEGER` FK→`members.member_id` | pending | **if direct;** confirmed student; `member_id` pending Member1/2. Task→one member anyway |
| `work_date` | `DATE` | NOT NULL | **day**; `date`,`progress_date`,`daily_date`,`update_date` pending. **Day boundary timezone** pending. NOT TIMESTAMPTZ for confirmed per-day rule unless explicitly day derivation |
| `completion_percentage` | `INTEGER`/`NUMERIC` | pending | **validate** `CHECK 0..100`; `INTEGER` simple; numeric percentage pending; not negative; not >100. 
| `work_description` | `TEXT` | pending | proposed; `description`,`work_done`,`progress_description`; **required?** confirmed not explicitly; pending. 
| `created_at` | `TIMESTAMPTZ` | NOT NULL | submission time; `submitted_at` alias pending. 
| `created_by` | `INTEGER` FK→`users` | pending | proposed; confirmed author = assigned student; should match member's user; app check |

**Confirmed uniqueness** `[DB enforcement pending; coordinate Member1]`: 
- `UNIQUE(member_id, task_id, work_date)`, **OR** `UNIQUE(student_id,task_id,work_date)`, **OR** `UNIQUE(assignment_id,work_date)`, **OR** `UNIQUE(member_id,task_id,work_date)` canonical + `assignment_id` links. 
- Confirmed `assignment_id` version **must** still ensure no second update per member+task+day. 
- **UNIQUE + immutability `[proposed enforcement]`:** insert-only app; DB `RULE`/`TRIGGER` preventing `UPDATE` + `DELETE` pending; no trigger created. **No edit after submission** applies also to all fields. 
- **Progress history + no overwrite.** 

### `submissions`
Separate `submissions` `[task-stated]`; not assume double daily rule. See `submissions.md`. 

## 7. Visibility
- `Admin`: all `progress_updates`. 
- `ProjectManager`: `projects.manager_user_id` + `project_teams` etc; projects managed + their progress. 
- `TeamLeader`: `members.team_id` own team; **all sections**. 
- `Student`: `members.user_id` own `user_id`; `members.member_id`; `members` one team + section; own only. 
- exact backend filters + DB/RLS pending; no invented cross-member view. 
- `work_date`,`created_at`,`completion_percentage`,`work_description`, `task_id`, `project_id`. 

## 8. PK + FK
`progress_id`; `member_id→members`,`task_id→tasks`,`assignment_id→task_assignments`; `project` via task; `users`. 

## 9. Relationships + cardinality
`members` **1:N** `progress_updates`. `tasks` **1:N** `progress_updates`. `members` one task→multiple days; one per day per task. `assignment` **1:N** `progress_updates` + UNIQUE(assignment_id,work_date) if assignment_id. `projects` **1:N** `progress_updates`. `members→team→section`. 

## 10. Unique
Confirmed UNIQUE per member + task + **day**. PK. NOT satisfied by `progress_id`. NOT satisfied by app-only checks unless concurrency + immutability planned. 

## 11. Indexes
- `UNIQUE(member_id,task_id,work_date)`. 
- `member_id`,`task_id`,`member+task`,`member+work_date`,`task+work_date`. 
- `project_id`/`projects` filters; `created_at`. 
- Admin all; PM managed; TL team; Student own query patterns. 
- `completion_percentage` not necessary. 

## 12. Business rules
Confirmed BR-10..17 subset; **no invented percentage requirement vs confirmed** [percentage is task-stated proposed]; confirmed `completion_percentage` only task-stated. 

## 13. Example use cases
Student submits daily `work_description`,`completion_percentage` for task + `work_date`; reject second update same member+task+day; reject `-1`/`101`; reject edit after submit; Admin query all; PM query managed; TL query own team across Frontend/Backend/Database; Student query own. 

## 14. Validation
UNIQUE + immutable + `CHECK 0..100`; valid `member_id`,`task_id`,`assignment_id`,`work_date`,`created_at`. 

## 15. Dependencies
**Member1** reconcile `progress_updates` + `submissions` + `submissions` repo wording + `assignment_id`. **Member2** member/team/section. **Member3** `projects`,`teams`,`tasks`. **Member4** `notifications`,`audit_logs`. 

## 16. Pending
Final daily-update table name; `progress_id`; `assignment_id` + `task_id` + `member_id`; `work_date` + `work_date` vs `created_at`; `completion_percentage` type + meaning + whether confirmed; `work_description`; `created_at`,`submitted_at`; `created_by`; `UNIQUE` final columns; immutability trigger; progress history + `submission` separation; `project` scope; `timezone`. 

### Sample
```text
members 1; tasks 1 project_id=1 assigned_to_member_id=1
progress_updates:(1,member_id=1,task_id=1,work_date='2026-12-04',completion_percentage=75,work_description='test',created_at=...)
```
### Tests
submit; `work_date`; `0`,`50`,`100`; reject `-1`,`101`,`'fifty'`; reject duplicate member+task+day; reject edit; history; Admin/PM/TL/Student. not executed.

---

## modules/projects.md

# Projects Management Module

**Member 3 – Project, Team, Task and Progress Management**
**Technology:** PostgreSQL + Prisma ORM (Node.js + TypeScript)
**Status:** **PROPOSED** pending Member-1 + team approval. Confirmed rules preserved; nothing invented; `schema.prisma`, migrations, Member1/2/4 untouched; no SQL executed.

## Finding legend
CONFIRMED · PROPOSED · PENDING CONFIRMATION · ISSUE FOUND

## 1. Module overview

Project records + project teams + project-manager relationship + project history. ERD `database-diagrams/project-erd.md`. Related `teams.md`, `tasks.md`, `progress.md`, `submissions.md`. 

## 2. Purpose
Create + manage projects; connect projects with teams; assign project manager; project status + history; enforce per-student one active project + project team relationships; preserve project changes + task/progress events without duplicating `audit_logs`. 

## 3. Functional requirements

### Confirmed
- **Admin + Project Manager can create projects.** 
- **Project Manager can view projects they manage + progress.** 
- **Project Manager + Team Leader can create + assign tasks.** 
- **Admin + PM + TL can review/approve completed tasks.** 
- **One project per student at a time.** **Multiple tasks per student in that project.** 
- Parent `users`, `members`, `teams`. 

### Proposed
- `projects` attributes; `projects.manager_user_id`, `projects.created_by_user_id`; `project_teams`; `project_managers`; `project_status`; `project_history`. 

## 4. Actors + permissions
Admin + PM create; PM views managed; TL task create/assign on relevant project [scope pending]; creator vs manager vs assignee; permission enforcement backend vs DB pending. 

## 5. Entity descriptions
**`projects`, `project_teams`, `project_managers`, `project_history`.** `projects.teams`, `projects.tasks`, `projects.members`, `projects.team`. 

## 6. Complete table definitions

### `projects`
| Column | Type | Null | Notes |
|---|---|---|---|
| `project_id` | `INTEGER` identity | NOT NULL PK | pending Member1 |
| `project_name` | `VARCHAR(255)` | NOT NULL | task suggests `project_name`; uniqueness pending; no invented |
| `description` | `TEXT` | NULL | proposed |
| `manager_user_id` | `INTEGER` FK→`users.user_id` | pending | **Project-manager relationship**; confirmed PM vs Admin creator; NOT imply PM-only creation; NULL? pending; `manager_user_id` vs `project_manager_id`; `users` role check app-level |
| `created_by_user_id` | `INTEGER` FK→`users.user_id` | pending | proposed creator; Admin + PM; distinct from `manager_user_id` |
| `start_date` | `DATE` | pending | suggested; `CHECK(end_date >= start_date)` if both + confirmed end_date present; applies only proposed `end_date`, not confirmed list? pending |
| `end_date` | `DATE` | pending | task + suggested; not in confirmed; no invented workflow; `CHECK` pending |
| `project_status` | `VARCHAR(50)` | NOT NULL | **confirmed project status**; **value set + DEFAULT pending**; proposed `{planning,active,on_hold,completed,archived}` NOT asserted |
| `created_at` | `TIMESTAMPTZ` | NOT NULL | suggested `now()` |
| `updated_at` | `TIMESTAMPTZ` | pending | proposed app-maintained |

### `project_teams`
`project_team_id` INTEGER PK + `project_id` FK→projects + `team_id` FK→teams + `assigned_at` + `removed_at` + `created_at`. **UNIQUE(project_id,team_id)** no dup active team link; history vs current separation. 
- **Requirement: connect projects with teams.** `teams` **M:N** `projects`. 
- `assigned_by_user_id` pending. 

### `project_managers` [PROPOSED; include if multi-PM or history]
`project_manager_id` PK + `project_id` + `manager_user_id` + `assigned_at`,`revoked_at`. **UNIQUE(project_id,manager_user_id,assigned_at)** etc. **Alternative:** `projects.manager_user_id`. Recommendation: start `projects.manager_user_id`; add `project_managers` only if shared/multi managers + history confirmed. 

### `project_history` [PROPOSED; shared audit pending]
`project_history_id` PK + `project_id` + `event_type` + `changed_by_user_id` + `old_value`,`new_value`,`changed_at`. Coordinate `audit_logs` + `task_comments` + `progress_updates` + `submission_reviews` + Member4 + Member1; **no duplicate audit system**; final owner pending. 

## 7. Data types
INTEGER identity; VARCHAR; TEXT; DATE; TIMESTAMPTZ; pending sizes + type match. 

## 8. PK + FK
`projects.project_id`; `project_teams.project_id→projects`, `team_id→teams`; `manager_user_id`,`created_by_user_id→users`. `manager_user_id` + `created_by_user_id` distinct. 

## 9. Relationships + cardinality
- `users` **1:N** `projects` (created); `users` **1:N** `projects` (managed) `manager_user_id`. 
- `projects` **1:N** `tasks`. `projects` **1:N** `progress` via tasks; `projects` **1:N** `submissions` via tasks. 
- `projects` **M:N** `teams` `project_teams`. `projects` **1:N** `project_managers`; `users` **1:N** `project_managers`. 
- `projects` **1:N** `project_history`. 
- `projects` **N:1** `teams` only if single team confirmed; **not** assumed. 

## 10. Unique
PKs; **no duplicate `project_teams`**; `project_name` only if approved. **One project per student at a time** separate in `teams`; NOT satisfied by `project_teams`. 

## 11. Indexes
`projects.manager_user_id`,`projects.project_status`,`projects.created_by`,`projects.start_date`,`projects.end_date`; `project_teams.project_id`,`team_id`,UNIQUE; `project_teams.team_id`; `project_history.project_id`. 

## 12. Business rules
Confirmed only; **no invented project statuses / approval / history rules.** 

## 13. Example use cases
Admin creates; PM creates + manages + views own progress; connect project to team(s); assign manager; mark status; link tasks; review history. 

## 14. Validation
`project_id`,`team_id`,`manager_user_id`,`created_by`,`project_status`; `end_date >= start_date` [if used]; no dup project-team; FK type match; **one active project per member enforced separately.** 

## 15. Dependencies
**Member1** canonical; **Member2** `users`,`members`, roles + PM creation checks; **Member3 teams**; **Member4** `documents` etc. 

## 16. Pending
- `project_status` enum; `manager_user_id`; `created_by`; `start_date`,`end_date`; `updated_at`; `project_teams`; `project_managers`; project history; `audit_logs`; naming; FK policy; `UNIQUE(project_name)`; section; team assignment; PM scope. 

### Sample
```text
users: PM test, Admin test; teams: team 1
projects:(1,'Club Tracking','...',manager_user_id=PM,project_status='active',team...,start_date='2026-12-01')
project_teams:(1,project_id=1,team_id=1)
```
### Tests
create project Admin+PM; reject unauthorized; assign manager; connect team; no dup; invalid refs; status; history. not executed.

---

## modules/submissions.md

# Work Submissions Module

**Member 3 – Project, Team, Task and Progress Management**
**Technology:** PostgreSQL + Prisma ORM (Node.js + TypeScript)
**Status:** **PROPOSED** pending Member1 + team. Existing document rewritten as Member-3 full proposal; confirmed rules preserved; nothing invented; nothing executed. 

## Finding legend
CONFIRMED · PROPOSED · PENDING CONFIRMATION · ISSUE FOUND

## 1. Module overview
Completed-work submissions + evidence + review. `submissions`,`submission_files`,`submission_reviews`, `ai_reviews` [only if approved]. Confirmed **daily work updates** reconciliation in `progress.md`. **Documents (`documents`, Member4) separation.** ERD `database-diagrams/task-erd` + `progress-erd`. 

## 2. Purpose
Members submit completed work; upload supporting evidence; Team Leaders review; approval/rejection recorded; AI separate; file metadata + storage refs in PostgreSQL not blobs; reconcile with confirmed daily-update + BR-18 + Member4 `documents`. 

## 3. Functional requirements

### Confirmed
- **Students submit daily work updates** + one/day + immutable + visibility + review/approval + `documents` upload. 
- Task-stated [not necessarily project-confirmed]: members submit completed work + evidence; **Team Leaders review submissions**; approval + rejection; separate AI vs human; file metadata + refs. 

### Conflict reconciliation [PROPOSED; PENDING]
- Repo `submissions.md` originally says submissions = daily updates; now I keep `submissions` + `progress_updates` separation conditional. 
- **Confirmed `daily work update` vs `submissions`.** 
- Confirmed BR-11/12 can't double-apply to `progress_updates` + `submissions`; choose canonical. 
- Member4 `documents` vs `submission_files` separation; confirmed BR-18 project docs separate. 
- Review/approve **completed tasks** confirmed; **review submissions approval/rejection** task-stated; reconcile `submission_reviews` vs `tasks.task_status` + `reviewed_*`. 

## 4. Actors + permissions
Student/member submits; uploads evidence; **Team Leader reviews**; confirmed Admin + PM + TL can review/approve completed tasks; exactly who can review `submissions` + rejection + AI + view pending. Confirmed progress visibility separate. 

## 5. Entity descriptions
`submissions`,`submission_files`,`submission_reviews`,`ai_reviews`,`submission_history`. 

## 6. Complete table definitions

### `submissions`
| Column | Type | Null | Notes |
|---|---|---|---|
| `submission_id` | `INTEGER` identity | NOT NULL PK | name `id`,`progress_id`,`daily_update_id` pending. 
| `task_id` | `INTEGER` FK→`tasks.task_id` | NOT NULL | **confirmed**; assigned student from task vs `member_id`. `UNIQUE(task_id,member_id,work_date)` etc. 
| `member_id`,`student_id` | `INTEGER` FK→`members.member_id` | pending | **submitter**; confirmed task→one student; if omitted, join `tasks`. `member_id` vs `student_id`. 
| `submission_date`,`work_date` | `DATE` | pending | for daily update reconciliation; `submitted_at` separate. 
| `submission_content`,`work_description`,`summary`,`notes` | `TEXT` | pending | content; confirmed `work_description` task-suggested in progress. 
| `completion_percentage` | `INTEGER`/`NUMERIC` | pending | from progress_updates; `CHECK 0..100`. 
| `submission_status`,`status` | `VARCHAR(50)` | pending | `approval_status`; review value pending; `submitted`,`approved`,`rejected`,`pending_review` proposed not asserted. 
| `submitted_at`,`created_at`,`updated_at`,`submitted_on` | `TIMESTAMPTZ` | pending | `submitted_at`,`created_at`; `updated_at` but confirmed no editing daily updates! proposal says no update if confirmed `submissions`. 
- If `submissions` is confirmed canonical daily-update: apply `UNIQUE(member_id,task_id,work_date)` + insert-only + `check`. If separate completed-work submissions: keep BR-11/12 on `progress_updates` or `submissions`, not both. 

### `submission_files`
| Column | Type | Null | Notes |
|---|---|---|---|
| `submission_file_id` | `INTEGER` identity | NOT NULL PK | `submission_files`. 
| `submission_id` | `INTEGER` FK→`submissions.submission_id` | NOT NULL | submission→files 1:N. 
| `file_name` | `VARCHAR(255)` | NOT NULL | **file metadata**. 
| `file_url`,`storage_reference`,`file_path`,`storage_key` | `VARCHAR(2048)`/`TEXT` | NOT NULL | **URL or storage reference;** which pending; no real secrets; no blobs. 
| `file_type`,`mime_type`,`extension` | `VARCHAR(100)` | NULL | type; `mime_type`. 
| `file_size_bytes` | `BIGINT` | NULL | file size in bytes; `CHECK(file_size_bytes >= 0)`; **BIGINT not INTEGER** (PostgreSQL `INTEGER` ~2GB limit). 

**File size type note:** byte counts need a 64-bit type; PostgreSQL `INTEGER` max ~2GB; use **`BIGINT`** for `file_size_bytes`. **Member-1 PK convention INTEGER does not force INTEGER here.** `CHECK(file_size_bytes >= 0)`. 

`uploaded_by` INTEGER FK→users/members; `uploaded_at`/`created_at`. 

### `submission_reviews`
`submission_review_id` PK + `submission_id` FK + `reviewer_user_id`,`reviewed_by_user_id` FK→users + `review_status`,`approval_status`,`decision` + `reviewed_at`,`review_date`,`created_at` + `review_remarks`,`reviewer_comments`,`rejection_reason`. 
- `review_status` proposed `{pending_review,approved,rejected}` + `{approved,rejected}`; **not asserted**; `review_status` value set + DEFAULT pending. 
- **Approval + rejection recorded.** `approved_at`,`rejected_at`,`approved_by` [or `reviewed_by`]. 
- Confirmed reviewer roles Admin/PM/TL; exactly task says Team Leader; reconcile. 

### `ai_reviews` [PROPOSED; include ONLY if AI evidence assessment approved]
`ai_review_id` PK + `submission_id` FK + `ai_model_name`,`ai_result`,`ai_score`,`ai_feedback`,`created_at`,`ai_generated_at`. 
- **Keep AI assessment separate from human review decisions.** Never overwrite `submission_reviews`; no `ai_reviews` if unapproved. No invented AI rules. 

## 7. Documents separation
- `documents` (Member4) **general club + project-related docs**. 
- `submission_files` **task submission evidence**. 
- Confirmed BR-18 + task-stated `documents` vs submission + Member4 `documents.md`. 
- Avoid duplicate unless shared `file_storage` metadata ref. **General project documents don't automatically require submission_files.** 

## 8. PK + FK
`submissions`,`submission_files`,`submission_reviews`,`ai_reviews`. `submission_files.submission_id→submissions`; `submission_reviews.submission_id→submissions`; `reviewer→users`. `submission_files.uploaded_by→users`; `submissions.member_id→members`; `submissions.task_id→tasks`. 

## 9. Relationships + cardinality
`tasks` **1:N** `submissions`. `members` **1:N** `submissions`. `submissions` **1:N** `submission_files`. `submissions` **1:N** `submission_reviews`. `users` **1:N** `submission_reviews`. `submissions` **1:1 or 1:N** `ai_reviews`. `submissions` vs `progress_updates`. 

## 10. Unique + check
PKs; no duplicate file refs [if approved]; no duplicate `UNIQUE(task_id,member_id,work_date)` if canonical daily update; `submission_files.file_size_bytes CHECK >=0`; file type; `review_status`,`approval_status`,`decision`,`reviewed_at`. **No invented business uniqueness.** 

## 11. Indexes
`submissions.task_id`,`member_id`,`work_date`,`submitted_at`,`status`; `submission_files.submission_id`,`file_type`,`uploaded_by`; `submission_reviews.submission_id`,`reviewer`,`reviewed_at`,`review_status`. `ai_reviews.submission_id`. 

## 12. Business rules
Confirmed + task-stated; no invented. **No editing confirmed daily updates after submission**; not necessarily no editing separate completed-work submissions; clarify. **AI separate**; **Team Leader review**; **approval + rejection**. 

## 13. Example use cases
Member completes task + submits; uploads evidence; TL/Admin/PM reviews; approve; reject + reason; optional AI assessment shown separately; human can override? [pending]; file metadata + URL. 

## 14. Validation
valid FKs; required content; file metadata; `file_size_bytes>=0`; `completion_percentage` range; no duplicates; no real blob; `review_status`; authorized reviewer; appropriate type match. 

## 15. Dependencies
**Member1** `progress`/`submissions`/`submission_files` reconciliation; `documents`; `audit_logs`. **Member2** `members`,`users`. **Member3** `tasks`. **Member4** `documents`. 

## 16. Pending
`submissions` canonical name + fields; `progress_updates` separation; `submission_files` + `documents` separation; shared `file_storage`; `file_url` vs `storage_reference`; `file_size_bytes` (BIGINT); `file_type`; `work_date`; `uniqueness`; `submission_status`; `submission_reviews` `reviewed_by` + `review_status` + `reviewed_at` + `review_remarks` + approval/rejection + `submission_reviews` vs `tasks` review; `ai_reviews`. 

### Sample
```text
submissions:(1,task_id=1,member_id=1,work_description='test',submitted_at=...,work_date='2026-12-04')
submission_files:(1,submission_id=1,file_name='evidence.txt',file_url='https://example.invalid/evidence.txt',file_type='text',file_size_bytes=123)
submission_reviews:(1,submission_id=1,reviewed_by=userId,review_status='approved',reviewed_at=...,review_remarks='test')   [names pending]
```
No real PII/files. 
### Tests
submit + evidence + review approve/reject + reject duplicate + invalid + separate AI + no submission_files duplication + documents separation + confirmed rules. not executed.

---

## modules/supporting-modules.md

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

---

## modules/tasks.md

# Tasks Management Module

**Member 3 – Project, Team, Task and Progress Management**
**Technology:** PostgreSQL + Prisma ORM (Node.js + TypeScript)
**Status:** **PROPOSED** pending Member1 + team. Confirmed rules preserved; nothing invented; nothing executed. 

## Finding legend
CONFIRMED · PROPOSED · PENDING CONFIRMATION · ISSUE FOUND

## 1. Module overview
Tasks + assignments + comments + review/approval. Entities `tasks`, `task_assignments`, `task_comments`. Links `projects`, `members`, `users`, `teams`, `progress_updates`, `submissions`. ERD `database-diagrams/task-erd.md`. 

## 2. Purpose
Create + assign tasks; one assigned student per task; project scope; task status + priority + deadline; comments + history; review + approve completed tasks; preserve assignment + update events. 

## 3. Functional requirements

### Confirmed
- **PM + TL can create + assign tasks.** **Admin + PM can create projects** (not necessarily tasks). 
- **Each task assigned to one student.** **Each task belongs to appropriate project.** 
- **One project per student at a time.** **Multiple tasks per student in project.** 
- **Admin + PM + TL can review + approve completed tasks.** 
- Confirmed `member_id`,`user_id`, `project_id`. 

### Task-stated + proposed
- `tasks`,`task_assignments`,`task_comments`. 
- title, description, assigned date, deadline, priority, task status, project ref. 
- assigned-student ref. 
- support assignment by authorized roles (PM/TL per confirmed); 
- preserve comments + history where required. 
- **No invented permissions / status transitions.** 

## 4. Actors + permissions
PM + TL create + assign; Admin/PM/TL review/approve; assigned Student view/submit own tasks/progress; comment permissions pending. **Team Leader scope** own team; PM scope managed projects; Admin pending. 

## 5. Entity descriptions
`tasks`, `task_assignments`, `task_comments`. 

## 6. Complete table definitions

### `tasks`
| Column | Type | Null | Notes |
|---|---|---|---|
| `task_id` | `INTEGER` identity | NOT NULL PK | pending Member1 |
| `project_id` | `INTEGER` FK→`projects.project_id` | NOT NULL | **project ref**; confirmed task→project modeling; FK target ready in member3 `projects` proposal |
| `title` | `VARCHAR(255)` | NOT NULL | **task title**; `task_name` alias pending; confirmed title not explicit column |
| `description` | `TEXT` | NULL | proposed |
| `assigned_to_member_id` | `INTEGER` FK→`members.member_id` | NOT NULL | **assigned student; one student per task.** `assigned_student_id` vs `assigned_to_user_id` vs `student_id`; canonical pending; members vs students pending. NOT NULL per confirmed if no separate `task_assignments` canonical; final pending |
| `assigned_by_user_id`,`created_by_user_id` | `INTEGER` FK→`users.user_id` | pending | **PM + TL can assign**; not invent |
| `assigned_at` | `TIMESTAMPTZ` | pending | **assigned date**; `assigned_date` DATE alternative pending; name |
| `deadline` | `TIMESTAMPTZ` | NULL/pending | **deadline**; `due_date` alias; DATE vs TIMESTAMPTZ; value pending; `CHECK(deadline...)`. `assigned_at <= deadline`. |
| `priority` | `VARCHAR(50)` | pending | **priority**; numeric vs enum pending; proposed `{low,medium,high}` NOT asserted |
| `task_status` | `VARCHAR(50)` | NOT NULL | **task status**; `status` alias; **confirmed completed + review/approve; value set + DEFAULT pending**; proposed `{todo,in_progress,submitted,completed,approved,rejected}` NOT asserted. **Daily-update status separate.** |
| `created_at`,`updated_at` | `TIMESTAMPTZ` | pending | proposed |

### `task_assignments` [PROPOSED; model pending]
Confirmed says one student per task. Two reconciliation options:
1. **Simple:** `tasks.assigned_to_member_id`; no separate table. 
2. **Separate current assignment:** `task_assignments` + `UNIQUE(task_id)`, `member_id`,`assigned_by_user_id`,`assigned_at`,`role`; task FK not also contradicting. 
3. **Assignment history:** `task_assignments` events; current student derivable; one currently assigned per task + app/DB rules. 
**Recommend** `tasks.assigned_to_member_id` first; add `task_assignments` only for history/multi assignment event auditing; **do NOT imply M:N** because confirmed one student per task. **Must not allow two currently assigned students.** 

`task_assignments` columns `[proposed]: task_assignment_id`,`task_id`,`member_id`,`assigned_by_user_id`,`assigned_at`,`unassigned_at`,`created_at`. 

### `task_comments`
`task_comment_id` PK + `task_id` FK + `comment_by_user_id`/`member_id` FK + `comment_text` TEXT NOT NULL + `created_at`,`updated_at`,`edited_at`. 
- **Cannot edit comments? NOT invented.** Confirmed **daily updates immutable** does NOT automatically mean comments immutable; pending. 
- **Preserve comments + history where required;** don't silently delete. 
- `updated_at` + `edited_at` + soft-delete pending. 

### Review / approval representation [PROPOSED; reconcile `submission_reviews`]
- `tasks.task_status` can track `completed→approved/rejected`; `reviewed_by_user_id`,`reviewed_at`,`review_remarks` optional `[proposed]`. 
- **OR** `submissions` + `submission_reviews`. Confirmed wording says review/approve **completed tasks**; member3 task says review submissions approval/rejection. **Reconciliation pending.** 
- Reviewer must be Admin/PM/TL; exact restriction backend/DB pending. 

## 7. Data types
INTEGER; VARCHAR; TEXT; TIMESTAMPTZ; BOOLEAN; pending sizes. 

## 8. PK + FK
`tasks.task_id`; `tasks.project_id→projects`; `tasks.assigned_to_member_id→members`; `created_by`/`assigned_by→users`. `task_assignments.task_id→tasks`; `member_id→members`. `task_comments.task_id→tasks`; `comment_by→users`/`members`. 

## 9. Relationships + cardinality
`projects` **1:N** `tasks`. `members` **1:N** `tasks`. `tasks` **N:1** `members`. `users` **1:N** `tasks` (created/assigned_by/reviewed_by). 
- `tasks` **1:N** `task_assignments` if history. `members` **1:N** `task_assignments`. **No M:N** because one task→one currently assigned student. 
- `tasks` **1:N** `task_comments`. 
- `tasks` **1:N** `progress_updates`. 
- `tasks` **1:N** `submissions`. 
- `tasks` **1:1/1:N** `submission_reviews` depending review model. 

## 10. Unique + check
PKs; no duplicate `UNIQUE(task_id)` in `task_assignments` if current assignment; no duplicate participants; no invented title uniqueness. `CHECK(assigned_at <= deadline)`, `CHECK(deadline...)`, `CHECK(priority...)`, `CHECK(task_status...)` only after confirmed. 

## 11. Indexes
`tasks.project_id`,`assigned_to_member_id`,`project+member`,`task_status`,`deadline`,`priority`,`created_at`,`assigned_by`,`reviewed_by`. `task_assignments.task_id`,`member_id`. `task_comments.task_id`,`created_at`. 

## 12. Business rules
Confirmed only; no invented `priority`, `task_status`, `deadline`, `approval workflow`, `comment edit`. 

## 13. Example use cases
PM/TL create task in project + assign student; change status; comment; submit completed work; Admin/PM/TL review/approve; reject + review remarks; view my tasks; view project tasks. 

## 14. Validation
- valid `project_id`,`member_id`,`user_id`. 
- exactly one assigned student per task. 
- task belongs to project. 
- member one active project = projects + teams + app/DB rule, not satisfied by `tasks`. 
- member can have multiple tasks in same project. 
- authorized assigner. 
- completed task review/approval. 
- deadline range + type match. 

## 15. Dependencies
**Member1** canonical + `task_assignments`,`task_comments`,`review`,`progress` reconciliation. **Member2** `members`,`users`. **Member3** `projects`,`teams`. **Member4** `notifications`,`audit_logs`,`documents`. 

## 16. Pending
- `assigned_to_member_id`,`project_id`,`created_by`,`assigned_by`,`reviewed_by`,`reviewed_at`,`review_remarks`. 
- `assigned_at` `assigned_date`, `deadline` `due_date`, `assigned_at` type. 
- `priority`; `task_status`; `task` name `title`. 
- `task_assignments` model; `task_comments`; history; `review` vs `submission_reviews`; `approved`/`rejected`; comment mutability. 

### Sample
```text
projects:(1,...); members:(1,...); 
tasks:(1,project_id=1,title='Build database',assigned_to_member_id=1,task_status='in_progress',priority='proposed',deadline=...,project...)
task_comments:(1,task_id=1,comment_by_user_id=1,comment_text='test')
```
### Tests
create+assign; invalid project/member; one student; multiple tasks same project; reject second currently assigned; authorized roles; progress; submission; review approve; comment. not executed.

---

## modules/teams.md

# Teams Management Module

**Member 3 – Project, Team, Task and Progress Management**
**Technology:** PostgreSQL + Prisma ORM (Node.js + TypeScript)
**Status:** **PROPOSED** pending Member1 + team. Confirmed rules preserved; nothing invented; nothing executed. 

## Finding legend
CONFIRMED · PROPOSED · PENDING CONFIRMATION · ISSUE FOUND

## 1. Module overview
`teams`, `team_members`, `project_teams`, `sections`, team leaders, membership history + one-active-team enforcement. Coordinate **Member 2 `members`, `users`, `member_skills`, section references**; **Member4 team reads**; not recreate `members`. ERD `member-erd` + `project-erd`. *(Only `project-erd`,`task-erd`,`progress-erd` + my member3 tables can be modified by me; `member-erd` read-only! `member-erd` belongs Member2.)* 

## 2. Purpose
Create teams; add students; assign team leaders; one team per student; sections Frontend/Backend/Database; one section per student; projects↔teams; history + active membership separation. 

## 3. Functional requirements

### Confirmed
- Each student **one team** + **one section**; sections **Frontend / Backend / Database**. 
- Team Leader can view students in **own team across all sections**. 
- Role `Team Leader` + `Project Manager` + `Admin`. 
- Projects can connect with teams? **[task-stated; final project-team model pending]**; one project per student at a time separate. 

### Proposed + task-stated
- **Create teams. Add students. Assign team leaders. Connect projects. Maintain membership history.** 
- **Rule restated:** **A student cannot belong to multiple active teams simultaneously.** This aligns + is strengthened-by confirmed one team; nothing new invented. 
- Suggested `teams`,`team_members`,`project_teams`. 

## 4. Actors + permissions
Who can create teams, add students, assign team leader, connect projects? **[PENDING; not invent; likely Admin/Member1 + PM pending; TL only own-team viewing confirmed].** 

## 5. Entity descriptions
`teams`,`sections`,`team_members`,`project_teams`; `members.team_id`,`members.section_id`. 

## 6. Complete table definitions

### `teams`
| Column | Type | Null | Notes |
|---|---|---|---|
| `team_id` | `INTEGER` identity | NOT NULL PK | pending Member1 |
| `team_name` | `VARCHAR(255)` | NOT NULL | name + uniqueness pending; `name` vs `team_name` |
| `description` | `TEXT` | NULL | proposed |
| `team_leader_id` | `INTEGER` FK→`users.user_id` | pending | **Assign team leaders**; alternative `team_members.team_role`; which `members.member_id` vs `users.user_id`; pending |
| `created_at`,`updated_at` | `TIMESTAMPTZ` | pending | proposed |

### `sections`
`section_id` PK + `team_id` FK→teams + `name`/`section_name`. **Confirmed values Frontend/Backend/Database**; storage model **enum `section_name` + `CHECK` vs `sections` table** pending; exactly 3 per team pending. 
- `UNIQUE(team_id, section_name)`. 
- Confirmed **section name `Database`**, team called Club Tracking `database/` unrelated. 

### `team_members` [PROPOSED history + active + section modeling]
| Column | Type | Null | Notes |
|---|---|---|---|
| `team_member_id` | `INTEGER` identity | NOT NULL PK | name pending |
| `member_id` | `INTEGER` FK→`members.member_id` | NOT NULL | **every student**; canonical member pending |
| `team_id` | `INTEGER` FK→`teams.team_id` | NOT NULL | which team |
| `section_id` | `INTEGER` FK→`sections.section_id` | NOT NULL | which section; `section_name` alternative; `section→team` match |
| `membership_status` | `VARCHAR(50)` | pending | proposed `{active,inactive}`; confirmed only active-uniqueness |
| `is_leader` | `BOOLEAN` | NULL/pending | leader assignment alternative |
| `team_role` | `VARCHAR(50)` | NULL | pending; don't invent |
| `joined_at` | `TIMESTAMPTZ` | pending | history; `joining_date` in members separate; alias `started_at` |
| `left_at`,`ended_at`,`revoked_at` | `TIMESTAMPTZ` | NULL | history; alias pending; `CHECK(left_at >= joined_at)` pending |
| `created_at`,`updated_at` | `TIMESTAMPTZ` | pending | proposed |

**Canonical active membership:** 
- **Confirmed model** `members.team_id` + `members.section_id` [MEMBER2 PROPOSED; not overwritten]. 
- **Option A:** `members.team_id` authoritative current team; `team_members` history. 
- **Option B:** `team_members` authoritative active + history; `members.team_id` cache. 
- **Recommend Option A if confirmed one team + no history; Option B if history + DB active enforcement.** Member1 choice. 

### `project_teams` [recap; detailed `projects`]
`project_team_id`,`project_id`,`team_id`,`assigned_at`,`removed_at`. **UNIQUE(project_id,team_id).** 

## 7. Enforcement of **no multiple active teams** + **one section**

Confirmed rule + task restatement. Historical membership separate from active. **PostgreSQL-compatible** options **[proposed; NOT executed; no SQL file]:** 
1. **Simple current-only:** `UNIQUE(member_id)` on `team_members`, no history rows; or rely on `members.team_id`. 
2. **Active + history:** **partial unique index** `UNIQUE(member_id) WHERE membership_status='active' AND left_at IS NULL` (also `ended_at`, `revoked_at`; final column pending); then insert new active only after closing old. 
3. **`members.team_id` as source:** UNIQUE `member_id` always; change `team_id` + `section_id` + append `team_members` history in one transaction. 
4. **`team_members` as source:** `members.team_id` denormalized; app transaction + active partial unique. 
5. **Exclusion + range `tstzrange`** for date-ranged membership history; only if overlap rules confirmed. 
- **Don't** rely only on app checks if concurrent inserts; DB partial unique/transaction + app. 
- **No history overwrite.** 
- **One section per student** from `members.section_id`; section must belong to `members.team_id`. 
- **Exactly 3 sections per team** pending enforcement. 

**Rule correction wording:** confirmed says one team; task says no multiple *active* teams; history allowed. 

## 8. PK + FK
`teams`,`sections`,`team_members`. `sections.team_id→teams`. `team_members.member_id→members`; `team_members.team_id→teams`; `team_members.section_id→sections`. `teams.team_leader_id→users` OR `team_members.is_leader`. 

## 9. Relationships + cardinality
`teams` 1:N `members`. `teams` 1:N `sections`. `teams` 1:N `team_members`. `members` 1:1 or history `team_members`. `teams` M:N `projects`. `teams` N:1 team leader `users`. `members` one team + section. 

## 10. Unique + check
- `UNIQUE(team_id,section_name)`. 
- no duplicate current `member_id`. 
- `UNIQUE(member_id) WHERE active...`. 
- `UNIQUE(project_id,team_id)`. 
- `section→team`. `membership dates`. **no invented extra uniqueness.** 

## 11. Indexes
`teams.team_name`, `teams.team_leader_id`, `team_members.member_id`,`team_members.team_id`,`team_members.section_id`,`team_members.membership_status`, `team_members.left_at`, `sections.team_id`, `project_teams`. 

## 12. Business rules
Confirmed BR-02,BR-03,BR-04,BR-16 + task-stated `no multiple active teams`, `create teams`, `add students`, `assign leaders`, `projects`, `history`. **No invented permissions / status.** 

## 13. Example use cases
Create team + 3 sections; add Student to Frontend; move student within team preserving history; reject second active team; assign Team Leader; TL views all sections in own team; connect team to project. 

## 14. Validation
- no multiple active teams; one section; section→team; FK; history preserved; exactly 3 sections if approved; team leader valid `users`/`members`. 

## 15. Dependencies
**Member1** canonical `team_members` + `members.team_id` reconciliation + `sections` + naming + policy. **Member2** `members`,`users`. **Member4** attendance + activity reads. **Member3** project_teams. 

## 16. Pending
- `team_members` + `members.team_id/section_id` canonical; history; `team_leader_id`; `is_leader`; `team_role`; `membership_status`; `joined_at`,`left_at`,`revoked_at`; `section` storage + `sections` + alias + `UNIQUE` + exactly3; project_teams + assignment + history + permissions. 

### Sample
```text
teams:(1,'Team Algebra')
sections:(1,team_id=1,name='Frontend'),(2,...'Backend'),(3,...'Database')
members.team_id=1 member.section_id=1
team_members test membership history rows (test-only)
```
### Tests
create team+3 sections; add member active; reject second active team; section→team; no dup; history retained; assign leader; connect project. not executed.

---

## prisma/schema.prisma

```prisma
// Team Algebra - Club Tracking System
// Database technology: PostgreSQL. ORM: Prisma.
//
// TODO: The integrated Prisma schema will be developed after ERD approval.
// No models are defined in this phase. See database-diagrams/ and database-docs/phase2/.
// Do not run Prisma migrations, resets, or seeds until this schema is completed and approved.
``````

---

## prisma/seed.ts

```typescript
// Team Algebra - Club Tracking System
// TODO: Seed data will be defined after the approved Prisma schema is integrated.
// Do not run `prisma db seed` or any seed command while schema.prisma is a stub.
``````

---

## database-scripts/create-member4-test-database.sql

```sql
-- Team Algebra - Club Tracking System
-- Member 4 - Test Database Creation
-- Purpose: Creates an isolated database for Member 4 testing.
-- Execute only if the database does not already exist.

CREATE DATABASE club_tracking_member4_test;
``````

---

## database-scripts/member4-tables.sql

```sql

-- ============================================================================
-- Team Algebra - Club Tracking System
-- Member 4 - Attendance Management and Club Activities
-- PostgreSQL DDL for Member 4 owned tables ONLY.
--
-- STATUS: Draft for review. NOT executed against any database.
--
-- SAFETY / SCOPE:
--   * No tables owned by Member 1/2/3 are created here (no `members`, `users`,
--     `projects`, `teams`, `tasks`, or any central table).
--   * No DROP, TRUNCATE, ALTER, or migration statements. No SQL is executed.
--   * Statements are ordered by dependency (parents before children).
--   * Foreign keys reference agreed parent tables where known. Parents marked
--     PENDING are NOT created here and their final name/PK must be confirmed
--     by Member 1/2/3 before execution. Nothing about parents is invented.
--
-- PRIMARY KEY CONVENTION (Member 1 proposal - NOT OFFICIALLY APPROVED):
--   * INTEGER key per table, PostgreSQL `GENERATED BY DEFAULT AS IDENTITY`.
--   * Foreign keys use compatible INTEGER types.
--   * Join tables: surrogate identity PK + separate UNIQUE to prevent duplicates.
--
-- REFERENCED PARENTS (owned elsewhere; NOT created here; PENDING final naming):
--   * members(member_id)   - Member 2 (member profile). CONFIRMED term is
--                            "student"; final table name/PK pending.
--   * users(user_id)       - Member 2 (individual login account). Pending.
--   * projects(project_id) - Member 3. Pending. (Only `documents` references it.)
--
-- NO BUSINESS RULES ARE INVENTED. The confirmed project rules are unaffected.
-- ============================================================================

-- ----------------------------------------------------------------------------
-- MODULE 1: ATTENDANCE MANAGEMENT
-- ----------------------------------------------------------------------------

CREATE TABLE attendance (
    attendance_id     INTEGER GENERATED BY DEFAULT AS IDENTITY PRIMARY KEY,
    member_id         INTEGER NOT NULL
        REFERENCES members(member_id)
        ON DELETE RESTRICT ON UPDATE CASCADE,
    attendance_date   DATE NOT NULL,
    attendance_status VARCHAR(50) NOT NULL,
    check_in_at       TIMESTAMPTZ,
    check_out_at      TIMESTAMPTZ,
    notes             TEXT,
    created_at        TIMESTAMPTZ NOT NULL DEFAULT now(),

    CONSTRAINT uq_attendance_member_date UNIQUE (member_id, attendance_date),

    CONSTRAINT chk_attendance_checkout
        CHECK (
            check_out_at IS NULL
            OR check_in_at IS NULL
            OR check_out_at >= check_in_at
        )
);

-- uq_attendance_member_date already indexes member_id as its leading column.
CREATE INDEX idx_attendance_date
    ON attendance(attendance_date);

CREATE INDEX idx_attendance_status
    ON attendance(attendance_status);


-- ----------------------------------------------------------------------------
-- MODULE 2: LEAVE MANAGEMENT
-- ----------------------------------------------------------------------------

CREATE TABLE leave_requests (
    leave_id        INTEGER GENERATED BY DEFAULT AS IDENTITY PRIMARY KEY,
    member_id       INTEGER NOT NULL
        REFERENCES members(member_id)
        ON DELETE RESTRICT ON UPDATE CASCADE,
    leave_type      VARCHAR(50) NOT NULL,
    start_date      DATE NOT NULL,
    end_date        DATE NOT NULL,
    reason          TEXT NOT NULL,
    approval_status VARCHAR(50) NOT NULL DEFAULT 'pending',
    reviewed_by     INTEGER
        REFERENCES users(user_id)
        ON DELETE SET NULL ON UPDATE CASCADE,
    reviewed_at     TIMESTAMPTZ,
    review_remarks  TEXT,
    created_at      TIMESTAMPTZ NOT NULL DEFAULT now(),
    updated_at      TIMESTAMPTZ,

    CONSTRAINT chk_leave_dates
        CHECK (end_date >= start_date),

    CONSTRAINT chk_leave_approval_status
        CHECK (approval_status IN ('pending', 'approved', 'rejected'))
);

CREATE INDEX idx_leave_member_id
    ON leave_requests(member_id);

CREATE INDEX idx_leave_dates
    ON leave_requests(start_date, end_date);

CREATE INDEX idx_leave_status
    ON leave_requests(approval_status);

CREATE INDEX idx_leave_reviewed_by
    ON leave_requests(reviewed_by);


-- ----------------------------------------------------------------------------
-- MODULE 3: MEETING MANAGEMENT
-- ----------------------------------------------------------------------------

CREATE TABLE meetings (
    meeting_id     INTEGER GENERATED BY DEFAULT AS IDENTITY PRIMARY KEY,
    meeting_title  VARCHAR(255) NOT NULL,
    description    TEXT,
    meeting_date   DATE NOT NULL,
    start_time     TIME NOT NULL,
    end_time       TIME,
    location       VARCHAR(255),
    meeting_link   VARCHAR(2048),
    created_by     INTEGER NOT NULL
        REFERENCES users(user_id)
        ON DELETE RESTRICT ON UPDATE CASCADE,
    meeting_status VARCHAR(50) NOT NULL,
    created_at     TIMESTAMPTZ NOT NULL DEFAULT now(),

    CONSTRAINT chk_meeting_times
        CHECK (end_time IS NULL OR end_time >= start_time)
);

CREATE INDEX idx_meetings_date
    ON meetings(meeting_date);

CREATE INDEX idx_meetings_created_by
    ON meetings(created_by);

CREATE INDEX idx_meetings_status
    ON meetings(meeting_status);


CREATE TABLE meeting_attendees (
    meeting_attendee_id INTEGER GENERATED BY DEFAULT AS IDENTITY PRIMARY KEY,
    meeting_id          INTEGER NOT NULL
        REFERENCES meetings(meeting_id)
        ON DELETE CASCADE ON UPDATE CASCADE,
    member_id           INTEGER NOT NULL
        REFERENCES members(member_id)
        ON DELETE RESTRICT ON UPDATE CASCADE,
    attendance_status   VARCHAR(50),

    CONSTRAINT uq_meeting_attendee
        UNIQUE (meeting_id, member_id)
);

-- uq_meeting_attendee already indexes meeting_id as its leading column.
CREATE INDEX idx_meeting_attendees_member
    ON meeting_attendees(member_id);


CREATE TABLE meeting_minutes (
    minutes_id INTEGER GENERATED BY DEFAULT AS IDENTITY PRIMARY KEY,
    meeting_id INTEGER NOT NULL UNIQUE
        REFERENCES meetings(meeting_id)
        ON DELETE CASCADE ON UPDATE CASCADE,
    content    TEXT NOT NULL,
    created_by INTEGER
        REFERENCES users(user_id)
        ON DELETE SET NULL ON UPDATE CASCADE,
    created_at TIMESTAMPTZ NOT NULL DEFAULT now()
);

-- meeting_id UNIQUE already indexes meeting_id.
CREATE INDEX idx_meeting_minutes_created_by
    ON meeting_minutes(created_by);


CREATE TABLE meeting_action_items (
    action_item_id        INTEGER GENERATED BY DEFAULT AS IDENTITY PRIMARY KEY,
    meeting_id            INTEGER NOT NULL
        REFERENCES meetings(meeting_id)
        ON DELETE CASCADE ON UPDATE CASCADE,
    description           TEXT NOT NULL,
    assigned_to_member_id INTEGER
        REFERENCES members(member_id)
        ON DELETE SET NULL ON UPDATE CASCADE,
    due_date              DATE,
    status                VARCHAR(50) NOT NULL,
    created_at            TIMESTAMPTZ NOT NULL DEFAULT now()
);

CREATE INDEX idx_action_items_meeting
    ON meeting_action_items(meeting_id);

CREATE INDEX idx_action_items_assigned
    ON meeting_action_items(assigned_to_member_id);

CREATE INDEX idx_action_items_status
    ON meeting_action_items(status);

CREATE INDEX idx_action_items_due_date
    ON meeting_action_items(due_date);


-- ----------------------------------------------------------------------------
-- MODULE 4: DOCUMENT MANAGEMENT
-- ----------------------------------------------------------------------------

CREATE TABLE documents (
    document_id     INTEGER GENERATED BY DEFAULT AS IDENTITY PRIMARY KEY,
    title           VARCHAR(255) NOT NULL,
    description     TEXT,
    file_name       VARCHAR(255) NOT NULL,
    file_url        VARCHAR(2048) NOT NULL,
    file_type       VARCHAR(100),
    uploaded_by     INTEGER NOT NULL
        REFERENCES users(user_id)
        ON DELETE RESTRICT ON UPDATE CASCADE,
    project_id      INTEGER
        REFERENCES projects(project_id)
        ON DELETE SET NULL ON UPDATE CASCADE,
    member_id       INTEGER
        REFERENCES members(member_id)
        ON DELETE SET NULL ON UPDATE CASCADE,
    document_status VARCHAR(50),
    upload_date     TIMESTAMPTZ NOT NULL DEFAULT now()

    -- CONFIRMED BR-18: students can upload project-related documents.
    -- General club documents are kept separate from task submission evidence.
    -- Task submission evidence belongs to Member 3 submissions.
    -- No duplicate-prevention rule beyond PK is invented.
);

CREATE INDEX idx_documents_uploaded_by
    ON documents(uploaded_by);

CREATE INDEX idx_documents_project_id
    ON documents(project_id);

CREATE INDEX idx_documents_member_id
    ON documents(member_id);

CREATE INDEX idx_documents_upload_date
    ON documents(upload_date);

CREATE INDEX idx_documents_file_type
    ON documents(file_type);


-- ----------------------------------------------------------------------------
-- MODULE 5A: NOTIFICATIONS
-- ----------------------------------------------------------------------------

CREATE TABLE notifications (
    notification_id   INTEGER GENERATED BY DEFAULT AS IDENTITY PRIMARY KEY,
    recipient_user_id INTEGER NOT NULL
        REFERENCES users(user_id)
        ON DELETE CASCADE ON UPDATE CASCADE,
    title             VARCHAR(255) NOT NULL,
    message           TEXT NOT NULL,
    notification_type VARCHAR(50) NOT NULL,
    is_read           BOOLEAN NOT NULL DEFAULT FALSE,
    created_at        TIMESTAMPTZ NOT NULL DEFAULT now(),
    read_at           TIMESTAMPTZ
);

-- Composite index supports recipient-specific unread/read lookups.
-- No separate recipient-only index is needed for this draft.
CREATE INDEX idx_notifications_is_read
    ON notifications(recipient_user_id, is_read);

CREATE INDEX idx_notifications_created
    ON notifications(created_at);

CREATE INDEX idx_notifications_type
    ON notifications(notification_type);


-- ----------------------------------------------------------------------------
-- MODULE 5B: DIRECT COMMUNICATION
-- ----------------------------------------------------------------------------

CREATE TABLE messages (
    message_id  INTEGER GENERATED BY DEFAULT AS IDENTITY PRIMARY KEY,
    sender_id   INTEGER NOT NULL
        REFERENCES users(user_id)
        ON DELETE RESTRICT ON UPDATE CASCADE,
    receiver_id INTEGER NOT NULL
        REFERENCES users(user_id)
        ON DELETE RESTRICT ON UPDATE CASCADE,
    content     TEXT NOT NULL,
    sent_at     TIMESTAMPTZ NOT NULL DEFAULT now(),
    is_read     BOOLEAN,
    read_at     TIMESTAMPTZ

    -- No chat rooms, group conversations, or attachments added.
);

CREATE INDEX idx_messages_sender
    ON messages(sender_id);

CREATE INDEX idx_messages_sent_at
    ON messages(sent_at);

-- Composite index supports receiver-specific unread/read lookups.
CREATE INDEX idx_messages_is_read
    ON messages(receiver_id, is_read);


-- ----------------------------------------------------------------------------
-- MODULE 6: SUPPORTING CLUB ACTIVITIES
-- ----------------------------------------------------------------------------

CREATE TABLE activities (
    activity_id     INTEGER GENERATED BY DEFAULT AS IDENTITY PRIMARY KEY,
    activity_name   VARCHAR(255) NOT NULL,
    description     TEXT,
    activity_date   DATE NOT NULL,
    start_time      TIME,
    end_time        TIME,
    location        VARCHAR(255),
    created_by      INTEGER NOT NULL
        REFERENCES users(user_id)
        ON DELETE RESTRICT ON UPDATE CASCADE,
    activity_status VARCHAR(50) NOT NULL,

    CONSTRAINT chk_activity_times
        CHECK (
            end_time IS NULL
            OR start_time IS NULL
            OR end_time >= start_time
        )
);

CREATE INDEX idx_activities_date
    ON activities(activity_date);

CREATE INDEX idx_activities_created_by
    ON activities(created_by);

CREATE INDEX idx_activities_status
    ON activities(activity_status);


CREATE TABLE activity_participants (
    activity_participant_id INTEGER GENERATED BY DEFAULT AS IDENTITY PRIMARY KEY,
    activity_id             INTEGER NOT NULL
        REFERENCES activities(activity_id)
        ON DELETE CASCADE ON UPDATE CASCADE,
    member_id               INTEGER NOT NULL
        REFERENCES members(member_id)
        ON DELETE RESTRICT ON UPDATE CASCADE,
    participation_details   TEXT,

    CONSTRAINT uq_activity_participant
        UNIQUE (activity_id, member_id)
);

-- uq_activity_participant already indexes activity_id as its leading column.
CREATE INDEX idx_activity_participants_member
    ON activity_participants(member_id);


-- ============================================================================
-- SUMMARY: 11 Member 4 tables, dependency ordered.
--
-- Module 1 Attendance:
--   attendance
--
-- Module 2 Leave:
--   leave_requests
--
-- Module 3 Meetings:
--   meetings
--   meeting_attendees
--   meeting_minutes
--   meeting_action_items
--
-- Module 4 Documents:
--   documents
--
-- Module 5 Communication:
--   notifications
--   messages
--
-- Module 6 Club Activities:
--   activities
--   activity_participants
--
-- PARENT DEPENDENCIES (not created here; pending final confirmation):
--   members(member_id)   - Member 2
--   users(user_id)       - Member 2
--   projects(project_id) - Member 3
--
-- STATUS: REVIEW DRAFT ONLY. NOT EXECUTED.
-- ============================================================================
``````

---

## database-scripts/member4-test-parents.sql

```sql

-- ============================================================================
-- Team Algebra - Club Tracking System
-- Member 4 - Test Parent Tables
--
-- PURPOSE:
--   Creates minimal parent tables required for testing Member 4's module.
--
-- DATABASE:
--   club_tracking_member4_test ONLY.
--
-- IMPORTANT SAFETY RULES:
--   1. Execute ONLY in the isolated Member 4 test database.
--   2. These are minimal test tables, NOT production tables.
--   3. This script is intended for a CLEAN test database.
--   4. Do not execute if users, members, or projects already exist.
--   5. Do not execute against the main club_tracking database.
--   6. No DROP, TRUNCATE, or ALTER operations are included.
-- ============================================================================


-- STEP 1: Create minimal parent tables

CREATE TABLE users (
    user_id INTEGER GENERATED BY DEFAULT AS IDENTITY PRIMARY KEY
);

CREATE TABLE members (
    member_id INTEGER GENERATED BY DEFAULT AS IDENTITY PRIMARY KEY
);

CREATE TABLE projects (
    project_id INTEGER GENERATED BY DEFAULT AS IDENTITY PRIMARY KEY
);


-- STEP 2: Insert sample parent records

INSERT INTO users DEFAULT VALUES;
INSERT INTO users DEFAULT VALUES;

INSERT INTO members DEFAULT VALUES;

INSERT INTO projects DEFAULT VALUES;


-- STEP 3: Verify inserted records

SELECT * FROM users;

SELECT * FROM members;

SELECT * FROM projects;


-- ============================================================================
-- END OF MEMBER 4 TEST PARENT TABLE SCRIPT
-- ============================================================================
``````

---

## database-scripts/member4-test-setup.sql

```sql

-- ============================================================================
-- Team Algebra - Club Tracking System
-- Member 4 - Attendance Management and Club Activities
-- FILE: member4-test-setup.sql
--
-- STATUS:
--   REVIEW-ONLY TEST HARNESS.
--   NOT APPROVED FOR PRODUCTION.
--   NOT EXECUTED.
--
-- PURPOSE:
--   Insert temporary sample records into all 11 Member-4 tables.
--   Verify the inserted records and roll back all table changes.
--
-- DATABASE:
--   club_tracking_member4_test ONLY.
--
-- IMPORTANT:
--   1. Run only in the isolated Member-4 test database.
--   2. Run member4-tables.sql first.
--   3. Required parent tables must already exist:
--        members(member_id)
--        users(user_id)
--        projects(project_id)
--   4. At least one member and TWO different users are required.
--   5. Proposed status values and column definitions still require
--      confirmation against the final approved schema.
--   6. No parent tables are created or modified.
--   7. No DROP, TRUNCATE, ALTER, or DELETE operations.
--   8. All inserted table rows are rolled back.
--   9. PostgreSQL identity sequences may still advance after rollback.
-- ============================================================================


-- ============================================================================
-- STEP 1: BEGIN TRANSACTION AND VERIFY DATABASE
-- ============================================================================

BEGIN;

-- Safety check: stop if connected to the wrong database.

DO $$
BEGIN
    IF current_database() <> 'club_tracking_member4_test' THEN
        RAISE EXCEPTION
            'TEST STOPPED: Run this script only in club_tracking_member4_test. Current database: %',
            current_database();
    END IF;
END;
$$;


-- ============================================================================
-- STEP 2: CREATE TEMPORARY TEST CONTEXT
-- ============================================================================

CREATE TEMP TABLE m4_test_context (
    test_tag TEXT NOT NULL,
    member_id INTEGER NOT NULL,
    user_id INTEGER NOT NULL,
    second_user_id INTEGER NOT NULL,
    meeting_id INTEGER,
    activity_id INTEGER
) ON COMMIT DROP;


-- ============================================================================
-- STEP 3: VALIDATE PARENT RECORDS
-- ============================================================================

DO $$
BEGIN
    IF NOT EXISTS (SELECT 1 FROM members) THEN
        RAISE EXCEPTION
            'TEST STOPPED: members table has no parent records.';
    END IF;

    IF (SELECT COUNT(*) FROM users) < 2 THEN
        RAISE EXCEPTION
            'TEST STOPPED: At least TWO users are required for message testing.';
    END IF;

    IF NOT EXISTS (SELECT 1 FROM projects) THEN
        RAISE NOTICE
            'No project records found. Document project_id will remain NULL.';
    END IF;
END;
$$;


-- Select one existing member and two distinct existing users.
-- A unique test tag identifies records created by this transaction.

INSERT INTO m4_test_context (
    test_tag,
    member_id,
    user_id,
    second_user_id
)
SELECT
    'M4_TEST_' || txid_current()::TEXT || '_' || pg_backend_pid()::TEXT,
    (SELECT member_id FROM members ORDER BY member_id LIMIT 1),
    (SELECT user_id FROM users ORDER BY user_id LIMIT 1),
    (SELECT user_id FROM users ORDER BY user_id LIMIT 1 OFFSET 1);


-- ============================================================================
-- STEP 4: ATTENDANCE
-- ============================================================================

-- Use a dedicated test date.
-- Stop if the selected member already has attendance on that date.

DO $$
DECLARE
    selected_member_id INTEGER;
BEGIN
    SELECT member_id
    INTO selected_member_id
    FROM m4_test_context;

    IF EXISTS (
        SELECT 1
        FROM attendance
        WHERE member_id = selected_member_id
          AND attendance_date = DATE '2096-12-04'
    ) THEN
        RAISE EXCEPTION
            'TEST STOPPED: Attendance already exists for the selected member and test date.';
    END IF;
END;
$$;


INSERT INTO attendance (
    member_id,
    attendance_date,
    attendance_status,
    check_in_at,
    notes
)
SELECT
    member_id,
    DATE '2096-12-04',
    'Present',
    TIMESTAMPTZ '2096-12-04 09:00:00+00',
    test_tag || '_ATTENDANCE'
FROM m4_test_context;


-- ============================================================================
-- STEP 5: LEAVE REQUEST
-- ============================================================================

INSERT INTO leave_requests (
    member_id,
    leave_type,
    start_date,
    end_date,
    reason,
    approval_status
)
SELECT
    member_id,
    'Annual',
    DATE '2096-12-10',
    DATE '2096-12-11',
    test_tag || '_LEAVE_REQUEST',
    'pending'
FROM m4_test_context;


-- ============================================================================
-- STEP 6: MEETING
-- ============================================================================

WITH inserted_meeting AS (
    INSERT INTO meetings (
        meeting_title,
        meeting_date,
        start_time,
        location,
        created_by,
        meeting_status
    )
    SELECT
        test_tag || '_MEETING',
        DATE '2096-12-04',
        TIME '10:00',
        'Temporary test room',
        user_id,
        'scheduled'
    FROM m4_test_context
    RETURNING meeting_id, meeting_title
)
UPDATE m4_test_context
SET meeting_id = inserted_meeting.meeting_id
FROM inserted_meeting
WHERE m4_test_context.test_tag || '_MEETING'
      = inserted_meeting.meeting_title;


-- Meeting attendee

INSERT INTO meeting_attendees (
    meeting_id,
    member_id,
    attendance_status
)
SELECT
    meeting_id,
    member_id,
    NULL
FROM m4_test_context;


-- Meeting minutes

INSERT INTO meeting_minutes (
    meeting_id,
    content,
    created_by
)
SELECT
    meeting_id,
    test_tag || '_MEETING_MINUTES',
    user_id
FROM m4_test_context;


-- Meeting action item

INSERT INTO meeting_action_items (
    meeting_id,
    description,
    assigned_to_member_id,
    status
)
SELECT
    meeting_id,
    test_tag || '_MEETING_ACTION',
    member_id,
    'open'
FROM m4_test_context;


-- ============================================================================
-- STEP 7: DOCUMENT
-- ============================================================================

-- General club document.
-- This is not a task submission or project submission file.
-- project_id and member_id are intentionally NULL.

INSERT INTO documents (
    title,
    file_name,
    file_url,
    uploaded_by,
    project_id,
    member_id
)
SELECT
    test_tag || '_DOCUMENT',
    'test.txt',
    'https://example.invalid/test.txt',
    user_id,
    NULL,
    NULL
FROM m4_test_context;


-- ============================================================================
-- STEP 8: NOTIFICATION
-- ============================================================================

INSERT INTO notifications (
    recipient_user_id,
    title,
    message,
    notification_type,
    is_read
)
SELECT
    user_id,
    test_tag || '_NOTIFICATION',
    'Temporary Member-4 test notification',
    'test',
    FALSE
FROM m4_test_context;


-- ============================================================================
-- STEP 9: DIRECT MESSAGE
-- ============================================================================

-- Sender and receiver are deliberately different users.

INSERT INTO messages (
    sender_id,
    receiver_id,
    content,
    is_read
)
SELECT
    user_id,
    second_user_id,
    test_tag || '_MESSAGE',
    FALSE
FROM m4_test_context
WHERE user_id <> second_user_id;


-- ============================================================================
-- STEP 10: CLUB ACTIVITY
-- ============================================================================

WITH inserted_activity AS (
    INSERT INTO activities (
        activity_name,
        activity_date,
        created_by,
        activity_status
    )
    SELECT
        test_tag || '_ACTIVITY',
        DATE '2096-12-04',
        user_id,
        'scheduled'
    FROM m4_test_context
    RETURNING activity_id, activity_name
)
UPDATE m4_test_context
SET activity_id = inserted_activity.activity_id
FROM inserted_activity
WHERE m4_test_context.test_tag || '_ACTIVITY'
      = inserted_activity.activity_name;


-- Activity participant

INSERT INTO activity_participants (
    activity_id,
    member_id
)
SELECT
    activity_id,
    member_id
FROM m4_test_context;


-- ============================================================================
-- STEP 11: VERIFY SPECIFIC TEST RECORDS
-- ============================================================================

-- These queries identify only records carrying this test's unique tag.
-- Expected count for each of the 11 tables: 1.

SELECT
    'attendance' AS table_name,
    COUNT(*) AS test_records
FROM attendance a
JOIN m4_test_context c
  ON a.member_id = c.member_id
WHERE a.attendance_date = DATE '2096-12-04'
  AND a.notes = c.test_tag || '_ATTENDANCE'

UNION ALL

SELECT
    'leave_requests',
    COUNT(*)
FROM leave_requests l
JOIN m4_test_context c
  ON l.member_id = c.member_id
WHERE l.reason = c.test_tag || '_LEAVE_REQUEST'

UNION ALL

SELECT
    'meetings',
    COUNT(*)
FROM meetings m
JOIN m4_test_context c
  ON m.meeting_id = c.meeting_id
WHERE m.meeting_title = c.test_tag || '_MEETING'

UNION ALL

SELECT
    'meeting_attendees',
    COUNT(*)
FROM meeting_attendees ma
JOIN m4_test_context c
  ON ma.meeting_id = c.meeting_id
 AND ma.member_id = c.member_id

UNION ALL

SELECT
    'meeting_minutes',
    COUNT(*)
FROM meeting_minutes mm
JOIN m4_test_context c
  ON mm.meeting_id = c.meeting_id
WHERE mm.content = c.test_tag || '_MEETING_MINUTES'

UNION ALL

SELECT
    'meeting_action_items',
    COUNT(*)
FROM meeting_action_items mai
JOIN m4_test_context c
  ON mai.meeting_id = c.meeting_id
WHERE mai.description = c.test_tag || '_MEETING_ACTION'

UNION ALL

SELECT
    'documents',
    COUNT(*)
FROM documents d
JOIN m4_test_context c
  ON d.title = c.test_tag || '_DOCUMENT'

UNION ALL

SELECT
    'notifications',
    COUNT(*)
FROM notifications n
JOIN m4_test_context c
  ON n.title = c.test_tag || '_NOTIFICATION'

UNION ALL

SELECT
    'messages',
    COUNT(*)
FROM messages msg
JOIN m4_test_context c
  ON msg.sender_id = c.user_id
 AND msg.receiver_id = c.second_user_id
WHERE msg.content = c.test_tag || '_MESSAGE'

UNION ALL

SELECT
    'activities',
    COUNT(*)
FROM activities a
JOIN m4_test_context c
  ON a.activity_id = c.activity_id
WHERE a.activity_name = c.test_tag || '_ACTIVITY'

UNION ALL

SELECT
    'activity_participants',
    COUNT(*)
FROM activity_participants ap
JOIN m4_test_context c
  ON ap.activity_id = c.activity_id
 AND ap.member_id = c.member_id;


-- ============================================================================
-- STEP 12: WHOLE-TABLE DIAGNOSTIC CHECKS
-- ============================================================================

-- IMPORTANT:
-- These queries inspect the entire test tables, not only this test's rows.
-- Existing unrelated problems may also appear in the results.
-- Expected result for each query: zero rows if the corresponding
-- whole-table rule is satisfied.


-- Duplicate attendance records

SELECT
    member_id,
    attendance_date,
    COUNT(*) AS duplicate_count
FROM attendance
GROUP BY member_id, attendance_date
HAVING COUNT(*) > 1;


-- Duplicate meeting attendees

SELECT
    meeting_id,
    member_id,
    COUNT(*) AS duplicate_count
FROM meeting_attendees
GROUP BY meeting_id, member_id
HAVING COUNT(*) > 1;


-- Duplicate activity participants

SELECT
    activity_id,
    member_id,
    COUNT(*) AS duplicate_count
FROM activity_participants
GROUP BY activity_id, member_id
HAVING COUNT(*) > 1;


-- Invalid leave date ranges

SELECT leave_id
FROM leave_requests
WHERE end_date < start_date;


-- Invalid attendance checkout times

SELECT attendance_id
FROM attendance
WHERE check_out_at < check_in_at;


-- ============================================================================
-- STEP 13: NEGATIVE TEST EXPECTATIONS (NOT EXECUTED)
-- ============================================================================

-- The following cases should fail when tested separately:
--
-- 1. Duplicate attendance for the same member and date:
--    uq_attendance_member_date.
--
-- 2. Leave end_date earlier than start_date:
--    chk_leave_dates.
--
-- 3. Invalid leave approval_status:
--    chk_leave_approval_status (if approved in final schema).
--
-- 4. Meeting end_time earlier than start_time:
--    chk_meeting_times (if approved in final schema).
--
-- 5. Activity end_time earlier than start_time:
--    chk_activity_times (if approved in final schema).
--
-- 6. Duplicate meeting attendee:
--    uq_meeting_attendee.
--
-- 7. Second meeting_minutes row for the same meeting:
--    UNIQUE meeting_minutes.meeting_id.
--
-- 8. Duplicate activity participant:
--    uq_activity_participant.
--
-- 9. check_out_at earlier than check_in_at:
--    chk_attendance_checkout.
--
-- 10. Invalid foreign-key references:
--     Expected to fail through the relevant foreign-key constraints.
--
-- These negative tests are documentation only.
-- They are NOT executed by this script.
--
-- All constraint names must be checked against member4-tables.sql.


-- ============================================================================
-- STEP 14: ROLLBACK ALL TEST RECORDS
-- ============================================================================

-- All inserted table rows are discarded.
-- The temporary context table is also removed when the transaction ends.
--
-- PostgreSQL identity sequences may still advance.

ROLLBACK;


-- ============================================================================
-- END OF MEMBER-4 REVIEW-ONLY TEST HARNESS
-- ============================================================================
``````

---

## database-scripts/sample-data.sql

```sql
-- Team Algebra - Club Tracking System
-- TODO: Sample data will be added after the schema is approved.
-- No tables exist yet; do not run against any database. Not destructive by itself, but verify schema first.
``````

---

## database-scripts/test-queries.sql

```sql
-- Team Algebra - Club Tracking System
-- TODO: Test queries will be added after the schema is approved.
-- Read-only checks preferred once tables exist; do not run anything destructive.
``````

