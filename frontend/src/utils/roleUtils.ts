
import type { UserRole, DashboardType } from '../types';
import { ROLE_GROUPS } from '../types';

export function getDashboardType(role: UserRole): DashboardType {
  return ROLE_GROUPS.ADMIN.some((adminRole) => adminRole === role)
    ? 'ADMIN'
    : 'CLUB_MEMBER';
}
