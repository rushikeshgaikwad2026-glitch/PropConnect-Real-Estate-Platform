import { createContext, useContext } from 'react';
import type { AuthUser, PermissionCode, RoleCode } from '../types/auth';

export interface AuthContextValue {
  token: string | null;
  user: AuthUser | null;
  permissions: PermissionCode[];
  expiresAt: string | null;
  isAuthenticated: boolean;
  isAuthenticating: boolean;
  previewMode: boolean;
  loginWithCredentials: (identifier: string, password: string) => Promise<void>;
  loginWithPreviewRole: (roleCode: RoleCode) => Promise<void>;
  logout: () => Promise<void>;
  hasPermission: (permission: PermissionCode) => boolean;
}

export const AuthContext = createContext<AuthContextValue | null>(null);

export function useAuth(): AuthContextValue {
  const ctx = useContext(AuthContext);
  if (!ctx) {
    throw new Error('useAuth must be used inside AuthProvider');
  }
  return ctx;
}
