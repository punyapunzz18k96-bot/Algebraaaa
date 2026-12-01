# Phase 1 Functional Requirements

> **Status:** Starter template. Only confirmed behaviors are listed; everything else is pending. Phase 1 output not yet formally approved.

## Purpose

Describe what the system must do from a database perspective — which data must be stored, created, updated, and queried — to support Phase 2 design and later Prisma schema integration.

## Scope

- Functional requirements relevant to the **database layer** of the Club Tracking System.
- Confirmed behaviors come from the confirmed project rules; no additional requirements are invented.

## Relevant database design details

### Confirmed functional requirements

#### Authentication & accounts
- **FR-01** Every student has an individual login account; login credentials must be stored per student (exact auth model pending).

#### Roles & access control
- **FR-02** Roles include Admin, Project Manager, Team Leader, and Student (see `system_users.md`); role storage pending confirmation.
- **FR-03** Admin can create projects; Project Manager can create projects.
- **FR-04** Project Manager can create and assign tasks; Team Leader can create and assign tasks.
- **FR-05** Admin, Project Manager, and Team Leader can review and approve completed tasks.
- **FR-06** Only Admin can view all students' daily progress.
- **FR-07** Project Manager can view projects they manage and their progress.
- **FR-08** Team Leader can view students in their own team across all sections.
- **FR-09** Students can view only their own progress.

#### Teams, sections & membership
- **FR-10** Store teams; each team has Frontend, Backend, and Database sections.
- **FR-11** Store student membership: each student belongs to exactly one team and one section within that team.

#### Projects & tasks
- **FR-12** Store projects; a student can work on only one project at a time.
- **FR-13** Store tasks; each task is assigned to exactly one student; a student can have multiple tasks within their project.
- **FR-14** Support task review/approval status transitions for completed tasks (state model pending confirmation).

#### Daily work updates (progress / submissions)
- **FR-15** Students submit daily work updates.
- **FR-16** Only one daily work update per student per task per day.
- **FR-17** Daily work updates cannot be edited after submission.

#### Documents
- **FR-18** Students can upload project-related documents (storage model pending confirmation).

### Non-goals for now
- No final Prisma schema is written in Phase 1.
- No migrations are generated in Phase 1.

## Pending decisions

- [ ] Non-functional requirements (performance, concurrency, auditing, backups) — pending confirmation.
- [ ] Exact data fields for each entity — to be finalized in Phase 2 attribute identification.
- [ ] Functional requirements for attendance, leave management, meetings, communication, supporting modules — pending confirmation.
- [ ] Approval workflow details for completed tasks (states, who sets them, timestamps) — pending confirmation.
- [ ] Document types, file storage location, and size limits — pending confirmation.
