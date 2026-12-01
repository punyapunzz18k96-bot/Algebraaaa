# Phase 2 Business Rules → Constraint Mapping

> **Status:** Starter template. Mapping is **proposed, not approved**. No constraints are applied to any schema yet.

## Purpose

Map each confirmed business rule (`phase1/business_rules.md`, BR-01…BR-18) to its intended database/ORM constraint type so it can later be encoded in PostgreSQL and Prisma. Nothing is invented; enforcement layers are pending.

## Scope

- Confirmed rules only.
- Constraint types: NOT NULL, UNIQUE, PRIMARY KEY, FOREIGN KEY, CHECK, composite UNIQUE, immutability (application-level), access control (application-level).
- Final mechanism pending; exact columns pending.

## Relevant database design details

| Rule | Constraint type (intended) | Enforcement layer (pending) | Notes |
|------|----------------------------|------------------------------|-------|
| BR-01 individual login per student | UNIQUE on login identifier; NOT NULL | Database + application | Exact login column pending |
| BR-02 one team per student | FOREIGN KEY student→team; structural single reference; NOT NULL | Database | Cardinality pending |
| BR-03 team has Frontend/Backend/Database sections | Section model + at most one per (team, name); exactly three per team | Database + application | Mechanism pending |
| BR-04 one section per student in team | FOREIGN KEY student→section; section belongs to student's team | Database + application | Pending modeling |
| BR-05 projects created by Admin / Project Manager | Access control + creator reference | Application (+ DB record) | Pending |
| BR-06 tasks created/assigned by Project Manager / Team Leader | Access control | Application | Pending |
| BR-07 each task assigned to one student | FOREIGN KEY task→student; NOT NULL | Database | Pending |
| BR-08 one project per student at a time | CHECK / application rule | Application + pending DB approach | "At a time" semantics pending |
| BR-09 multiple tasks per student | No limit constraint | — | Pending modeling |
| BR-10 students submit daily work updates | NOT NULL references; submission timestamp | Database + application | Pending |
| BR-11 one daily update per student per task per day | composite UNIQUE (student, task, day) | Database | Exact day column pending |
| BR-12 daily updates cannot be edited after submission | Immutability | Application + pending DB trigger | Pending |
| BR-13 review/approve by Admin / Project Manager / Team Leader | Access control + approval state | Application + DB state | Pending |
| BR-14 only Admin sees all daily progress | Access control | Application | Pending |
| BR-15 Project Manager sees managed projects + progress | Access control scoped to managed projects | Application | Pending |
| BR-16 Team Leader sees own-team students across sections | Access control scoped to team | Application | Pending |
| BR-17 students see only own progress | Access control scoped to self | Application | Pending |
| BR-18 students can upload project-related documents | FOREIGN KEY document→student/project; storage model | Application + DB references | Pending |

## Pending decisions

- [ ] Finalize enforcement layer per rule.
- [ ] Finalize exact constraint columns and names.
- [ ] Confirm whether immutability of daily updates is enforced via database triggers/rules or application logic only.
- [ ] Confirm access-control enforcement in Prisma + backend vs. database-level policies (e.g., row-level security) — pending; nothing decided.
