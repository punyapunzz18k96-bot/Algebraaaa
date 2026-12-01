# Progress Module

> **Status:** Starter template. No schema defined; confirmed facts only.

## Purpose

Document the database design for progress tracking and daily work updates, including visibility rules.

## Scope

- Daily work update records; progress queries/visibility.

## Relevant database design details

### Confirmed
- Students submit daily work updates.
- Only one daily work update is allowed per student per task per day.
- Daily work updates cannot be edited after submission.
- Visibility: **Only Admin can view all students' daily progress**; Project Manager can view projects they manage and their progress; Team Leader can view students in their own team across all sections; Students can view only their own progress.
- Admin, Project Manager, Team Leader can review and approve completed tasks (see `tasks.md`).

### Pending
- Daily update fields; "day" column; uniqueness enforcement; immutability enforcement; submission vs. progress naming (see `submissions.md`); relationship to task review — pending confirmation.
- See `database-diagrams/progress-erd.md` (placeholder).

## Pending decisions

- [ ] Final progress/daily-update entities after ERD approval.
- [ ] Distinction between `progress` and `submissions` modules.
