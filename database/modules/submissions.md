# Work Submissions Module

**Member 3 – Project, Team, Task and Progress Management**
**Technology:** PostgreSQL + Prisma ORM (Node.js + TypeScript)
**Status:** **PROPOSED** pending Member1 + team. Existing document rewritten as Member-3 full proposal; confirmed rules preserved; nothing invented; nothing executed. 

## Finding legend
CONFIRMED · PROPOSED · PENDING CONFIRMATION · ISSUE FOUND

## 1. Module overview
Completed-work submissions + evidence + review. `submissions`,`submission_files`,`submission_reviews`, `ai_reviews` [only if approved]. Confirmed **daily work updates** reconciliation in `progress.md`. **Documents (`documents`, Member4) separation.** ERD `database-diagrams/task-erd` + `progress-erd`. 

## 2. Purpose
Members submit completed work; upload supporting evidence; Team Leaders review; approval/rejection recorded; AI separate; file metadata + storage refs in PostgreSQL not blobs; reconcile with confirmed daily-update + BR-18 + Member4 `documents`. 

## 3. Functional requirements

### Confirmed
- **Students submit daily work updates** + one/day + immutable + visibility + review/approval + `documents` upload. 
- Task-stated [not necessarily project-confirmed]: members submit completed work + evidence; **Team Leaders review submissions**; approval + rejection; separate AI vs human; file metadata + refs. 

### Conflict reconciliation [PROPOSED; PENDING]
- Repo `submissions.md` originally says submissions = daily updates; now I keep `submissions` + `progress_updates` separation conditional. 
- **Confirmed `daily work update` vs `submissions`.** 
- Confirmed BR-11/12 can't double-apply to `progress_updates` + `submissions`; choose canonical. 
- Member4 `documents` vs `submission_files` separation; confirmed BR-18 project docs separate. 
- Review/approve **completed tasks** confirmed; **review submissions approval/rejection** task-stated; reconcile `submission_reviews` vs `tasks.task_status` + `reviewed_*`. 

## 4. Actors + permissions
Student/member submits; uploads evidence; **Team Leader reviews**; confirmed Admin + PM + TL can review/approve completed tasks; exactly who can review `submissions` + rejection + AI + view pending. Confirmed progress visibility separate. 

## 5. Entity descriptions
`submissions`,`submission_files`,`submission_reviews`,`ai_reviews`,`submission_history`. 

## 6. Complete table definitions

### `submissions`
| Column | Type | Null | Notes |
|---|---|---|---|
| `submission_id` | `INTEGER` identity | NOT NULL PK | name `id`,`progress_id`,`daily_update_id` pending. 
| `task_id` | `INTEGER` FK→`tasks.task_id` | NOT NULL | **confirmed**; assigned student from task vs `member_id`. `UNIQUE(task_id,member_id,work_date)` etc. 
| `member_id`,`student_id` | `INTEGER` FK→`members.member_id` | pending | **submitter**; confirmed task→one student; if omitted, join `tasks`. `member_id` vs `student_id`. 
| `submission_date`,`work_date` | `DATE` | pending | for daily update reconciliation; `submitted_at` separate. 
| `submission_content`,`work_description`,`summary`,`notes` | `TEXT` | pending | content; confirmed `work_description` task-suggested in progress. 
| `completion_percentage` | `INTEGER`/`NUMERIC` | pending | from progress_updates; `CHECK 0..100`. 
| `submission_status`,`status` | `VARCHAR(50)` | pending | `approval_status`; review value pending; `submitted`,`approved`,`rejected`,`pending_review` proposed not asserted. 
| `submitted_at`,`created_at`,`updated_at`,`submitted_on` | `TIMESTAMPTZ` | pending | `submitted_at`,`created_at`; `updated_at` but confirmed no editing daily updates! proposal says no update if confirmed `submissions`. 
- If `submissions` is confirmed canonical daily-update: apply `UNIQUE(member_id,task_id,work_date)` + insert-only + `check`. If separate completed-work submissions: keep BR-11/12 on `progress_updates` or `submissions`, not both. 

### `submission_files`
| Column | Type | Null | Notes |
|---|---|---|---|
| `submission_file_id` | `INTEGER` identity | NOT NULL PK | `submission_files`. 
| `submission_id` | `INTEGER` FK→`submissions.submission_id` | NOT NULL | submission→files 1:N. 
| `file_name` | `VARCHAR(255)` | NOT NULL | **file metadata**. 
| `file_url`,`storage_reference`,`file_path`,`storage_key` | `VARCHAR(2048)`/`TEXT` | NOT NULL | **URL or storage reference;** which pending; no real secrets; no blobs. 
| `file_type`,`mime_type`,`extension` | `VARCHAR(100)` | NULL | type; `mime_type`. 
| `file_size_bytes` | `BIGINT` | NULL | file size in bytes; `CHECK(file_size_bytes >= 0)`; **BIGINT not INTEGER** (PostgreSQL `INTEGER` ~2GB limit). 

