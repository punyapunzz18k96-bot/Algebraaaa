# Teams Module

> **Status:** Starter template. No schema defined; confirmed facts only.

## Purpose

Document the database design for teams and sections.

## Scope

- Team records; Frontend/Backend/Database sections; membership links.

## Relevant database design details

### Confirmed
- Each student belongs to only one team.
- Each team has Frontend, Backend, and Database sections.
- Each student belongs to one section within their team.
- Team Leader can view students in their own team across all sections.

### Pending
- Team fields, keys, naming; section storage model (fixed three per team vs. data); Team Leader assignment model; project ↔ team relationships — pending confirmation.
- See `database-diagrams/member-erd.md` (placeholder).

## Pending decisions

- [ ] Final team/section entities after ERD approval.
- [ ] Team Leader scope modeling.
