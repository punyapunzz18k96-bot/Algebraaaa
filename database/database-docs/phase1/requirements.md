# Phase 1 Requirements

> **Status:** Starter template — Phase 1 output not yet completed or formally approved.

## Purpose

Capture the requirements for the **Team Algebra – Club Tracking System** database so that Phase 2 (entity/relationship design), ERD review, and the Prisma schema can build on an agreed foundation. This document belongs to Phase 1 of the database development process.

## Scope

- Database-related requirements for the Club Tracking System.
- Confirmed project rules are listed as **Confirmed requirements** below; everything else is marked **Pending confirmation**.
- This document does not define the final schema; schema work starts only after ERD approval.

### Confirmed requirements

The following rules are confirmed for this project:

1. Every student has an individual login account.
2. Each student belongs to only one team.
3. Each team has Frontend, Backend, and Database sections.
4. Each student belongs to one section within their team.
5. Admin and Project Manager can create projects.
6. Project Manager and Team Leader can create and assign tasks.
7. Each task is assigned to one student.
8. A student can work on only one project at a time.
9. A student can have multiple tasks within their project.
10. Students submit daily work updates.
11. Only one daily work update is allowed per student per task per day.
12. Daily work updates cannot be edited after submission.
13. Admin, Project Manager, and Team Leader can review and approve completed tasks.
14. Only Admin can view all students' daily progress.
15. Project Manager can view projects they manage and their progress.
16. Team Leader can view students in their own team across all sections.
17. Students can view only their own progress.
18. Students can upload project-related documents.

## Relevant database design details

- Target technology: **PostgreSQL**. ORM: **Prisma**.
- Confirmed requirements above translate into entity, relationship, uniqueness, and access-control constraints in Phase 2; see `database-docs/phase2/`.
- Access-control requirements (who can create/view/approve what) need to be reflected in role modeling and application-level checks; exact database enforcement mechanism is pending.

## Pending decisions

- [ ] Full functional and non-functional requirement list (see `functional_requirements.md`).
- [ ] Roles beyond Admin, Project Manager, Team Leader, and Student — pending confirmation.
- [ ] Whether access-control rules are enforced at the application layer, database layer, or both.
- [ ] Non-functional requirements (performance, auditing, backup, retention) — pending confirmation.
- [ ] Requirements for attendance, leave management, meetings, communication, and supporting modules — pending confirmation (not covered by confirmed rules).
