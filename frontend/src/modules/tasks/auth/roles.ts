import type { ProgressUpdateWithTask, TaskMember, TaskRecord } from '../types';

/**
 * Centralized role-permission utility for the Tasks & Progress module.
 *
 * The frontend uses these rules for UI visibility and UX guards. The backend
 * MUST enforce the same rules independently — see BACKEND_AUTHORIZATION.md.
 */
export type Role =
  | 'CEO'
  | 'DIRECTOR'
  | 'ADMIN'
  | 'COORDINATOR'
  | 'PROJECT_MANAGER'
  | 'TEAM_LEADER'
  | 'MEMBER';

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
  ADMIN: 'Admin',
  COORDINATOR: 'Coordinator',
  PROJECT_MANAGER: 'Project Manager',
  TEAM_LEADER: 'Team Leader',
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

const TEAM_LEADER_CAPABILITIES: readonly TaskCapability[] = [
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
  ADMIN: CLUB_WIDE_CAPABILITIES,
  COORDINATOR: CLUB_WIDE_CAPABILITIES,
  PROJECT_MANAGER: PROJECT_MANAGER_CAPABILITIES,
  TEAM_LEADER: TEAM_LEADER_CAPABILITIES,
  MEMBER: MEMBER_CAPABILITIES,
};

export function hasCapability(user: SessionUser, capability: TaskCapability): boolean {
  const allowed = CAPABILITIES[user.role];
  return Boolean(allowed && allowed.includes(capability));
}

export function isClubWide(user: SessionUser): boolean {
  return (
    user.role === 'CEO' ||
    user.role === 'DIRECTOR' ||
    user.role === 'ADMIN' ||
    user.role === 'COORDINATOR'
  );
}

export function isProjectManager(user: SessionUser): boolean {
  return user.role === 'PROJECT_MANAGER';
}

export function isTeamLeader(user: SessionUser): boolean {
  return user.role === 'TEAM_LEADER';
}

/** Roles whose visibility is limited to a single team (PMs and team leaders). */
export function isTeamScoped(user: SessionUser): boolean {
  return isProjectManager(user) || isTeamLeader(user);
}

/** Human-readable scope used by dashboard headings. */
export function visibilityScopeLabel(user: SessionUser): string {
  if (isClubWide(user)) return 'Club-wide';
  if (isTeamScoped(user)) return user.team_name ?? 'My team';
  return 'My tasks';
}

export function canViewTask(user: SessionUser, task: TaskRecord): boolean {
  if (isClubWide(user)) return true;
  if (isTeamScoped(user)) {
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

/** Club-wide roles can remove tasks. PMs/team leaders can edit but not delete. */
export function canDeleteTask(user: SessionUser, task: TaskRecord): boolean {
  return hasCapability(user, 'delete_task') && canViewTask(user, task);
}

export function canUpdateTaskStatus(user: SessionUser, task: TaskRecord): boolean {
  if (!hasCapability(user, 'update_task_status')) return false;
  if (isClubWide(user)) return true;
  if (isTeamScoped(user)) {
    return Boolean(user.team_id) && task.team_id === user.team_id;
  }
  return task.assigned_to === user.member_id;
}

/** Team-scoped roles may assign only inside their own team; club-wide roles anywhere. */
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
