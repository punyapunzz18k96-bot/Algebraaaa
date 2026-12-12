# Document Management Module

**Member 4 - Attendance Management and Club Activities**
**Technology:** PostgreSQL + Prisma ORM (Node.js + TypeScript)
**Status:** Proposed Member-4 design, **pending team confirmation and Member 1 integration review**. No confirmed business rules beyond noted; **nothing is invented**; nothing applied to `schema.prisma`; no migrations; SQL not executed.

## 1. Module overview

Document Management stores metadata for uploaded files (not the binary blobs by default). Core table `documents`. DDL in `database/database-scripts/member4-tables.sql`; ERD in `database/database-diagrams/activities-erd.md`. This module covers **general club documents and project-related documents**; it is **not** task-submission evidence.

## 2. Purpose

Record document id, title, description, file name, file URL/storage reference, file type, uploader, related project (where applicable), related member (where applicable), document status (if required), upload timestamp. Identify owner/uploader; support **project-related document uploads**; define project/member association; identify access permissions; avoid unnecessary duplicate records. **Not assume every document links to both project and member.**

## Member 3 check (submission design) — performed

Inspected **Member 3 `database/modules/submissions.md`** + `progress.md` + `tasks.md` + `projects.md` (read-only). Findings:
- Member 3 **submissions** = **student-submitted daily work updates**; confirmed BR-10..12; **one daily update per student per task per day; cannot be edited after submission**; review/approval by Admin/Project Manager/Team Leader. **Not a file store.**
- **No `submission_files` table exists** in Member 3's current docs; exact submission-file model is **pending**; Member 3 itself flags *"clarify whether student-uploaded documents are separate from daily updates"* and `submissions` vs `progress` naming.
- Therefore I **do not duplicate submission files or task attachments**; I do **not** create or assume `submission_files`; my `documents` does not recreate Member-3 tables. (No claim `submission_files` exists.)

### Distinction: general project documents vs. task submission files
- **This module `documents`:** general club documents + **project-related documents** uploaded by students (**confirmed BR-18**); optional `project_id` (Member 3); optional `member_id`; storage metadata; **not required** to be tied to a task; **not** a daily-work-update record.
- **Task submission evidence / daily work updates (Member 3):** `submissions` (daily updates) + any task submission-file storage **owned by Member 3** (pending; **not created here**); **separate** from `documents`. Whether a student document may also serve as submission evidence, or shared references are allowed, is a **pending** Member-1/Member-3 integration decision; I do not merge schemas.
- **Confirmed globals remain:** BR-10..12 (daily updates immutable) + BR-18 (students upload project-related documents). No new rule invented.

## 3. Functional requirements

- `documents`: id, title, description, file name, file URL or storage reference, file type, uploaded by, related project (nullable), related member (nullable), upload date, status (if required).
- **Confirmed BR-18:** **Students can upload project-related documents.** **[student-uploader model pending; `uploaded_by`→users/members pending]**
- project linkage `project_id→projects` (Member 3; nullable); member linkage `member_id→members` (nullable); **not both required**.
- Access permissions **pending** (app-level + Member 1); **not invented**.
- No duplicate rule invented; PK prevents duplicates; storage backend pending; no binary blob column by default; **no duplication of Member-3 submission files/task attachments**.
- No unsupported fields.

## 4. Actors and permissions
- **uploaded_by→users**: owner/uploader. Confirmed students can upload project-related documents; exact uploader reference + permissions **pending**. **No invented access model.** `document_status` optional pending. Access to submission evidence is **Member 3**, not here.

## 5. Entity descriptions
- **`documents`** (PK `document_id`; nullable `project_id→projects`, `member_id→members`, `document_status`; `uploaded_by→users` NOT NULL). *(Parents pending; not created.)*

## 6. Complete table definitions

