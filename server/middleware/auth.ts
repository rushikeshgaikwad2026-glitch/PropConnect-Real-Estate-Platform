import crypto from 'node:crypto';
import type { NextFunction, Request, Response } from 'express';
import type { AuthUser, PermissionCode, RoleCode, SessionTokenPayload } from '../types/auth.ts';
import { AppError } from './errorHandler.ts';

const EPHEMERAL_FALLBACK_SECRET = crypto.randomBytes(32).toString('hex');
const SESSION_TTL_SECONDS = 60 * 60 * 8; // 8-hour internal shift session
const revokedTokenIds = new Set<string>();

function getSigningSecret(): string {
  const configured = process.env.SESSION_SECRET?.trim();
  return configured && configured.length >= 16 ? configured : EPHEMERAL_FALLBACK_SECRET;
}

export const ROLE_PERMISSIONS: Record<RoleCode, PermissionCode[]> = {
  // Note: Per PC-SD-030 (SOD-001), System Administrator is focused on user/role/config/audit.
  // Per Master Prompt Stage 1-6 scope (4-role model), Administrator also retains read oversight on dashboard/reports.
  ADMINISTRATOR: [
    'dashboard.view',
    'dashboard.management',
    'property.read',
    'owner.read',
    'customer.read',
    'enquiry.read',
    'lead.read',
    'opportunity.read',
    'agent.read',
    'followup.read',
    'matching.search',
    'sitevisit.read',
    'negotiation.read',
    'transaction.read',
    'report.view',
    'user.manage',
    'role.manage',
    'config.manage',
    'audit.view',
  ],
  SALES_MANAGER: [
    'dashboard.view',
    'dashboard.management',
    'property.read',
    'property.create',
    'property.update',
    'property.status.change',
    'property.image.manage',
    'owner.read',
    'owner.create',
    'owner.update',
    'owner.status.change',
    'owner.association.manage',
    'customer.read',
    'customer.create',
    'enquiry.read',
    'enquiry.create',
    'enquiry.assign',
    'lead.read',
    'lead.qualify',
    'opportunity.read',
    'opportunity.create',
    'agent.read',
    'agent.assign',
    'followup.read',
    'followup.create',
    'matching.search',
    'sitevisit.read',
    'sitevisit.schedule',
    'negotiation.read',
    'negotiation.create',
    'transaction.read',
    'transaction.manage',
    'report.view',
    'audit.view',
  ],
  REAL_ESTATE_AGENT: [
    'dashboard.view',
    'property.read',
    'owner.read',
    'owner.create',
    'owner.update',
    'customer.read',
    'customer.create',
    'enquiry.read',
    'enquiry.create',
    'lead.read',
    'lead.qualify',
    'opportunity.read',
    'opportunity.create',
    'agent.read',
    'followup.read',
    'followup.create',
    'matching.search',
    'sitevisit.read',
    'sitevisit.schedule',
    'negotiation.read',
    'negotiation.create',
    'transaction.read',
    'report.view',
  ],
  OPERATIONS_COORDINATOR: [
    'dashboard.view',
    'property.read',
    'property.create',
    'property.update',
    'property.status.change',
    'property.image.manage',
    'owner.read',
    'owner.create',
    'owner.update',
    'owner.status.change',
    'owner.association.manage',
    'customer.read',
    'customer.create',
    'enquiry.read',
    'enquiry.create',
    'enquiry.assign',
    'lead.read',
    'opportunity.read',
    'agent.read',
    'agent.assign',
    'followup.read',
    'followup.create',
    'matching.search',
    'sitevisit.read',
    'sitevisit.schedule',
    'negotiation.read',
    'transaction.read',
    'transaction.manage',
    'report.view',
  ],
};

export interface AuthenticatedRequest extends Request {
  authUser?: AuthUser;
  authPermissions?: PermissionCode[];
  sessionJti?: string;
}

export function getPermissionsForRole(roleCode: RoleCode): PermissionCode[] {
  return ROLE_PERMISSIONS[roleCode] ?? [];
}

