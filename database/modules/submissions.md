# Submissions Module

> **Status:** Starter template. No schema defined; confirmed facts only.

## Purpose

Document the database design for submissions — student-submitted daily work updates.

## Scope

- Submission records and their constraints.

## Relevant database design details

### Confirmed (daily work update rules)
- Students submit daily work updates.
- Only one daily work update is allowed per student per task per day.
- Daily work updates cannot be edited after submission.
- Review/approval of completed tasks is handled by Admin, Project Manager, Team Leader (see `tasks.md`); exact link between a submission and approval pending.

### Pending
- Submission fields; "day" column; uniqueness enforcement; immutability enforcement; distinction from `progress.md`; document submission vs. daily update submission — pending confirmation.

## Pending decisions

- [ ] Final submission entities after ERD approval.
- [ ] Clarify distinction between submissions and progress.
- [ ] Clarify whether student-uploaded documents (see `documents.md`) are separate from daily updates.
