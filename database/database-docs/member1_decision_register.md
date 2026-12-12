# Member 1 Decision Register

**Project:** Club Tracking System
**Team:** Team Algebra
**Owner / role:** Member 1 – Database Team Leader
**Technology:** PostgreSQL + Prisma ORM (Node.js + TypeScript)
**Purpose:** Record Member 1 design decisions and their approval status. Entries are **proposals** until the team approves them. No confirmed business rule is created or changed here; no schema/migration is applied.

---

## Primary Key Strategy

- **Status:** Proposed – Awaiting Team Approval
- **Decision owner:** Member 1 – Database Team Leader
- **Approval date:** Pending / not approved (no date yet)

### Explanation of the proposed strategy

Every database entity/table gets its **own surrogate primary key**. The key type is **INTEGER** (a 4-byte signed integer), generated automatically by **PostgreSQL** using **IDENTITY** (SQL-standard auto-increment; `GENERATED ... AS IDENTITY`). On insert, PostgreSQL assigns the next value; applications do not supply the PK. Actual stored values are real integers: `1`, `2`, `3`, `4`, `5`, … Each PK value is **unique within its table** and identifies exactly one record. **Foreign keys referencing these PKs must use a compatible integer type** (same `INTEGER`, nullable only where the relationship itself is optional).

Concrete per-entity naming pattern `<entity>_id` (naming still pending team confirmation):

- **Students:** `student_id = 1`, `student_id = 2`, `student_id = 3`
- **Teams:** `team_id = 1`, `team_id = 2`
- **Projects:** `project_id = 1`, `project_id = 2`

**Important clarification (confirmed for this proposal):**
- Store **actual integer values** such as `1`, `2`, `3`.
- **Do not store IDs as strings** such as `"001"`, `"002"`, `"003"`.
- **Leading-zero display formatting**, if ever needed, belongs to the **application layer** (frontend/Node.js/TypeScript) and is **not** part of the primary key.

**Prisma mapping note (documentation only; `schema.prisma` not modified):** in Prisma this corresponds conceptually to `@id @default(autoincrement())` on an `Int`. The exact attribute name and model are **pending** and will be set by Member 1 only after ERD approval.

### Advantages

- **Simplicity:** small 4-byte integers; trivial to compare, sort, and debug.
- **Compact storage & faster indexes/joins:** integer PKs and integer FKs are space-efficient; B-tree indexes stay tight.
- **Ordered inserts:** monotonic keys append at the end of the index, reducing page splits versus random keys.
- **Readable references:** easy to correlate across tables and logs during development.
- **Compatible FKs:** PK and referencing FK share the same integer type; no type-mismatch risk.
- **Widely supported:** first-class in PostgreSQL IDENTITY and Prisma `autoincrement()`.
- **Separation of concerns:** a surrogate key is independent of business data; natural values can change without touching keys.
- **Display independence:** leading zeros / formatting handled in the app, not stored in the key.

### Disadvantages

- **Sequential values are visible:** `1,2,3,...` can reveal approximate record counts or insertion order; gaps appear after rollbacks/deletes (not a correctness issue). Mitigation: never expose PKs publicly if sensitive.
- **Central sequence dependence:** generation relies on a single database sequence per table; highly concurrent inserts contend on it; IDs are not known before commit.
- **Not globally unique:** uniqueness is per table only; merging data from multiple databases/shards can collide; not suitable for offline/client-generated IDs.
- **32-bit limit:** `INTEGER` caps at ~2.1 billion rows per table; `BIGINT` would be needed beyond that (this proposal specifies `INTEGER`).
- **No business meaning:** still need separate `UNIQUE` constraints for real-world uniqueness (e.g., unique login/email; one daily update per student + task + day); a PK does not replace confirmed business rules.
- **Migration cost later:** switching key type/strategy after data exists is a real migration; hence approval before schema work.

### Alternative considered: UUID

A **UUID** (128-bit, e.g., PostgreSQL `uuid`, Prisma `@default(uuid())` / `cuid`) would key each record with a globally unique value generated in app or DB; **no central sequence**, safe for offline/multi-source generation and sharding, **opaque** (no count/order leakage).

Why it was **not** preferred here (this proposal only; final choice pending team approval):
- **Larger keys** (16 bytes vs. 4) inflate PK + every FK + indexes.
- **Random versions (e.g., v4) fragment index inserts** (more page splits); ordered variants add complexity.
- **Less readable** for debugging/support; harder to reference in tests/logs.
- **Integer auto-increment in PostgreSQL + Prisma is simpler** for a single-database, server-side Prisma application, which is the confirmed stack.

UUID is documented as a **valid alternative**, not rejected permanently; team may reverse.

### Reason for preferring auto-increment integers

Given **PostgreSQL + Prisma ORM (Node.js/TypeScript)**, a single authoritative database, and server-side inserts, **INTEGER + PostgreSQL IDENTITY auto-increment** is the simplest, most compact, and best-performing default: native support, smallest keys, integer-compatible FKs, ordered inserts, readable IDs, and no application-side ID generation. Confirmed rules do not require globally unique keys or client-generated IDs; real-world uniqueness is enforced with **separate `UNIQUE` constraints**, not the PK. (Not a security argument; sequential IDs are a known minor disclosure trade-off listed above.)

### Team approval status

- **Proposed – Awaiting Team Approval.** **Not approved.**
- No confirmed business rule is created, changed, or implied by this proposal.
- This is documentation only; **no PostgreSQL tables, SQL scripts, Prisma schema changes, or migrations** are created.

### Decision owner

**Member 1 – Database Team Leader.** Responsible for finalizing the PK strategy, obtaining team approval, and (separately, after ERD approval) applying it in central `schema.prisma`. Members 2–4 may contribute per-module inputs but do not independently replace central schema. *(Recorded; `schema.prisma` not modified.)*

### Approval date

**Pending / not approved** — to be filled in when the team approves. *(No date recorded; not marked approved.)*

### Pending decisions (not decided here)

- Exact per-entity PK column names (`student_id`, etc.); singular/plural + naming conventions.
- Final team decision: **INTEGER IDENTITY (this proposal) vs. UUID** vs. other; `BIGINT` if scale demands.
- Whether any separate natural-key `UNIQUE` constraints are added; exact composite-uniqueness columns (e.g., student + task + day).
- Formal recording of approval + approval date. 
