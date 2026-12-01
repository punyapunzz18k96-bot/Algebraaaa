# Indexing Strategy

> **Status:** Starter template. **No indexes have been created.** Strategy pending; nothing applied to any database.

## Purpose

Document the indexing strategy for PostgreSQL tables once the schema is approved. Confirmed rules imply certain lookup patterns, but no indexes are created in this phase.

## Scope

- Primary key / unique indexes (created automatically by PostgreSQL/Prisma for PK/UNIQUE — pending confirmation of exact schema).
- Additional secondary indexes for query patterns.
- No indexing SQL or Prisma `@@index` is added yet.

## Relevant database design details

### Confirmed uniqueness implying unique indexes (pending schema)
- Unique login identifier per student (column pending).
- Composite uniqueness (student, task, day) for daily work updates (column names pending).

### Likely secondary index candidates (pending — NOT created)
- Student → team / section references (membership lookups).
- Task → project; task → assigned student (task queries per student/project).
- DailyWorkUpdate → student / task / day (progress queries; access-control scoping).
- Project Manager → managed projects; Team Leader → team scoping.
- Document → student / project.

### Notes
- PostgreSQL automatically indexes PRIMARY KEY and UNIQUE columns; avoid redundant manual indexes.
- Prisma `@@index` mapping pending.
- No conclusions drawn without schema; no indexes are created in this task.

## Pending decisions

- [ ] Final index list after schema approval and query analysis.
- [ ] Confirm composite index column order.
- [ ] Confirm whether access-control queries require additional indexes.
- [ ] Confirm no manual index duplicates automatic PK/UNIQUE indexes.