**File size type note:** byte counts need a 64-bit type; PostgreSQL `INTEGER` max ~2GB; use **`BIGINT`** for `file_size_bytes`. **Member-1 PK convention INTEGER does not force INTEGER here.** `CHECK(file_size_bytes >= 0)`. 

`uploaded_by` INTEGER FK→users/members; `uploaded_at`/`created_at`. 

### `submission_reviews`
`submission_review_id` PK + `submission_id` FK + `reviewer_user_id`,`reviewed_by_user_id` FK→users + `review_status`,`approval_status`,`decision` + `reviewed_at`,`review_date`,`created_at` + `review_remarks`,`reviewer_comments`,`rejection_reason`. 
- `review_status` proposed `{pending_review,approved,rejected}` + `{approved,rejected}`; **not asserted**; `review_status` value set + DEFAULT pending. 
- **Approval + rejection recorded.** `approved_at`,`rejected_at`,`approved_by` [or `reviewed_by`]. 
- Confirmed reviewer roles Admin/PM/TL; exactly task says Team Leader; reconcile. 

### `ai_reviews` [PROPOSED; include ONLY if AI evidence assessment approved]
`ai_review_id` PK + `submission_id` FK + `ai_model_name`,`ai_result`,`ai_score`,`ai_feedback`,`created_at`,`ai_generated_at`. 
- **Keep AI assessment separate from human review decisions.** Never overwrite `submission_reviews`; no `ai_reviews` if unapproved. No invented AI rules. 

## 7. Documents separation
- `documents` (Member4) **general club + project-related docs**. 
- `submission_files` **task submission evidence**. 
- Confirmed BR-18 + task-stated `documents` vs submission + Member4 `documents.md`. 
- Avoid duplicate unless shared `file_storage` metadata ref. **General project documents don't automatically require submission_files.** 

## 8. PK + FK
`submissions`,`submission_files`,`submission_reviews`,`ai_reviews`. `submission_files.submission_id→submissions`; `submission_reviews.submission_id→submissions`; `reviewer→users`. `submission_files.uploaded_by→users`; `submissions.member_id→members`; `submissions.task_id→tasks`. 

## 9. Relationships + cardinality
`tasks` **1:N** `submissions`. `members` **1:N** `submissions`. `submissions` **1:N** `submission_files`. `submissions` **1:N** `submission_reviews`. `users` **1:N** `submission_reviews`. `submissions` **1:1 or 1:N** `ai_reviews`. `submissions` vs `progress_updates`. 

## 10. Unique + check
PKs; no duplicate file refs [if approved]; no duplicate `UNIQUE(task_id,member_id,work_date)` if canonical daily update; `submission_files.file_size_bytes CHECK >=0`; file type; `review_status`,`approval_status`,`decision`,`reviewed_at`. **No invented business uniqueness.** 

## 11. Indexes
`submissions.task_id`,`member_id`,`work_date`,`submitted_at`,`status`; `submission_files.submission_id`,`file_type`,`uploaded_by`; `submission_reviews.submission_id`,`reviewer`,`reviewed_at`,`review_status`. `ai_reviews.submission_id`. 

## 12. Business rules
Confirmed + task-stated; no invented. **No editing confirmed daily updates after submission**; not necessarily no editing separate completed-work submissions; clarify. **AI separate**; **Team Leader review**; **approval + rejection**. 

## 13. Example use cases
Member completes task + submits; uploads evidence; TL/Admin/PM reviews; approve; reject + reason; optional AI assessment shown separately; human can override? [pending]; file metadata + URL. 

## 14. Validation
valid FKs; required content; file metadata; `file_size_bytes>=0`; `completion_percentage` range; no duplicates; no real blob; `review_status`; authorized reviewer; appropriate type match. 

## 15. Dependencies
**Member1** `progress`/`submissions`/`submission_files` reconciliation; `documents`; `audit_logs`. **Member2** `members`,`users`. **Member3** `tasks`. **Member4** `documents`. 

## 16. Pending
`submissions` canonical name + fields; `progress_updates` separation; `submission_files` + `documents` separation; shared `file_storage`; `file_url` vs `storage_reference`; `file_size_bytes` (BIGINT); `file_type`; `work_date`; `uniqueness`; `submission_status`; `submission_reviews` `reviewed_by` + `review_status` + `reviewed_at` + `review_remarks` + approval/rejection + `submission_reviews` vs `tasks` review; `ai_reviews`. 

### Sample
```text
submissions:(1,task_id=1,member_id=1,work_description='test',submitted_at=...,work_date='2026-12-04')
submission_files:(1,submission_id=1,file_name='evidence.txt',file_url='https://example.invalid/evidence.txt',file_type='text',file_size_bytes=123)
submission_reviews:(1,submission_id=1,reviewed_by=userId,review_status='approved',reviewed_at=...,review_remarks='test')   [names pending]
```
No real PII/files. 
### Tests
submit + evidence + review approve/reject + reject duplicate + invalid + separate AI + no submission_files duplication + documents separation + confirmed rules. not executed. 
