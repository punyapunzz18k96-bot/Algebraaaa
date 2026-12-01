# Progress ER Diagram

## Purpose

Show entities and relationships for progress tracking: daily work updates and progress visibility.

## Scope

- Progress/daily-update subset of the schema.

## Status

**Diagram not yet designed.** This file is a placeholder.

**TODO: The progress ERD must be designed and reviewed before it is added here.**

- Confirmed: students submit daily work updates; only one daily work update per student per task per day; daily work updates cannot be edited after submission; visibility rules for Admin, Project Manager, Team Leader, Student.
- Daily-update fields and day column pending; nothing is drawn yet.
- When added, use **Mermaid ER diagram syntax** (`erDiagram`) where appropriate.

## Relevant database design details

- Placeholder only; no diagram content yet.
- Confirmed inputs: daily work updates; one per student per task per day; cannot be edited after submission; progress visibility rules.
- Module docs: `modules/progress.md`, `modules/submissions.md`. Target output: Mermaid `erDiagram`.

## Pending decisions

- [ ] Progress/daily-update entities/attributes/keys.
- [ ] Uniqueness (student, task, day) modeling; immutability enforcement.
- [ ] ERD review sign-off; Mermaid content.
