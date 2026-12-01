# Phase 1 Summary

> **Status:** Starter template. Phase 1 is **not complete**; summary reflects current confirmed inputs only.

## Purpose

Summarize Phase 1 outputs (requirements, business rules, functional requirements, system users, scope) and hand off to Phase 2 entity/relationship design.

## Scope

- Summary of Phase 1 documentation in `database-docs/phase1/`.
- Lists confirmed items, open questions, and handoff notes.

## Relevant database design details

### Current status
- Phase 1 documents created as starter templates; only project-confirmed rules are recorded.
- No schema, ERD, or migrations created yet.

### Confirmed inputs (summary)
- **Technology:** PostgreSQL + Prisma ORM.
- **Users/roles:** Admin, Project Manager, Team Leader, Student; every student has an individual login account.
- **Teams:** one team per student; each team has Frontend, Backend, Database sections; one section per student.
- **Projects:** created by Admin and Project Manager; a student works on only one project at a time.
- **Tasks:** created and assigned by Project Manager and Team Leader; one student per task; multiple tasks per student; review/approval by Admin, Project Manager, Team Leader.
- **Daily work updates:** submitted by students; one per student per task per day; cannot be edited after submission.
- **Progress visibility:** Admin sees all; Project Manager sees managed projects + progress; Team Leader sees own-team students across sections; Student sees own progress only.
- **Documents:** students can upload project-related documents.

### Open questions carried to Phase 2
- Entity list, attributes, keys, relationships, cardinality, uniqueness — to be identified in Phase 2.
- Constraint mapping from confirmed rules — to be produced in `phase2/business_rules_constraint_mapping.md`.
- Anything not explicitly confirmed is **pending confirmation**.

## Pending decisions

- [ ] Formal approval of Phase 1 documents.
- [ ] Completion of Phase 2 outputs.
- [ ] Resolution of open questions listed in each Phase 1 document.
- [ ] Confirmation of scope for attendance, leave management, meetings, communication, and supporting modules.
