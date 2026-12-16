import type { AuthUser } from '../../../services/authService';
import type { UserRole } from '../../../types';
import type { Role, SessionUser } from './roles';

/**
 * The Tasks module has its own narrower Role union and capability matrix. This
 * is the single place where an authenticated `AuthUser` is converted into the
 * `SessionUser` shape the module consumes. It never invents an identity.
 */
const TASK_ROLE_MAP: Record<UserRole, Role> = {
  CEO: 'CEO',
  DIRECTOR: 'DIRECTOR',
  ADMIN: 'ADMIN',
  COORDINATOR: 'COORDINATOR',
  PROJECT_MANAGER: 'PROJECT_MANAGER',
  TEAM_LEADER: 'TEAM_LEADER',
  MEMBER: 'MEMBER',
};

export function toTaskSessionUser(user: AuthUser): SessionUser {
  return {
    user_id: user.user_id,
    member_id: user.member_id ?? user.user_id,
    name: user.full_name,
    email: user.email,
    role: TASK_ROLE_MAP[user.role] ?? 'MEMBER',
    team_id: user.team_id ?? null,
    team_name: user.team_name ?? null,
  };
}
