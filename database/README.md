# Team Algebra – Club Tracking System: Database

## Project overview

This `database/` folder contains the database architecture, documentation, diagrams, module designs, Prisma setup, and SQL scripts for the **Team Algebra – Club Tracking System**. It is part of the main repository alongside `frontend/` and `backend/`, and work here must not modify those folders.

**Current status:** structure and starter documentation only. No final schema, no ERD approval, no migrations, no seeded data.

## Database technology

- **PostgreSQL** — relational database.

## ORM

- **Prisma ORM** — schema in `prisma/schema.prisma`, migrations in `prisma/migrations/`, seed in `prisma/seed.ts`.
- `prisma/schema.prisma` is currently a **TODO stub**; the integrated schema will be developed after ERD approval.

## Folder structure

```text
database/
│
├── database-docs/
│   ├── phase1/
│   │   ├── requirements.md
│   │   ├── business_rules.md
│   │   ├── functional_requirements.md
│   │   ├── system_users.md
│   │   ├── scope.md
│   │   └── phase1_summary.md
│   │
│   ├── phase2/
│   │   ├── entity_identification.md
│   │   ├── attribute_identification.md
│   │   ├── primary_key_identification.md
│   │   ├── foreign_key_identification.md
│   │   ├── relationship_identification.md
│   │   ├── cardinality_participation.md
│   │   ├── unique_constraint_identification.md
│   │   └── business_rules_constraint_mapping.md
│   │
│   ├── relationships.md
│   ├── table-documentation.md
│   └── indexing-strategy.md
│
├── database-diagrams/
│   ├── complete-erd.md
│   ├── authentication-erd.md
│   ├── member-erd.md
│   ├── project-erd.md
│   ├── task-erd.md
│   ├── progress-erd.md
│   └── attendance-erd.md
│
├── modules/
│   ├── authentication.md
│   ├── members.md
│   ├── projects.md
│   ├── teams.md
│   ├── tasks.md
│   ├── progress.md
│   ├── submissions.md
│   ├── attendance.md
│   ├── leave-management.md
│   ├── meetings.md
│   ├── documents.md
│   ├── communication.md
│   └── supporting-modules.md
│
├── prisma/
│   ├── schema.prisma
│   ├── seed.ts
│   └── migrations/          (empty; no migrations generated)
│
├── database-scripts/
│   ├── sample-data.sql
│   └── test-queries.sql
│
├── .env.example
└── README.md
```

## Purpose of each major folder

- **`database-docs/`** — database documentation.
  - **`phase1/`** — Phase 1 outputs: requirements, business rules, functional requirements, system users, scope, Phase 1 summary.
  - **`phase2/`** — Phase 2 outputs: entity, attribute, key, relationship, cardinality, uniqueness identification and business-rule → constraint mapping.
  - **`relationships.md`** — cross-entity relationship documentation.
  - **`table-documentation.md`** — per-table reference documentation (to be completed after schema approval).
  - **`indexing-strategy.md`** — PostgreSQL indexing strategy (to be finalized after schema approval; no indexes created yet).
- **`database-diagrams/`** — ER diagrams as Markdown. Currently **placeholders**; no diagram has been designed or approved. When diagrams are added, use **Mermaid ER diagram syntax** (`erDiagram`) where appropriate.
- **`modules/`** — per-module database design documentation (authentication, members, projects, teams, tasks, progress, submissions, attendance, leave management, meetings, documents, communication, supporting modules).
- **`prisma/`** — Prisma setup: `schema.prisma`, `seed.ts`, and empty `migrations/`. No migrations are generated in this phase.
- **`database-scripts/`** — SQL scripts: `sample-data.sql`, `test-queries.sql` (currently TODO stubs; nothing destructive; not executed).
- **`.env.example`** — environment template with **placeholder credentials only**. Copy to a local `.env` and fill real values locally; never commit `.env` or real secrets.

## Database development phases

Starter scaffolding only; phases below are the working order. Unconfirmed items stay **pending confirmation**.

1. **Phase 1 – Requirements & scope** (`database-docs/phase1/`): requirements, confirmed business rules, functional requirements, system users, scope. *In progress as starter templates; not yet formally approved.*
2. **Phase 2 – Entity & relationship design** (`database-docs/phase2/`): entity, attribute, key, relationship, cardinality, uniqueness identification; rule → constraint mapping. *Starter templates; not yet finalized.*
3. **ERD design & review** (`database-diagrams/`): Mermaid ERDs per module + complete ERD; **must be designed and reviewed** before schema work. *Not started.*
4. **Schema integration**: develop integrated `prisma/schema.prisma` (PostgreSQL + Prisma) **after ERD approval**. *Not started.*
5. **Migrations**: create and review Prisma migrations in `prisma/migrations/`. *Not started; none generated.*
6. **Seed & sample data**: `prisma/seed.ts`, `database-scripts/sample-data.sql`. *Not started.*
7. **Testing & documentation**: `database-scripts/test-queries.sql`, table docs, indexing strategy. *Not started.*

No `prisma migrate`, `prisma db push`, `prisma db seed`, `prisma db reset`, or other destructive database operations are part of the current task.

## Team member responsibilities

**Team Algebra – Club Tracking System.**

- **Member 1 – Database Team Leader:** Database Architecture, ER Diagram Design, Database Documentation, and Integration.
  - Owns `database/` structure, documentation standards, ERD review, Prisma schema integration, and coordination with frontend/backend.
- **Frontend:** owns `frontend/` (not modified by database work).
- **Backend:** owns `backend/` (not modified by database work).
- **Other team members:** specific responsibilities **pending confirmation**; no additional assignments are invented here.

## Git collaboration guidelines

- Work inside `database/` only for database tasks; **do not modify `frontend/` or `backend/`.**
- Create **feature branches** for changes; do not commit directly to `main`/`master`.
- **Never commit secrets:** no real `.env`, credentials, keys, or tokens. Commit only `.env.example` with placeholder values.
- **Do not create another Git repository** or nested `.git` inside `database/`.
- Keep changes small and reviewable; open pull requests for review before merging.
- **Do not commit generated migrations** until schema is approved and migrations are explicitly requested; `prisma/migrations/` stays empty in this phase.
- **Do not run** `prisma migrate`, `prisma db push`, `prisma db seed`, `prisma db reset`, SQL drops/truncates, or any destructive database operation without explicit approval.
- Preserve existing approved documentation; do not delete, rename, or overwrite files without explicit instruction.
- Update relevant documentation in the same PR as design changes.
- Commit messages should be clear (e.g., `docs(database): add Phase 1 business rules`, `feat(database): add approved Prisma schema`).
