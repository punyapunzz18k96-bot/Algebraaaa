# Tasks Module

> **Status:** Starter template. No schema defined; confirmed facts only.

## Purpose

Document the database design for tasks: creation, assignment, and review/approval.

## Scope

- Task records, assignment to one student, review/approval.

## Relevant database design details

### Confirmed
- Project Manager and Team Leader can create and assign tasks.
- Each task is assigned to one student.
- A student can have multiple tasks within their project.
- A student can work on only one project at a time (see `projects.md`).
- Admin, Project Manager, and Team Leader can review and approve completed tasks.

### Pending
- Task fields, keys; task → project linkage; approval/review entity and state model; timestamps — pending confirmation.
- See `database-diagrams/task-erd.md` (placeholder).

## Pending decisions

- [ ] Final task entities/attributes after ERD approval.
- [ ] Approval workflow states and reviewer references.
