# Phase 1 Scope

> **Status:** Starter template. Scope boundaries are partially confirmed; remaining items pending confirmation.

## Purpose

Define what is in scope and out of scope for Phase 1 database requirements and overall database design for the Club Tracking System.

## Scope

- **In scope (this task):** organizing the `database/` folder structure and starter documentation; not schema implementation.
- **Confirmed boundaries** from project rules are listed under Relevant database design details.

## Relevant database design details

### In scope (confirmed for this project)
- Individual student login accounts.
- Teams and sections (Frontend, Backend, Database sections per team; one team + one section per student).
- Projects and project assignment (one project per student at a time).
- Tasks and task assignment (one task → one student; multiple tasks per student; creation/assignment by Project Manager and Team Leader; projects created by Admin and Project Manager).
- Daily work updates (one per student per task per day; no editing after submission).
- Task review/approval by Admin, Project Manager, Team Leader.
- Progress visibility rules for Admin, Project Manager, Team Leader, Student.
- Student upload of project-related documents.
- Modules scaffolded in `database/modules/` (attendance, leave management, meetings, communication, supporting modules) — **content pending confirmation**.

### Confirmed out of scope for this task
- Writing the final Prisma schema (`schema.prisma` stays a TODO stub until ERD approval).
- Generating Prisma migrations; running `prisma migrate`, `prisma db seed`, `prisma db push`, resets, or any destructive database operations.
- Modifying `frontend/` or `backend/`.
- Creating real `.env` files or real credentials.
- Inventing business rules, schema fields, or ER diagrams.

## Pending decisions

- [ ] Full in-scope module list (attendance/leave/meetings/communication/supporting details).
- [ ] Out-of-scope items to be confirmed with the team.
- [ ] Integration approach with `backend/` (Prisma client location, schema ownership) — pending.
- [ ] Data retention, archival, auditing scope — pending confirmation.
