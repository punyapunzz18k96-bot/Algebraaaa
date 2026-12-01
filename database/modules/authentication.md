# Authentication Module

> **Status:** Starter template. No schema defined; confirmed facts only.

## Purpose

Document the database design for authentication: individual login accounts, roles, and access control support.

## Scope

- Login accounts and roles storage.
- Confirmed role names; exact auth mechanics pending.

## Relevant database design details

### Confirmed
- Every student has an individual login account.
- Roles confirmed: **Admin**, **Project Manager**, **Team Leader**, **Student**.
- Permission facts from confirmed rules (see `database-docs/phase1/system_users.md`):
  - Project creation: Admin, Project Manager.
  - Task creation/assignment: Project Manager, Team Leader.
  - Review/approve completed tasks: Admin, Project Manager, Team Leader.
  - View all students' daily progress: Admin only.
  - View managed projects + progress: Project Manager.
  - View own-team students across sections: Team Leader.
  - View own progress only: Student.
  - Upload project-related documents: Student.

### Pending
- Password storage details (hashing algorithm choice, never plaintext), session/token model, account fields, credential reset, MFA — pending confirmation; nothing invented.
- Whether access-control is enforced in application layer, database layer (e.g., row-level security), or both — pending.

## Pending decisions

- [ ] Final authentication schema after ERD approval.
- [ ] Role storage model (role table vs. enum) and exact role strings.
- [ ] Auth mechanism details.
