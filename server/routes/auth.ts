import { Router } from 'express';
import {
  type AuthenticatedRequest,
  createRequireAuth,
  createSessionToken,
  getPermissionsForRole,
  revokeSessionToken,
} from '../middleware/auth.ts';
import { AppError } from '../middleware/errorHandler.ts';
import {
  authenticatePreviewCredentials,
  findPreviewUserById,
  findPreviewUserByRole,
  listPreviewAccounts,
} from '../services/previewAuthService.ts';
import type { RoleCode } from '../types/auth.ts';

export const authRouter = Router();
const requireAuth = createRequireAuth(findPreviewUserById);

const VALID_ROLES: RoleCode[] = [
  'ADMINISTRATOR',
  'SALES_MANAGER',
  'REAL_ESTATE_AGENT',
  'OPERATIONS_COORDINATOR',
];

authRouter.get('/preview-accounts', (_req, res) => {
  res.json({
    previewMode: true,
    notice:
      'Stage 1 Role Evaluation Accounts for Vaishnavi Realty. Replace with PostgreSQL / Firebase Auth in Stage 2/7.',
    accounts: listPreviewAccounts(),
  });
});

authRouter.post('/login', (req, res, next) => {
  try {
    const { identifier, password } = req.body as {
      identifier?: unknown;
      password?: unknown;
    };

    if (typeof identifier !== 'string' || !identifier.trim()) {
      throw new AppError(400, 'ERR-003', 'Email or username is required.');
    }
    if (typeof password !== 'string' || !password) {
      throw new AppError(400, 'ERR-003', 'Password is required.');
    }

    const user = authenticatePreviewCredentials(identifier, password);
    const { token, expiresAt } = createSessionToken(user);

    res.json({
      token,
      expiresAt,
      user,
      permissions: getPermissionsForRole(user.roleCode),
      previewMode: true,
    });
  } catch (err) {
    next(err);
  }
});

authRouter.post('/preview-session', (req, res, next) => {
  try {
    const { roleCode } = req.body as { roleCode?: unknown };
    if (typeof roleCode !== 'string' || !VALID_ROLES.includes(roleCode as RoleCode)) {
      throw new AppError(400, 'ERR-003', 'A valid internal user role is required.');
    }

    const user = findPreviewUserByRole(roleCode as RoleCode);
    if (!user) {
      throw new AppError(404, 'ERR-006', 'Preview role account not found.');
    }

    const { token, expiresAt } = createSessionToken(user);
    res.json({
      token,
      expiresAt,
      user,
      permissions: getPermissionsForRole(user.roleCode),
      previewMode: true,
    });
  } catch (err) {
    next(err);
  }
});

authRouter.get('/me', requireAuth, (req: AuthenticatedRequest, res) => {
  res.json({
    user: req.authUser,
    permissions: req.authPermissions ?? [],
    previewMode: true,
  });
});

authRouter.post('/logout', requireAuth, (req: AuthenticatedRequest, res) => {
  if (req.sessionJti) {
    revokeSessionToken(req.sessionJti);
  }
  res.json({ loggedOut: true });
});
