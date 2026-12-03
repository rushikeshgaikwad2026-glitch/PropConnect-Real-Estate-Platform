import type { Pool } from 'pg';
import type { OwnerRepository } from '../repositories/ownerRepository.ts';
import { PgOwnerRepository } from '../repositories/pgOwnerRepository.ts';
import { PgPropertyRepository } from '../repositories/pgPropertyRepository.ts';
import type { PropertyRepository } from '../repositories/propertyRepository.ts';
import { consultancyPreviewStore } from './consultancyPreviewStore.ts';
import { propertyPreviewStore } from './propertyPreviewStore.ts';

export type RuntimePersistenceMode = 'preview' | 'postgresql';

export interface RuntimePersistenceContext {
  mode: RuntimePersistenceMode;
  propertyRepository: PropertyRepository;
  ownerRepository: OwnerRepository;
  checkDatabaseHealth: () => Promise<boolean>;
}

export function resolvePersistenceMode(
  env: NodeJS.ProcessEnv = process.env,
): RuntimePersistenceMode {
  const rawMode = (env.PROPCONNECT_PERSISTENCE_MODE ?? env.PERSISTENCE_MODE ?? '')
    .trim()
    .toLowerCase();

  if (rawMode === 'preview') {
    return 'preview';
  }
  if (rawMode === 'postgresql') {
    return 'postgresql';
  }
  if (rawMode.length > 0) {
    throw new Error(
      `Invalid PROPCONNECT_PERSISTENCE_MODE "${rawMode}". Expected "preview" or "postgresql".`,
    );
  }

  return env.DATABASE_URL && env.DATABASE_URL.trim().length > 0 ? 'postgresql' : 'preview';
}

export function buildPreviewRuntimeContext(): RuntimePersistenceContext {
  return {
    mode: 'preview',
    propertyRepository: propertyPreviewStore,
    ownerRepository: consultancyPreviewStore,
    checkDatabaseHealth: async () => false,
  };
}

export function buildPostgresRuntimeContext(
  pool: Pool,
  checkHealth?: () => Promise<boolean>,
): RuntimePersistenceContext {
  const defaultCheck = async () => {
    const client = await pool.connect();
    try {
      await client.query('SELECT 1');
      return true;
    } catch {
      return false;
    } finally {
      client.release();
    }
  };

  return {
    mode: 'postgresql',
    propertyRepository: new PgPropertyRepository(pool),
    ownerRepository: new PgOwnerRepository(pool),
    checkDatabaseHealth: checkHealth ?? defaultCheck,
  };
}

export async function initializeRuntimePersistence(options?: {
  env?: NodeJS.ProcessEnv;
  verifyConnection?: () => Promise<void>;
}): Promise<RuntimePersistenceContext> {
  const env = options?.env ?? process.env;
  const mode = resolvePersistenceMode(env);

  if (mode === 'preview') {
    return buildPreviewRuntimeContext();
  }

  if (!env.DATABASE_URL || !env.DATABASE_URL.trim()) {
    throw new Error(
      'PROPCONNECT_PERSISTENCE_MODE is set to "postgresql", but DATABASE_URL is missing. Configure DATABASE_URL in the project root .env file or switch to preview mode.',
    );
  }

  const { dbPool, verifyDatabaseConnection } = await import('../db/connection.ts');
  const verifier = options?.verifyConnection ?? verifyDatabaseConnection;
  await verifier();

  return buildPostgresRuntimeContext(dbPool, async () => {
    try {
      await verifier();
      return true;
    } catch {
      return false;
    }
  });
}
