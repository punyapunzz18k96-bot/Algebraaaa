# Table Documentation

> **Status:** Starter template. **No tables have been defined yet.** Table docs will be added after ERD approval and schema integration.

## Purpose

Document each database table: name, purpose, columns, primary key, foreign keys, constraints, and notes. Filled in once the Prisma schema is approved.

## Scope

- Per-table reference documentation for PostgreSQL tables created via Prisma migrations (not yet created).
- Confirmed facts inform future entries; no tables are invented.

## Relevant database design details

### Planned template (per table)
- **Table name** (naming convention pending).
- **Purpose.**
- **Module** (see `modules/`).
- **Columns:** name, type (PostgreSQL/Prisma), nullable, default.
- **Primary key** (see `phase2/primary_key_identification.md`).
- **Foreign keys** (see `phase2/foreign_key_identification.md`).
- **Unique constraints** (see `phase2/unique_constraint_identification.md`).
- **Check constraints.**
- **Indexes** (see `indexing-strategy.md`).
- **Related tables.**
- **Notes / pending decisions.**

### Candidate tables (pending confirmation — not created)
See `phase2/entity_identification.md`. No table exists in any schema yet.

## Pending decisions

- [ ] Final table list and names.
- [ ] Naming conventions (singular vs. plural, snake_case).
- [ ] Completion of per-table docs after approved schema + migrations (none generated yet).
