# Member 4 – Phase 6 SQLTools Execution Guide (Tasks 6.10 & 6.11)

**Project:** Team Algebra – Club Tracking System  
**Path:** `C:\Algebra\Algebraaaa`  
**Target Database:** `club_tracking_member4_test` (PostgreSQL 18.7)  
**Scope:** Manual execution instructions for VS Code SQLTools. **No credentials included.**

> **CRITICAL STOP WARNING — DO NOT EXECUTE `member4-test-setup.sql` YET**
>
> Static inspection of the current on-disk [member4-test-setup.sql](file:///c:/Algebra/Algebraaaa/database/database-scripts/member4-test-setup.sql) found **blocking syntax and schema-mismatch defects** (from an incomplete Git merge containing `6cc5ac5 (Update frontend and database scripts)` lines). It **will fail** if executed as-is:
>
> 1. **11 stray non-SQL text lines:** `6cc5ac5 (Update frontend and database scripts)` at lines **2, 19, 137, 158, 213, 256, 288, 298, 315, 433, 573** → immediate syntax error.
> 2. **Stale table names in Step 3 `to_regclass(...)` guard:** checks `meeting_attendees` (line 56), `meeting_action_items` (line 58), and `messages` (line 61) instead of `meeting_attendance`, `action_items`, and `communication`; omits 6 tables (`attendance_sessions`, `announcements`, `feedback`, `achievements`, `audit_logs`, `analytics_records`) → guaranteed `TEST STOPPED` exception.
> 3. **Truncated `INSERT INTO documents` (lines 247–258):** column list stops at `meeting_id,` followed by the stray commit line and `'active' FROM m4_test_context;` (missing `member_id`, `document_status`, `SELECT`, and 8 value expressions) → syntax error.
> 4. **Column/value count mismatch in `INSERT INTO communication` (lines 301–317):** 6 columns (`sender_id, receiver_id, subject, content, is_read, read_at`) vs. 5 selected values (missing `NULL` for `read_at`) → insert error.
> 5. **Stale names in Step 11 diagnostic queries:**
>    - `leave_requests.reviewed_by` (lines 528, 530, 531) → actual column is `approved_by`.
>    - `leave_requests.reason` (line 560) → actual column is `leave_reason`.
>    - `messages` / `message_id` (lines 541–542, 549–550, 564) → actual table is `communication`, PK is `communication_id`.
>
> *(Note: [member4-tables.sql](file:///c:/Algebra/Algebraaaa/database/database-scripts/member4-tables.sql) also contains 14 stray `6cc5ac5` lines and stale constraint/index definitions on disk. Do **not** re-run it. The live `club_tracking_member4_test` database already holds the verified 17-table baseline from Tasks 6.5–6.9.)*
>
> **Action required before Step 4 below:** Repair and approve `member4-test-setup.sql` (and confirm there are no syntax or name errors left) before running Task 6.10.

---

## SQLTools Execution Requirements & Limitations

`member4-test-setup.sql` has strict runtime requirements:

| Requirement | Why | SQLTools Consideration |
|---|---|---|
| **One continuous connection** | `TEMP TABLE m4_test_context` and the open `BEGIN ... ROLLBACK` transaction exist only on the session that created them. | Never switch connections or run parts in different editor tabs. |
| **Single batch execution (no statement splitting)** | If SQLTools splits on `;` and runs statements individually in autocommit mode, `BEGIN;` finishes immediately, subsequent `INSERT`s **auto-commit permanently**, and `ROLLBACK;` emits `"there is no transaction in progress"`. | Select the **entire script (`Ctrl+A`)** and execute as **one selection** (`SQLTools: Run Query` / right-click → **Run Selection**), **not** statement-by-statement. |
| **Dollar-quoted `DO $$ ... $$` blocks** | Embedded semicolons inside `DO $$ ... $$` must not be split. | Sending the whole selection as one batch keeps `DO $$ ... $$` intact. |
| **Multiple result sets** | Step 10 (`UNION ALL` counts) and Step 11 (diagnostic queries) produce multiple result sets. | Note: Some SQLTools PostgreSQL driver views display only the last result set or group them as separate tabs depending on version. If you want guaranteed single-session transaction control **and** every `SELECT` result printed cleanly in order, `psql` (single file execution with `-v ON_ERROR_STOP=1 --single-transaction` or normal file execution with internal `BEGIN/ROLLBACK`) is more reliable for multi-result-set output than clicking statement-by-statement in SQLTools. |

---

## Step-by-Step Instructions (After `member4-test-setup.sql` Is Repaired & Approved)

### 1. Open Your Existing `Member4 Test Database` SQLTools Connection
1. Open VS Code.
2. Click the **SQLTools** icon in the Activity Bar.
3. Under **Connections**, click **`Member4 Test`** / **`Member4 Test Database`** (your existing authenticated connection — do not create a new one or modify credentials).
4. Confirm the green/connected icon appears next to the connection.

### 2. Verify Current Database Identity (Read-Only)
Open a session tab attached to that connection and run:

```sql
SELECT
    current_database() AS database_name,
    current_user AS connected_user,
    current_schema() AS current_schema,
    version() AS postgresql_version;
```

### 3. Confirm Database Is `club_tracking_member4_test`
- Check that **`database_name`** is **exactly** `club_tracking_member4_test`.
- **STOP immediately** if it shows `postgres`, `club_tracking`, or any other database name.

*(Recommended pre-test baseline snapshot: record the current counts from `member4-phase6-post-rollback-verification.sql` before running Task 6.10 so you have exact before-and-after numbers.)*

### 4. Open the Repaired Test Harness
1. Open [member4-test-setup.sql](file:///c:/Algebra/Algebraaaa/database/database-scripts/member4-test-setup.sql).
2. Confirm the editor status bar shows your **`Member4 Test`** / `club_tracking_member4_test` connection as active.
3. Confirm the first executable line is `BEGIN;` and the final line is `ROLLBACK;` (no `COMMIT;` anywhere in the file).
4. Confirm there are **no** `6cc5ac5` lines or stale names (`meeting_attendees`, `meeting_action_items`, `messages`, `reviewed_by`, `reason`).

### 5. Execute the Entire SQL File as One Transaction
1. Press **`Ctrl+A`** to select the **entire file** from `BEGIN;` through `ROLLBACK;`.
2. Right-click inside the selection and choose **Run Selected Query** (or Command Palette → `SQLTools: Run Query`).
3. Do **not** click "Run Current Statement" or execute sections one by one.

### 6. Identify Successful Inserts and Diagnostic Output
In the SQLTools results pane, check for:
- **No error banner** from PostgreSQL.
- **Step 10 verification query (`UNION ALL`):** **17 rows**, one for each Member 4 table, each showing `test_records = 1`.
- **Step 11 diagnostic queries:** **0 rows** returned for every diagnostic check (no duplicate attendance, no duplicate meeting attendance, no duplicate activity participants, no invalid dates/times, no leave/read state inconsistencies, no self-messages, no blank required text, no out-of-range ratings, no invalid analytics periods).

### 7. Confirm `ROLLBACK` Completed
- Verify the final statement executed was `ROLLBACK;` with **no warning** such as `"WARNING: there is no transaction in progress"`.
- If `"there is no transaction in progress"` appears, treat the run as **FAILED / UNSAFE** because SQLTools may have split statements in autocommit mode — immediately run Task 6.11 (`member4-phase6-post-rollback-verification.sql`) to inspect whether any test rows were committed!

### 8. Run Task 6.11 Post-Rollback Verification (Fresh Read-Only Check)
1. Open a new SQLTools tab attached to `club_tracking_member4_test`.
2. Open [member4-phase6-post-rollback-verification.sql](file:///c:/Algebra/Algebraaaa/database/database-scripts/member4-phase6-post-rollback-verification.sql).
3. Run the queries (these are all **read-only `SELECT` statements**).
4. Confirm:
   - `database_name` = `club_tracking_member4_test`.
   - Structural baseline matches: **17 tables**, **17 PKs**, **33 FKs**, **11 CHECKs**, **4 UNIQUEs**, **77 indexes**, **157 columns** (`94` NOT NULL / `63` nullable), **27 defaults**, **17 identity columns**.
   - Parent counts match your pre-test snapshot.
   - All 17 Member 4 table counts match your pre-test snapshot (zero retained test rows).
   - *(Expected PostgreSQL behavior: identity sequence values may advance even after `ROLLBACK`.)*

### 9. What to Do If SQLTools Reports an Error
1. **Stop immediately** — do not run `COMMIT;`, `DELETE`, `TRUNCATE`, or `DROP`.
2. Copy the **exact error message**, failing line/statement, and screenshot.
3. If a transaction is left in an aborted state (`"current transaction is aborted, commands ignored until end of transaction block"`), run **`ROLLBACK;`** alone to close that aborted transaction cleanly.
4. Run `member4-phase6-post-rollback-verification.sql` (read-only) to confirm no data changed.
5. Share the error output for diagnosis before editing any script.

### 10. What Must Never Be Executed Separately & How to Avoid Accidental Commits
- **Never** run `BEGIN;`, any `INSERT`, `UPDATE m4_test_context`, `CREATE TEMP TABLE`, or `ROLLBACK;` individually in SQLTools.
- **Never** replace `ROLLBACK;` with `COMMIT;`.
- **Never** remove or bypass the `current_database() <> 'club_tracking_member4_test'` guard.
- **Never** run `member4-test-parents.sql`, `create-member4-test-database.sql`, or `member4-tables.sql` during Task 6.10.
- **Always** run the post-rollback verification script afterward in a **fresh tab** to prove zero test rows were persisted.
