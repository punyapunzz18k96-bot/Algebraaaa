# Tasks & Progress — Implementation Plan

## Goal

Provide role-based task management and progress visibility for the four club
roles while keeping the existing shared layout, shared types and other modules
untouched.

## Permission matrix

| Capability | CEO | Director | Project Manager | Member |
| --- | --- | --- | --- | --- |
| View all tasks across all teams | ✅ | ✅ | ❌ | ❌ |
| View own team's tasks | ✅ | ✅ | ✅ | ❌ |
| View only own assigned tasks | — | — | — | ✅ |
| View overall club progress | ✅ | ✅ | ❌ | ❌ |
| View team progress | ✅ | ✅ | ✅ | ❌ |
| View own progress history | ✅ | ✅ | ✅ | ✅ (own submissions only) |
| Create tasks | ✅ | ✅ | ✅ | ❌ |
| Edit tasks | ✅ | ✅ | ✅ (own team only) | ❌ |
| Delete tasks | ✅ | ✅ | ❌ | ❌ |
| Assign tasks | ✅ anywhere | ✅ anywhere | ✅ own team only | ❌ |
| Update task status | ✅ anywhere | ✅ anywhere | ✅ own team only | ✅ own assigned tasks only |
| Submit daily progress | ✅ anywhere | ✅ anywhere | ✅ own team only | ✅ own assigned tasks only |
| Comment on visible tasks | ✅ | ✅ | ✅ own team only | ✅ own assigned tasks only |

## Visibility rules

- **CEO / Director** — `visibleTasks` returns every task. Dashboards, lists,
  Kanban, progress history and statistics aggregate club-wide.
- **Project Manager** — `visibleTasks` returns tasks whose `team_id` matches the
  session user's `team_id`. Assignment options are filtered to that team.
  Detail requests for another team are rejected.
- **Member** — `visibleTasks` returns tasks whose `assigned_to` matches the
  session user's `member_id`. Progress history is redacted to updates created by
  that member. Only own task status and own daily progress can be written.

## Data associations

- `TaskRecord.team_id` / `TaskRecord.team_name` identify team ownership.
- `Task.assigned_to` (shared type) remains the member directory id.
- `ProgressUpdate.created_by_member_id` identifies the submitting member.
- `ProgressUpdate.team_id` snapshots the owning team when the update is created.
- `NewProgressUpdate` accepts actor fields only for the API boundary; the hook
  overwrites them from the session before calling the repository.

## Completed frontend work

1. Added centralized RBAC utility in `auth/roles.ts` (covers all portal roles).
2. Added demo team/member directory data in `auth/mockSession.ts`.
3. Added `auth/sessionAdapter.ts`, which maps the real authenticated session into
   the module's `SessionUser` — there is no separate mock identity anymore.
4. Added team/member ids to task and progress records and enriched demo data.
5. Scoped `useTasks`, `useTaskDetails`, `useProgress` and all derived members,
   projects and statistics to the active role.
6. Guarded create/edit/delete/assign/status/progress writes in both UI and hooks.
7. Added scope badges driven by the signed-in role.
8. Added role-aware task detail actions and status control.
9. Documented backend authorization requirements in `BACKEND_AUTHORIZATION.md`.

## Files in this module

- `auth/roles.ts` — centralized permissions and visibility.
- `auth/mockSession.ts` — demo teams and members (data only).
- `auth/sessionAdapter.ts` — authenticated-session → module session mapping.
- `types.ts` — module data contract.
- `api/mockTasks.ts` — demo repository.
- `hooks/useTasks.ts`, `hooks/useTaskDetails.ts`, `hooks/useProgress.ts`.
- `utils/taskHelpers.ts`.
- `components/TasksPage.tsx`, `TasksHeader.tsx`, `TaskFormModal.tsx`,
  `TaskDetailsPanel.tsx`, `ProgressPanel.tsx`, `CommentForm.tsx`,
  `KanbanBoard.tsx`.

## Files outside this module

- `src/routes/AppRoutes.tsx` — already mounts `<TasksPage />` at `/tasks`.
  No further change is required.
- `src/types/index.ts` — intentionally untouched; module-local enrichment
  preserves the shared `Task` contract.
- `src/components/layout/MainLayout.tsx` — intentionally untouched.

## Remaining backend work

The frontend rules are UX and defense-in-depth only. The backend must repeat the
same authorization on every endpoint. See `BACKEND_AUTHORIZATION.md` for the
required contract, database associations and test cases.
