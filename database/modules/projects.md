# Projects Module

> **Status:** Starter template. No schema defined; confirmed facts only.

## Purpose

Document the database design for projects: creation, management, and student project assignment.

## Scope

- Project records, creators/managers, student assignment.

## Relevant database design details

### Confirmed
- Admin and Project Manager can create projects.
- Project Manager can view projects they manage and their progress.
- A student can work on only one project at a time.
- A student can have multiple tasks within their project.
- Project Manager and Team Leader can create and assign tasks (see `tasks.md`).
- Admin, Project Manager, Team Leader can review and approve completed tasks (see `tasks.md`).

### Pending
- Project fields, keys; project ↔ team relationships; Project Manager assignment model; project-assignment entity vs. direct reference; "one project at a time" enforcement — pending confirmation.
- See `database-diagrams/project-erd.md` (placeholder).

## Pending decisions

- [ ] Final project entities/attributes after ERD approval.
- [ ] Confirm "one project at a time" semantics.
