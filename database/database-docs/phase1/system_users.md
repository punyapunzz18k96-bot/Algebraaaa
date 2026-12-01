# Phase 1 System Users

> **Status:** Starter template. Only confirmed roles are listed; additional roles and permission details are pending confirmation.

## Purpose

Identify the system users and roles that must be represented in the database and reflected in access-control rules for the Club Tracking System.

## Scope

- Users/roles relevant to database access rules.
- Confirmed facts only; **no additional roles or permissions are invented**.

## Relevant database design details

### Confirmed system users

| Role | Confirmed facts from project rules |
|------|------------------------------------|
| **Admin** | Can create projects; can review and approve completed tasks; can view all students' daily progress. |
| **Project Manager** | Can create projects; can create and assign tasks; can review and approve completed tasks; can view projects they manage and their progress. |
| **Team Leader** | Can create and assign tasks; can review and approve completed tasks; can view students in their own team across all sections. |
| **Student** | Every student has an individual login account; belongs to only one team; belongs to one section within their team; can work on only one project at a time; can have multiple tasks within their project; submits daily work updates; can view only their own progress; can upload project-related documents. |

### Notes
- Students are individuals with individual login accounts (not shared accounts).
- Team Leader scope is limited to their own team across all three sections (Frontend, Backend, Database).
- Project Manager visibility is limited to projects they manage.
- Whether Admin/Project Manager/Team Leader are also students is **pending confirmation**.
- Exact role-name strings in the database are **pending confirmation**.

## Pending decisions

- [ ] Confirm whether any roles exist beyond Admin, Project Manager, Team Leader, Student.
- [ ] Confirm role naming conventions and storage (role table vs. enum).
- [ ] Confirm permission granularity and enforcement layer.
- [ ] Confirm user profile fields (name, email, etc.) — pending.
- [ ] Confirm Team Leader assignment model (team-level role vs. separate entity).
- [ ] Confirm Project Manager assignment model (per-project assignment entity).
