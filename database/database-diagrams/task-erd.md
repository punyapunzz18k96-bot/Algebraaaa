# Task ER Diagram

## Purpose

Show entities and relationships for tasks: creation, assignment to one student, and review/approval.

## Scope

- Task subset of the schema.

## Status

**Diagram not yet designed.** This file is a placeholder.

**TODO: The task ERD must be designed and reviewed before it is added here.**

- Confirmed: Project Manager and Team Leader can create and assign tasks; each task is assigned to one student; a student can have multiple tasks within their project; Admin, Project Manager, and Team Leader can review and approve completed tasks.
- Task fields, task→project linkage, and approval-state model pending; nothing is drawn yet.
- When added, use **Mermaid ER diagram syntax** (`erDiagram`) where appropriate.

## Relevant database design details

- Placeholder only; no diagram content yet.
- Confirmed inputs: Project Manager and Team Leader create/assign tasks; one task to one student; multiple tasks per student; review/approval by Admin, Project Manager, Team Leader.
- Module doc: `modules/tasks.md`. Target output: Mermaid `erDiagram`.

## Pending decisions

- [ ] Task entities/attributes/keys.
- [ ] Approval/review entity model.
- [ ] ERD review sign-off; Mermaid content.
