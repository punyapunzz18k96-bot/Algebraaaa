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
