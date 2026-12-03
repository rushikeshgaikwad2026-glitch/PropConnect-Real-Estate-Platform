import crypto from 'node:crypto';
import type { AuthUser, RoleCode } from '../types/auth.ts';
import { AppError } from '../middleware/errorHandler.ts';

interface PreviewAccountRecord {
  user: AuthUser;
  /** Stored only when configured via runtime claim or env; never hardcoded production credentials */
  passwordSalt: string;
  passwordHash: string;
}

const PREVIEW_USERS: AuthUser[] = [
  {
    userId: 'usr-prev-admin-001',
    username: 'a.deshmukh',
    email: 'ananya.deshmukh@vaishnavirealty.demo',
    displayName: 'Ananya Deshmukh',
    roleCode: 'ADMINISTRATOR',
    roleName: 'Administrator',
    baRoleReference: 'ROLE-005 (mapped to 4-role Stage 1 scope)',
    agentProfileId: null, // User account distinct from Agent Profile
    agentCode: null,
    accountStatus: 'ACTIVE',
    department: 'Systems & Governance',
    location: 'Kharadi, Pune',
    isPreviewAccount: true,
  },
  {
    userId: 'usr-prev-mgr-002',
    username: 'r.kulkarni',
    email: 'rohan.kulkarni@vaishnavirealty.demo',
    displayName: 'Rohan Kulkarni',
    roleCode: 'SALES_MANAGER',
    roleName: 'Sales Manager',
    baRoleReference: 'ROLE-002',
    agentProfileId: 'agt-prev-001',
    agentCode: 'AGT-001',
    accountStatus: 'ACTIVE',
    department: 'Residential Advisory',
    location: 'Kharadi, Pune',
    isPreviewAccount: true,
  },
  {
    userId: 'usr-prev-agt-003',
    username: 'p.patil',
    email: 'priya.patil@vaishnavirealty.demo',
    displayName: 'Priya Patil',
    roleCode: 'REAL_ESTATE_AGENT',
    roleName: 'Real Estate Agent',
    baRoleReference: 'ROLE-003',
    agentProfileId: 'agt-prev-004',
    agentCode: 'AGT-004',
    accountStatus: 'ACTIVE',
    department: 'Residential Sales & Leasing',
    location: 'Kharadi & Viman Nagar, Pune',
    isPreviewAccount: true,
  },
  {
    userId: 'usr-prev-ops-004',
    username: 's.joshi',
    email: 'sneha.joshi@vaishnavirealty.demo',
    displayName: 'Sneha Joshi',
    roleCode: 'OPERATIONS_COORDINATOR',
    roleName: 'Operations Coordinator',
    baRoleReference: 'ROLE-004',
    agentProfileId: null, // User account distinct from Agent Profile
    agentCode: null,
    accountStatus: 'ACTIVE',
    department: 'Inventory & Coordination',
    location: 'Kharadi, Pune',
    isPreviewAccount: true,
  },
];

// In-memory runtime credential store for Stage 1 credential testing (no hardcoded literal passwords)
const claimedPreviewPasswords = new Map<string, { salt: string; hash: string }>();

function hashPassword(password: string, salt: string): string {
  return crypto.scryptSync(password, salt, 64).toString('hex');
}

export function listPreviewAccounts(): AuthUser[] {
  return PREVIEW_USERS;
}

export function findPreviewUserById(userId: string): AuthUser | null {
  return PREVIEW_USERS.find((u) => u.userId === userId) ?? null;
}

export function findPreviewUserByRole(roleCode: RoleCode): AuthUser | null {
  return PREVIEW_USERS.find((u) => u.roleCode === roleCode) ?? null;
}

export function authenticatePreviewCredentials(
  identifier: string,
  password: string,
): AuthUser {
  const normalized = identifier.trim().toLowerCase();
  const matched = PREVIEW_USERS.find(
    (u) =>
      u.email.toLowerCase() === normalized ||
      u.username.toLowerCase() === normalized,
  );

  if (!matched) {
    throw new AppError(
      401,
      'ERR-001',
      'Invalid credentials or unprovisioned directory. Use a Role Preview sign-in or register a preview password.',
    );
  }

  const configuredPasscode = process.env.PREVIEW_DEMO_PASSCODE?.trim();
  if (configuredPasscode) {
    const a = Buffer.from(password, 'utf8');
    const b = Buffer.from(configuredPasscode, 'utf8');
    if (a.length === b.length && crypto.timingSafeEqual(a, b)) {
      return matched;
    }
    throw new AppError(401, 'ERR-001', 'Invalid credentials.');
  }

  const stored: PreviewAccountRecord['passwordHash'] | undefined =
    claimedPreviewPasswords.get(matched.userId)?.hash;
  const salt = claimedPreviewPasswords.get(matched.userId)?.salt;

  if (!stored || !salt) {
    throw new AppError(
      401,
      'ERR-001',
      'Production database authentication is not yet provisioned. Select a Stage 1 Role Preview profile below to explore the workspace.',
    );
  }

  const computed = hashPassword(password, salt);
  if (!crypto.timingSafeEqual(Buffer.from(computed, 'hex'), Buffer.from(stored, 'hex'))) {
    throw new AppError(401, 'ERR-001', 'Invalid email/username or password.');
  }

  return matched;
}

export function setPreviewCredentialForTesting(
  userId: string,
  password: string,
): void {
  const salt = crypto.randomBytes(16).toString('hex');
  claimedPreviewPasswords.set(userId, {
    salt,
    hash: hashPassword(password, salt),
  });
}
