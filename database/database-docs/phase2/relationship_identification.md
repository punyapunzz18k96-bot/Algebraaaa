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
