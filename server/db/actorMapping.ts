import crypto from 'node:crypto';
import { findPreviewUserById, listPreviewAccounts } from '../services/previewAuthService.ts';

const UUID_REGEX = /^[0-9a-f]{8}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{12}$/i;

export function isValidUuid(value: string | null | undefined): value is string {
  return typeof value === 'string' && UUID_REGEX.test(value.trim());
}

/**
 * Converts a non-UUID application actor ID (e.g. Stage 1 preview user IDs like
 * "usr-prev-agt-003") into a deterministic valid UUID so PostgreSQL UUID audit
 * columns and agent self-edit ownership checks work without modifying executed schemas.
 */
export function toDbActorUuid(actorUserId: string | null | undefined): string | null {
  if (!actorUserId) return null;
  const trimmed = actorUserId.trim();
  if (!trimmed) return null;
  if (isValidUuid(trimmed)) {
    return trimmed.toLowerCase();
  }

  const digest = crypto
    .createHash('sha256')
    .update(`propconnect-actor:${trimmed}`)
    .digest();
  // Set RFC 4122 version (4) and variant (10xx) bits for strict UUID compliance
  digest[6] = (digest[6] & 0x0f) | 0x40;
  digest[8] = (digest[8] & 0x3f) | 0x80;

  const hex = digest.subarray(0, 16).toString('hex');
  return `${hex.slice(0, 8)}-${hex.slice(8, 12)}-${hex.slice(12, 16)}-${hex.slice(16, 20)}-${hex.slice(20, 32)}`;
}

const PREVIEW_UUID_INDEX = new Map(
  listPreviewAccounts().map((user) => [toDbActorUuid(user.userId)!, user]),
);

export function resolveActorMetadata(
  dbActorUuid: string | null | undefined,
  fallbackName = 'Consultancy Staff',
  fallbackRole = 'Staff',
): { userId: string | null; displayName: string; roleName: string } {
  if (!dbActorUuid) {
    return {
      userId: null,
      displayName: fallbackName,
      roleName: fallbackRole,
    };
  }

  const normalized = dbActorUuid.toLowerCase();
  const previewAccount = PREVIEW_UUID_INDEX.get(normalized) ?? findPreviewUserById(dbActorUuid);
  if (previewAccount) {
    return {
      userId: previewAccount.userId,
      displayName: previewAccount.displayName,
      roleName: previewAccount.roleName,
    };
  }

  return {
    userId: dbActorUuid,
    displayName: fallbackName,
    roleName: fallbackRole,
  };
}
