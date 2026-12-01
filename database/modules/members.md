# Members Module

> **Status:** Starter template. No schema defined; confirmed facts only.

## Purpose

Document the database design for members (students) and their membership in teams and sections.

## Scope

- Member/student records, team membership, section membership.

## Relevant database design details

### Confirmed
- Every student has an individual login account.
- Each student belongs to only one team.
- Each team has Frontend, Backend, and Database sections.
- Each student belongs to one section within their team.
- Team Leader can view students in their own team across all sections.
- Students can view only their own progress (see `progress.md`).

### Pending
- Member/student field list, keys, naming; relationship modeling; member types beyond student — pending confirmation.
- See `database-diagrams/member-erd.md` (placeholder).

## Pending decisions

- [ ] Final member entities/attributes after ERD approval.
- [ ] Whether Admin/Project Manager/Team Leader are also members/students.
