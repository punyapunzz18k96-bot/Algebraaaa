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
