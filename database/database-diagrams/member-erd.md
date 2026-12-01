# Member ER Diagram

## Purpose

Show entities and relationships for members/students, teams, and sections.

## Scope

- Member/team/section subset of the schema.

## Status

**Diagram not yet designed.** This file is a placeholder.

**TODO: The member ERD must be designed and reviewed before it is added here.**

- Confirmed: every student has an individual login account; each student belongs to only one team; each team has Frontend, Backend, and Database sections; each student belongs to one section within their team.
- Final member entities, keys, and cardinality pending; nothing is drawn yet.
- When added, use **Mermaid ER diagram syntax** (`erDiagram`) where appropriate.

## Relevant database design details

- Placeholder only; no diagram content yet.
- Confirmed inputs: one team per student; each team has Frontend, Backend, Database sections; one section per student; individual login.
- Module docs: `modules/members.md`, `modules/teams.md`. Target output: Mermaid `erDiagram`.

## Pending decisions

- [ ] Member entities/attributes/keys.
- [ ] Team Leader assignment model.
- [ ] ERD review sign-off; Mermaid content.
