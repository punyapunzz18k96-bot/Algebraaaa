# Phase 2 Foreign Key Identification

> **Status:** Starter template. Foreign keys are **not finalized**; confirmed relationships are listed, exact columns pending.

## Purpose

Identify foreign keys required to enforce relationships between entities in PostgreSQL/Prisma. Confirmed relationships from project rules are recorded; nothing is invented.

## Scope

- Foreign key relationships between entities.
- Referential integrity expectations.
- Confirmed facts only; column names and cascade behavior pending.

## Relevant database design details

### Confirmed relationships that imply foreign keys (pending final modeling)
- Student → Team (each student belongs to only one team).
- Student → Section (each student belongs to one section within their team; section belongs to a team).
- Section → Team (each team has Frontend, Backend, Database sections).
- Task → Project (tasks belong to projects; pending confirmation).
- Task → assigned Student (each task is assigned to one student).
- DailyWorkUpdate → Student and DailyWorkUpdate → Task (daily updates reference a student and a task).
- Project → creator (Admin / Project Manager who created it; pending).
- Project Manager → managed Projects (Project Manager views projects they manage; assignment model pending).
- TaskReview/Approval → Task + reviewing user (Admin / Project Manager / Team Leader; pending).
- Document → Student + Document → Project (student-uploaded project-related documents; pending).
- Team Leader → Team (scope of team leader; model pending).
- Student → current Project (one project at a time; model pending — FK vs. separate assignment entity).

### Conventions under consideration (pending — not decided)
- Referential actions (`ON DELETE` / `ON UPDATE`, Prisma `onDelete`/`onUpdate`) — pending.
- Nullable vs. required foreign keys — pending.

## Pending decisions

- [ ] Final foreign key list with column names.
- [ ] Join/assignment entities vs. direct foreign keys.
- [ ] Cascade behavior — pending confirmation.
- [ ] Foreign keys for unconfirmed modules — pending confirmation.