### `documents`
| Column | Type | Null | Default |
|---|---|---|---|
| `document_id` INTEGER identity | PK (proposal) | NOT NULL | identity |
| `title` VARCHAR(255) | NOT NULL | - |
| `description` TEXT | NULL | - |
| `file_name` VARCHAR(255) | NOT NULL | - |
| `file_url` VARCHAR(2048) | NOT NULL (URL or storage ref; storage pending) | - |
| `file_type` VARCHAR(100) | NULL | - |
| `uploaded_by` INTEGER -> `users.user_id` (pending) | NOT NULL | - |
| `project_id` INTEGER -> `projects.project_id` (Member 3; pending) | NULL | - |
| `member_id` INTEGER -> `members.member_id` (pending) | NULL | - |
| `document_status` VARCHAR(50) | NULL (if required; enum pending) | - |
| `upload_date` TIMESTAMPTZ | NOT NULL | `now()` |

## 7. Column descriptions and data types
PostgreSQL-compatible. `file_url` holds URL/storage reference, **not** blob. No invented enums. Prisma-compatible conceptually; `schema.prisma` not modified. See `member4-tables.sql`.

## 8. PK and FK details
- PK `document_id` INTEGER identity (proposal, pending).
- FKs INTEGER-compatible: `uploaded_by→users` `ON DELETE RESTRICT ON UPDATE CASCADE`; `project_id→projects` `ON DELETE SET NULL ON UPDATE CASCADE`; `member_id→members` `ON DELETE SET NULL ON UPDATE CASCADE`. Parents `users`(M2),`members`(M2),`projects`(M3) **pending**; **not created**; nothing invented.

## 9. Relationships and cardinalities
- `users` **1:N** `documents.uploaded_by`; `projects` **1:N** `documents.project_id` (nullable; Member 3); `members` **1:N** `documents.member_id` (nullable). Project-member linkage **not** assumed. **Separate** from Member-3 `submissions` + any task submission-file table; not duplicated.

## 10. Constraints
- PK/FK; **NOT NULL:** `title`,`file_name`,`file_url`,`uploaded_by`,`upload_date`; **DEFAULT** `upload_date=now()`; **UNIQUE:** none invented; **CHECK:** none invented (status enum pending). FK `ON DELETE SET NULL` optional links; `RESTRICT` uploader.

## 11. Indexing recommendations
`idx_documents_uploaded_by`,`idx_documents_project_id`,`idx_documents_member_id`,`idx_documents_upload_date`,`idx_documents_file_type`. FK indexes. Search on title pending. No duplicate uniqueness invented.

## 12. Business rules
**Only confirmed BR-18** (students can upload project-related documents) + confirmed globals; **BR-10..12 daily updates (Member 3) not merged.** **Not invented:** file-type/size limits, storage backend, access permissions, `document_status` set, `documents` vs task submission-file exactness. Pending. General club docs separate from task submission evidence.

## 13. Example use cases
Student uploads project document with `project_id`; upload member-related doc with `member_id` only; upload general club doc with neither; list by uploader/project; pending status. Concrete strings pending. (Daily-update submission evidence → Member 3.)

## 14. Validation requirements
valid `uploaded_by`/`project_id`/`member_id`; required NOT NULL; FK compatibility; no invented uniqueness; SQL valid; order respects dependency; ERD matches SQL; **separate from Member-3 submissions + task submission files; no duplication.**

## 15. Dependencies on other modules
**Member 1:** PK; naming; integration; schema; migrations; access-control decision. **Member 2:** `users`,`members`. **Member 3:** `projects`; **`submissions.md` checked**; clarify `documents` vs task submission files + `submission_files` (not created); `submissions` vs `progress`. **Member 4:** `meetings` refs; `activities` refs.

## 16. Pending decisions
- [ ] `document_status` set; `documents` naming; `file_url` vs `storage_reference`; storage backend; file-type/size rules; access permissions; `uploaded_by`→users vs members; `project_id`/`member_id` requirement; `documents` vs task submission files separation; shared references; `title` naming; PK approval. (Member 3 submission design checked; `submission_files` pending + not created.)
