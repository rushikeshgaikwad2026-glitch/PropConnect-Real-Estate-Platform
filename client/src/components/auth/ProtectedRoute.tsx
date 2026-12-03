import type { ReactNode } from 'react';
import { Navigate, useLocation, useNavigate } from 'react-router-dom';
import { StateNotice } from '../ui/StateNotice';
import { useAuth } from '../../context/useAuth';
import type { PermissionCode } from '../../types/auth';

interface ProtectedRouteProps {
  requiredPermission?: PermissionCode;
  children: ReactNode;
}

export function ProtectedRoute({
  requiredPermission,
  children,
}: ProtectedRouteProps) {
  const { isAuthenticated, hasPermission, user } = useAuth();
  const location = useLocation();
  const navigate = useNavigate();

  if (!isAuthenticated) {
    return <Navigate to="/login" state={{ from: location.pathname }} replace />;
  }

  if (requiredPermission && !hasPermission(requiredPermission)) {
    return (
      <div className="mx-auto max-w-2xl py-8">
        <StateNotice
          tone="denied"
          title="Access Denied (403)"
          description={`Your current role (${user?.roleName ?? 'Unknown'}) does not hold the "${requiredPermission}" permission required to view this screen. Protected operations are also enforced on the backend API.`}
          actionLabel="Return to Dashboard"
          onAction={() => navigate('/dashboard')}
        />
      </div>
    );
  }

  return <>{children}</>;
}
