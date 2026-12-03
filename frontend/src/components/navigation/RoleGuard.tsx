import { Navigate } from 'react-router-dom';
import type { ReactNode } from 'react';
import type { UserRole } from '../../types';
import { authService } from '../../services/authService';

interface RoleGuardProps {
  allowedRoles: UserRole[];
  children: ReactNode;
  hideOnly?: boolean;
}

export default function RoleGuard({ allowedRoles, children, hideOnly = false }: RoleGuardProps) {
  const session = authService.getSession();
  const user = session?.user;

  if (!session || !user) {
    return hideOnly ? null : <Navigate to="/login" replace />;
  }

  if (user.status !== 'ACTIVE') {
    return hideOnly ? null : <Navigate to="/account-status" replace />;
  }

  if (!allowedRoles.includes(user.role)) {
    return hideOnly ? null : <Navigate to="/access-denied" replace />;
  }

  return <>{children}</>;
}