export function createSessionToken(user: AuthUser): { token: string; expiresAt: string } {
  const nowSec = Math.floor(Date.now() / 1000);
  const payload: SessionTokenPayload = {
    sub: user.userId,
    roleCode: user.roleCode,
    jti: crypto.randomUUID(),
    iat: nowSec,
    exp: nowSec + SESSION_TTL_SECONDS,
  };
  const encodedPayload = Buffer.from(JSON.stringify(payload), 'utf8').toString('base64url');
  const signature = crypto
    .createHmac('sha256', getSigningSecret())
    .update(encodedPayload)
    .digest('base64url');

  return {
    token: `${encodedPayload}.${signature}`,
    expiresAt: new Date(payload.exp * 1000).toISOString(),
  };
}

export function verifySessionToken(token: string): SessionTokenPayload {
  const parts = token.split('.');
  if (parts.length !== 2) {
    throw new AppError(401, 'ERR-001', 'Invalid session token format.');
  }
  const [encodedPayload, providedSig] = parts;
  const expectedSig = crypto
    .createHmac('sha256', getSigningSecret())
    .update(encodedPayload)
    .digest('base64url');

  const providedBuf = Buffer.from(providedSig, 'utf8');
  const expectedBuf = Buffer.from(expectedSig, 'utf8');
  if (
    providedBuf.length !== expectedBuf.length ||
    !crypto.timingSafeEqual(providedBuf, expectedBuf)
  ) {
    throw new AppError(401, 'ERR-001', 'Session signature verification failed.');
  }

  let payload: SessionTokenPayload;
  try {
    payload = JSON.parse(
      Buffer.from(encodedPayload, 'base64url').toString('utf8'),
    ) as SessionTokenPayload;
  } catch {
    throw new AppError(401, 'ERR-001', 'Malformed session payload.');
  }

  if (revokedTokenIds.has(payload.jti)) {
    throw new AppError(401, 'ERR-001', 'Session has been logged out.');
  }

  const nowSec = Math.floor(Date.now() / 1000);
  if (payload.exp <= nowSec) {
    throw new AppError(401, 'ERR-001', 'Session expired. Please sign in again.');
  }

  return payload;
}

export function revokeSessionToken(jti: string): void {
  revokedTokenIds.add(jti);
}

export function createRequireAuth(
  resolveUserById: (userId: string) => AuthUser | null,
) {
  return (req: AuthenticatedRequest, _res: Response, next: NextFunction): void => {
    const authHeader = req.headers.authorization;
    if (!authHeader || !authHeader.startsWith('Bearer ')) {
      next(new AppError(401, 'ERR-001', 'Authentication required. Please sign in.'));
      return;
    }

    const token = authHeader.slice('Bearer '.length).trim();
    try {
      const payload = verifySessionToken(token);
      const user = resolveUserById(payload.sub);
      if (!user || user.accountStatus !== 'ACTIVE') {
        next(new AppError(401, 'ERR-001', 'User account is inactive or unavailable.'));
        return;
      }
      req.authUser = user;
      req.authPermissions = getPermissionsForRole(user.roleCode);
      req.sessionJti = payload.jti;
      next();
    } catch (err) {
      next(err);
    }
  };
}

export function requirePermission(permission: PermissionCode) {
  return (req: AuthenticatedRequest, _res: Response, next: NextFunction): void => {
    const perms = req.authPermissions ?? [];
    if (!perms.includes(permission)) {
      next(
        new AppError(
          403,
          'ERR-002',
          `Access denied. Required permission "${permission}" is not granted to your role.`,
        ),
      );
      return;
    }
    next();
  };
}

export function requireAnyPermission(...permissions: PermissionCode[]) {
  return (req: AuthenticatedRequest, _res: Response, next: NextFunction): void => {
    const perms = req.authPermissions ?? [];
    if (!permissions.some((p) => perms.includes(p))) {
      next(
        new AppError(
          403,
          'ERR-002',
          `Access denied. One of [${permissions.join(', ')}] is required for your role.`,
        ),
      );
      return;
    }
    next();
  };
}
