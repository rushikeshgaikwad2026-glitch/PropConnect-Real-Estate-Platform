import { useCallback, useMemo, useState, type ReactNode } from 'react';
import { apiRequest } from '../services/apiClient';
import type {
  AuthSessionResponse,
  AuthUser,
  PermissionCode,
  RoleCode,
} from '../types/auth';
import { AuthContext, type AuthContextValue } from './useAuth';

export function AuthProvider({ children }: { children: ReactNode }) {
  // Token kept strictly in React memory (never localStorage/sessionStorage)
  const [token, setToken] = useState<string | null>(null);
  const [user, setUser] = useState<AuthUser | null>(null);
  const [permissions, setPermissions] = useState<PermissionCode[]>([]);
  const [expiresAt, setExpiresAt] = useState<string | null>(null);
  const [previewMode, setPreviewMode] = useState<boolean>(true);
  const [isAuthenticating, setIsAuthenticating] = useState<boolean>(false);

  const applySession = useCallback((session: AuthSessionResponse) => {
    setToken(session.token);
    setUser(session.user);
    setPermissions(session.permissions);
    setExpiresAt(session.expiresAt);
    setPreviewMode(session.previewMode);
  }, []);

  const loginWithCredentials = useCallback(
    async (identifier: string, password: string) => {
      setIsAuthenticating(true);
      try {
        const session = await apiRequest<AuthSessionResponse>('/api/auth/login', {
          method: 'POST',
          body: { identifier, password },
        });
        applySession(session);
      } finally {
        setIsAuthenticating(false);
      }
    },
    [applySession],
  );

  const loginWithPreviewRole = useCallback(
    async (roleCode: RoleCode) => {
      setIsAuthenticating(true);
      try {
        const session = await apiRequest<AuthSessionResponse>('/api/auth/preview-session', {
          method: 'POST',
          body: { roleCode },
        });
        applySession(session);
      } finally {
        setIsAuthenticating(false);
      }
    },
    [applySession],
  );

  const logout = useCallback(async () => {
    const activeToken = token;
    setToken(null);
    setUser(null);
    setPermissions([]);
    setExpiresAt(null);
    if (activeToken) {
      try {
        await apiRequest('/api/auth/logout', {
          method: 'POST',
          token: activeToken,
        });
      } catch {
        // Ignore network errors during logout cleanup
      }
    }
  }, [token]);

  const hasPermission = useCallback(
    (permission: PermissionCode) => permissions.includes(permission),
    [permissions],
  );

  const value = useMemo<AuthContextValue>(
    () => ({
      token,
      user,
      permissions,
      expiresAt,
      isAuthenticated: Boolean(token && user),
      isAuthenticating,
      previewMode,
      loginWithCredentials,
      loginWithPreviewRole,
      logout,
      hasPermission,
    }),
    [
      token,
      user,
      permissions,
      expiresAt,
      isAuthenticating,
      previewMode,
      loginWithCredentials,
      loginWithPreviewRole,
      logout,
      hasPermission,
    ],
  );

  return <AuthContext.Provider value={value}>{children}</AuthContext.Provider>;
}
