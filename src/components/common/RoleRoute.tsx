import type { ReactNode } from 'react';
import { Navigate } from 'react-router-dom';
import { useAuth } from '@/contexts/AuthContext';
import {
  getRoleHomeRoute,
  isRoleAllowed,
} from '@/features/auth/utils/roleRouting';

interface RoleRouteProps {
  allowedRoles: readonly string[];
  children: ReactNode;
}

const RoleRoute = ({ allowedRoles, children }: RoleRouteProps) => {
  const { isAuthenticated, isLoading, user } = useAuth();

  if (isLoading) return null;

  if (!isAuthenticated) {
    return <Navigate to="/" replace />;
  }

  if (!isRoleAllowed(user?.role, allowedRoles)) {
    return <Navigate to={getRoleHomeRoute(user?.role)} replace />;
  }

  return <>{children}</>;
};

export default RoleRoute;
