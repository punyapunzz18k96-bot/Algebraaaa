# Backend Authorization Requirements — Tasks & Progress

> Frontend visibility filtering is for UX only. **The backend is the authority.**
> Every request must be authorized from the authenticated session, never from a
> role, user id or team id supplied in the request body or query string.

## 1. Required session claims

The authenticated session/JWT should expose:

```json
{
  "user_id": "uuid",
  "member_id": "uuid",
  "role": "CEO | DIRECTOR | PROJECT_MANAGER | MEMBER",
  "team_id": "uuid | null",
  "team_name": "string | null"
}
```

- `member_id` links to the task `assigned_to` / progress `created_by_member_id`.
- `team_id` is required for `PROJECT_MANAGER`; requests from a PM without a team
  must be denied.
- Roles and team membership must come from the server-side identity store, not
  from client-provided headers.

## 2. Database associations

```text
tasks
  task_id             PK
  project_id          FK
  assigned_to         FK -> members.member_id
  team_id             FK -> teams.team_id        NOT NULL
  status, priority, due_date, completion_percent ...

progress_updates
  update_id           PK
  task_id             FK -> tasks.task_id
  created_by_member_id FK -> members.member_id   NOT NULL
  team_id             FK -> teams.team_id        NOT NULL
  note, completion_percent, created_at ...
```

Indexes: `tasks(team_id)`, `tasks(assigned_to)`,
`progress_updates(task_id, created_at)`, `progress_updates(created_by_member_id)`.

The team on a progress update should be copied from the task inside the same
transaction. Never trust a client-supplied `team_id` or `created_by_member_id`.

## 3. Mandatory row-scope predicate

Apply this predicate to every task read, including joins for progress and stats:

```sql
WHERE
  :role IN ('CEO', 'DIRECTOR')
  OR (:role = 'PROJECT_MANAGER' AND tasks.team_id = :session_team_id)
  OR (:role = 'MEMBER' AND tasks.assigned_to = :session_member_id)
```

For progress reads, join through `tasks` first and then apply the same predicate.
For member progress history, additionally require
`progress_updates.created_by_member_id = :session_member_id`.

## 4. Endpoint contract

| Endpoint | Allowed roles | Required server checks |
| --- | --- | --- |
| `GET /tasks` | All | Ignore client role/team filters; derive scope from session. |
| `GET /tasks/:id` | All | Return `404` (preferred) or `403` when the task is outside scope. |
| `POST /tasks` | CEO, Director, PM | PM: force `team_id = session.team_id`; reject assignee outside that team. Member: `403`. |
| `PATCH /tasks/:id` | CEO, Director, PM, Member (status only) | Load task and verify scope first. PM: only own team; validate new assignee/team. Member: allow only `status` on own assigned task; reject all other fields. |
| `DELETE /tasks/:id` | CEO, Director | PM and Member: `403`. |
| `POST /tasks/:id/comments` | All with task access | Author must be `session.member_id`; ignore client author. |
| `POST /tasks/:id/progress` | All with write access | Member: own task only. PM: own team only. Set `created_by_member_id` and `team_id` from session/task. |
| `GET /tasks/:id/progress` | All with task access | Member: return only own submissions. PM: own team. Club-wide: all. |
| `GET /progress` | All | Apply the row-scope predicate; member scope also filters by `created_by_member_id`. |
| `GET /stats`, `GET /analytics` | All | Aggregate only after applying scope — never aggregate globally then hide rows client-side. |

## 5. Field-level rules

- **Member `PATCH`:** whitelist `status` only. `completion_percent` may be set to
  `100` when status becomes `completed` by the server, never directly from the
  member request. Daily percentage changes must go through the progress endpoint.
- **Project Manager `PATCH`:** allow task fields, but verify both the existing
  task and any new `team_id`/`assigned_to` belong to the PM's team.
- **CEO / Director:** may assign across teams; still validate referenced ids.
- **Delete:** CEO/Director only. PM "edit" permission does not imply delete.
- **Mass assignment:** reject unknown fields such as `role`, `team_id` override
  outside the rules, `created_by`, or another member's id.

## 6. Error behavior

- `401` for missing/invalid session.
- `403` for authenticated users without permission.
- `404` for resources outside scope is acceptable and avoids leaking existence.
- Log authorization failures with actor id, role, resource id and endpoint.

## 7. Required backend tests

1. CEO and Director list all teams and see club-wide statistics.
2. PM lists only own-team tasks; another team's task detail returns `403/404`.
3. PM creates a task for an own-team member successfully.
4. PM cannot assign to another team's member or move a task to another team.
5. PM edits own-team tasks; cannot edit another team's task.
6. Member lists only own assigned tasks.
7. Member updates own task status; cannot update another member's task.
8. Member submits progress on own task; `created_by_member_id` is taken from the
   session even if the body contains another id.
9. Member cannot view another member's task or progress history.
10. Member cannot create, edit (non-status), delete or assign tasks.
11. Progress and statistics endpoints apply the same row scope as task reads.
12. CEO/Director can delete tasks; PM and Member receive `403`.
