# Phase 2 Entity Identification

> **Status:** Starter template. Entity list is **not finalized**; candidates below are pending confirmation. No ER diagram has been approved.

## Purpose

Identify the entities (tables) required for the Club Tracking System database, starting from confirmed project rules, and record which are confirmed vs. candidates vs. pending.

## Scope

- Entities relevant to the Club Tracking System database.
- Confirmed facts only; candidates are explicitly marked and require review.
- Final entity list depends on ERD review (`database-diagrams/complete-erd.md`).

## Relevant database design details

### Confirmed facts from project rules
- Students have individual login accounts.
- Students belong to exactly one team; teams have Frontend, Backend, Database sections; each student belongs to one section in their team.
- Projects exist; a student works on only one project at a time.
- Tasks exist; each task is assigned to one student; a student can have multiple tasks in their project.
- Daily work updates exist; one per student per task per day; immutable after submission.
- Task review/approval exists (Admin, Project Manager, Team Leader); approval data model pending.
- Project-related documents uploaded by students; document model pending.
- Roles: Admin, Project Manager, Team Leader, Student.

### Candidate entities (pending confirmation — not final)
| Candidate entity | Basis | Status |
|------------------|-------|--------|
| User / Student | Individual login accounts; students | Pending confirmation |
| Role | Admin / Project Manager / Team Leader / Student | Pending confirmation |
| Team | Students belong to one team | Pending confirmation |
| Section | Frontend / Backend / Database sections per team | Pending confirmation |
| Project | Projects created by Admin / Project Manager | Pending confirmation |
| Task | Tasks assigned to one student | Pending confirmation |
| DailyWorkUpdate / Submission | Daily work updates; one per student per task per day | Pending confirmation (naming + scope) |
| TaskReview / Approval | Review and approval of completed tasks | Pending confirmation |
| Document | Student-uploaded project-related documents | Pending confirmation |
| Attendance / Leave / Meeting / Communication / Supporting entities | Modules scaffolded but rules unconfirmed | Pending confirmation |

## Pending decisions

- [ ] Final entity list and naming conventions.
- [ ] Separate auth account entity vs. fields on Student/User.
- [ ] Whether Section is a fixed enum vs. a table.
- [ ] Distinction between progress and submissions modules.
- [ ] Entities for attendance, leave management, meetings, communication, supporting modules — pending confirmation.
