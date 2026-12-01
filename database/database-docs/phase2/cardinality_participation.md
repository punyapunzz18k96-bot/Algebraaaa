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
