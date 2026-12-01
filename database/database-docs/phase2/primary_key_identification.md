# Phase 2 Primary Key Identification

> **Status:** Starter template. **Primary key strategy is not yet decided.** Nothing here is approved.

## Purpose

Identify the primary key for each entity once entities are finalized. Confirmed facts that constrain keys are recorded; key strategy remains open.

## Scope

- Primary key selection per entity.
- Confirmed uniqueness facts that interact with keys.
- No keys are invented; strategy is pending approval.

## Relevant database design details

### Confirmed constraints relevant to keys
- Individual login account per student implies a unique per-student identity (exact key/login column pending).
- One daily work update per student per task per day implies a composite uniqueness on (student, task, day) — but this is a **unique constraint**, not necessarily the primary key (see `unique_constraint_identification.md`).
- One team per student and one section per student constrain relationships, not necessarily key choice.

### Options under consideration (pending — not decided)
- **Surrogate keys:** auto-increment integer vs. UUID (Prisma `@default(autoincrement())` / `@default(uuid())` vs. `cuid`/`nanoid`) — pending.
- **Natural keys:** e.g., login identifier as key for students — pending.
- **Composite keys:** e.g., daily work update keyed by (student, task, day) — pending.

## Pending decisions

- [ ] Choose global primary key strategy.
- [ ] Per-entity key choice after entity finalization.
- [ ] Prisma `@id` mapping details.
- [ ] Whether composite unique constraints remain separate from `@id`.
