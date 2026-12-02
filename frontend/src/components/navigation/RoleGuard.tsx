import { Navigate } from 'react-router-dom';
import type { ReactNode } from 'react';
import type { UserRole } from '../../types';
import { authService } from '../../services/authService';

interface RoleGuardProps {
  allowedRoles: UserRole[];
  children: ReactNode;
  hideOnly?: boolean; // When true, hides unauthorized buttons/actions instead of redirecting
}

export default function RoleGuard({ allowedRoles, children, hideOnly = false }: RoleGuardProps) {
  const user = authService.getCurrentUser();

  if (!user) {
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