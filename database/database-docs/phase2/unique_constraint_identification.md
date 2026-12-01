# Phase 2 Unique Constraint Identification

> **Status:** Starter template. Confirmed uniqueness requirements are listed; exact columns pending. No constraints are applied yet.

## Purpose

Identify uniqueness requirements that must be enforced (e.g., PostgreSQL `UNIQUE`, Prisma `@unique` / `@@unique`) in addition to primary keys. Nothing is invented.

## Scope

- Unique constraints on single or multiple columns.
- Confirmed uniqueness from project rules; pending details marked.

## Relevant database design details

### Confirmed uniqueness requirements
1. **Individual login account per student** → unique login identifier per user/student (exact column pending; e.g., unique login/email — not assumed).
2. **One daily work update per student per task per day** → composite uniqueness on (student, task, day) for daily work updates; exact day column name/type pending.
3. **One team per student** → enforced structurally by a single team reference; whether a separate membership table is used pending.
4. **One section per student** → single section reference; pending modeling.
5. **Each team has Frontend, Backend, Database sections** → at most one section per (team, section-name); pending modeling.

### Under consideration (pending — not decided)
- Unique team names; unique section names per team; unique project names; unique document names per project — **not confirmed**; pending.

## Pending decisions

- [ ] Exact unique column lists.
- [ ] Composite unique key naming.
- [ ] Null handling in unique constraints (PostgreSQL NULL semantics).
- [ ] Confirm any additional uniqueness not implied by confirmed rules — **do not add without confirmation**.
