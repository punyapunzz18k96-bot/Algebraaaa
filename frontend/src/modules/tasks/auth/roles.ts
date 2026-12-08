import type { ProgressUpdateWithTask, TaskMember, TaskRecord } from '../types';

/**
 * Centralized role-permission utility for the Tasks & Progress module.
 *
 * The frontend uses these rules for UI visibility and UX guards. The backend
 * MUST enforce the same rules independently — see BACKEND_AUTHORIZATION.md.
 */
export type Role = 'CEO' | 'DIRECTOR' | 'PROJECT_MANAGER' | 'MEMBER';

/** Shape the module expects from the authenticated user's session. */
export interface SessionUser {
  user_id: string;
  /** Member directory id used by tasks (`assigned_to`) and progress updates. */
  member_id: string;
  name: string;
  email: string;
  role: Role;
  /** Required for Project Managers; null for club-wide roles. */
  team_id: string | null;
  team_name: string | null;
}

export const ROLE_LABELS: Record<Role, string> = {
  CEO: 'CEO',
  DIRECTOR: 'Director',
  PROJECT_MANAGER: 'Project Manager',
  MEMBER: 'Member',
};

export type TaskCapability =
  | 'view_all_tasks'
  | 'view_team_tasks'
  | 'view_own_tasks'
  | 'view_club_progress'
  | 'view_team_progress'
  | 'view_own_progress'
  | 'create_task'
  | 'edit_task'
  | 'delete_task'
  | 'update_task_status'
  | 'assign_task'
  | 'add_progress'
  | 'comment';

const CLUB_WIDE_CAPABILITIES: readonly TaskCapability[] = [
  'view_all_tasks',
  'view_club_progress',
  'create_task',
  'edit_task',
  'delete_task',
  'update_task_status',
  'assign_task',
  'add_progress',
  'comment',
];

const PROJECT_MANAGER_CAPABILITIES: readonly TaskCapability[] = [
  'view_team_tasks',
  'view_team_progress',
  'create_task',
  'edit_task',
  'update_task_status',
  'assign_task',
  'add_progress',
  'comment',
];

const MEMBER_CAPABILITIES: readonly TaskCapability[] = [
  'view_own_tasks',
  'view_own_progress',
  'update_task_status',
  'add_progress',
  'comment',
];

const CAPABILITIES: Record<Role, readonly TaskCapability[]> = {
  CEO: CLUB_WIDE_CAPABILITIES,
  DIRECTOR: CLUB_WIDE_CAPABILITIES,
  PROJECT_MANAGER: PROJECT_MANAGER_CAPABILITIES,
  MEMBER: MEMBER_CAPABILITIES,
};

export function hasCapability(user: SessionUser, capability: TaskCapability): boolean {
  return CAPABILITIES[user.role].includes(capability);
}

export function isClubWide(user: SessionUser): boolean {
  return user.role === 'CEO' || user.role === 'DIRECTOR';
}

export function isProjectManager(user: SessionUser): boolean {
  return user.role === 'PROJECT_MANAGER';
}

/** Human-readable scope used by dashboard headings. */
export function visibilityScopeLabel(user: SessionUser): string {
  if (isClubWide(user)) return 'Club-wide';
  if (isProjectManager(user)) return user.team_name ?? 'My team';
  return 'My tasks';
}

export function canViewTask(user: SessionUser, task: TaskRecord): boolean {
  if (isClubWide(user)) return true;
  if (isProjectManager(user)) {
    return Boolean(user.team_id) && task.team_id === user.team_id;
  }
  return task.assigned_to === user.member_id;
}

export function canCreateTask(user: SessionUser): boolean {
  return hasCapability(user, 'create_task');
}

export function canEditTask(user: SessionUser, task: TaskRecord): boolean {
  if (!hasCapability(user, 'edit_task')) return false;
  if (isClubWide(user)) return true;
  return Boolean(user.team_id) && task.team_id === user.team_id;
}

/** Only CEO and Director can remove tasks. PMs can edit but not delete. */
export function canDeleteTask(user: SessionUser, task: TaskRecord): boolean {
  return hasCapability(user, 'delete_task') && canViewTask(user, task);
}

export function canUpdateTaskStatus(user: SessionUser, task: TaskRecord): boolean {
  if (!hasCapability(user, 'update_task_status')) return false;
  if (isClubWide(user)) return true;
  if (isProjectManager(user)) {
    return Boolean(user.team_id) && task.team_id === user.team_id;
  }
  return task.assigned_to === user.member_id;
}

/** PMs may assign only inside their own team; club-wide roles may assign anywhere. */
export function canAssignToTeam(user: SessionUser, teamId: string): boolean {
  if (!hasCapability(user, 'assign_task')) return false;
  if (isClubWide(user)) return true;
  return Boolean(user.team_id) && teamId === user.team_id;
}

export function canAddProgress(user: SessionUser, task: TaskRecord): boolean {
  if (!hasCapability(user, 'add_progress')) return false;
  return canViewTask(user, task);
}

export function canComment(user: SessionUser, task: TaskRecord): boolean {
  if (!hasCapability(user, 'comment')) return false;
  return canViewTask(user, task);
}

export function visibleTasks(user: SessionUser, tasks: TaskRecord[]): TaskRecord[] {
  return tasks.filter((task) => canViewTask(user, task));
}

export function assignableMembers(user: SessionUser, members: TaskMember[]): TaskMember[] {
  if (!hasCapability(user, 'assign_task')) return [];
  if (isClubWide(user)) return members;
  return members.filter(
    (member) => Boolean(member.team_id) && member.team_id === user.team_id,
  );
}

/**
 * Members only receive progress entries they personally submitted. Managers see
 * all updates inside their scope. The mock repository also applies this through
 * `useTasks` so every dashboard/list/board consumes the same scoped records.
 */
export function redactTaskForUser(user: SessionUser, task: TaskRecord): TaskRecord {
  if (user.role !== 'MEMBER') return task;
  return {
    ...task,
    progress_updates: task.progress_updates.filter(
      (update) => update.created_by_member_id === user.member_id,
    ),
  };
}

export function visibleProgressUpdates(
  user: SessionUser,
  tasks: TaskRecord[],
  limit = 8,
): ProgressUpdateWithTask[] {
  return visibleTasks(user, tasks)
    .flatMap((task) => {
      const updates =
        user.role === 'MEMBER'
          ? task.progress_updates.filter(
              (update) => update.created_by_member_id === user.member_id,
            )
          : task.progress_updates;
      return updates.map((update) => ({ ...update, task_title: task.title }));
    })
    .sort((a, b) => b.created_at.localeCompare(a.created_at))
    .slice(0, limit);
}
