# Phase 1 Business Rules

> **Status:** Starter template. Only the rules listed as **Confirmed** are established; nothing else has been added. Phase 1 output not yet formally approved.

## Purpose

Record the business rules that constrain the Club Tracking System database design. These rules feed Phase 2 constraint identification (see `database-docs/phase2/business_rules_constraint_mapping.md`).

## Scope

- Only rules confirmed for this project are listed.
- **No additional business rules are invented.** Undecided items are marked **Pending confirmation**.
- Rule-to-constraint mapping is produced in Phase 2.

## Relevant database design details

### Confirmed business rules

1. **BR-01** Every student has an individual login account.
2. **BR-02** Each student belongs to only one team.
3. **BR-03** Each team has Frontend, Backend, and Database sections.
4. **BR-04** Each student belongs to one section within their team.
5. **BR-05** Admin and Project Manager can create projects.
6. **BR-06** Project Manager and Team Leader can create and assign tasks.
7. **BR-07** Each task is assigned to one student.
8. **BR-08** A student can work on only one project at a time.
9. **BR-09** A student can have multiple tasks within their project.
10. **BR-10** Students submit daily work updates.
11. **BR-11** Only one daily work update is allowed per student per task per day.
12. **BR-12** Daily work updates cannot be edited after submission.
13. **BR-13** Admin, Project Manager, and Team Leader can review and approve completed tasks.
14. **BR-14** Only Admin can view all students' daily progress.
15. **BR-15** Project Manager can view projects they manage and their progress.
16. **BR-16** Team Leader can view students in their own team across all sections.
17. **BR-17** Students can view only their own progress.
18. **BR-18** Students can upload project-related documents.

### Constraint translation notes (pending validation in Phase 2)

- BR-01 → individual login per student; unique login identifier (exact column pending).
- BR-02 → at most one team per student (foreign key to team; cardinality pending confirmation).
- BR-03 → each team has exactly three sections named Frontend, Backend, Database (enforcement mechanism pending).
- BR-04 → exactly one section per student within their team (pending confirmation of reference model).
- BR-05 / BR-06 → role-based creation permissions (application-level checks pending).
- BR-07 → each task references exactly one assigned student.
- BR-08 → a student is on at most one active project at a time ("at a time" semantics pending confirmation).
- BR-09 → no limit on number of tasks per student within a project.
- BR-10 / BR-11 / BR-12 → daily work update rules; unique constraint per student + task + day (exact day column pending); immutability after submission (enforcement pending).
- BR-13 → role-based review/approval permissions; approval state model pending confirmation.
- BR-14 – BR-17 → progress visibility rules; enforcement pending.
- BR-18 → students can upload project-related documents; storage model pending confirmation.

## Pending decisions

- [ ] Confirm whether rule numbering/prefixes (BR-xx) are adopted project-wide.
- [ ] Confirm enforcement layer for each rule (database constraint vs. application logic).
- [ ] Confirm any additional business rules in later review — **do not add rules here without confirmation**.
- [ ] Business rules for attendance, leave management, meetings, communication, and supporting modules — pending confirmation.
