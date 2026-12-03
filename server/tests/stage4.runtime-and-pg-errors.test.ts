import assert from 'node:assert/strict';
import http from 'node:http';
import test from 'node:test';
import express from 'express';
import { isValidUuid, resolveActorMetadata, toDbActorUuid } from '../db/actorMapping.ts';
import { mapPgErrorToAppError } from '../db/pgErrors.ts';
import { createHealthRouter } from '../routes/health.ts';
import {
  initializeRuntimePersistence,
  resolvePersistenceMode,
} from '../services/runtimePersistence.ts';

test('Stage 4 Task 3 — runtime persistence mode selection, actor UUID mapping, PostgreSQL error mapping, and health reporting', async () => {
  // 1. Mode resolution rules
  assert.equal(resolvePersistenceMode({}), 'preview');
  assert.equal(resolvePersistenceMode({ PROPCONNECT_PERSISTENCE_MODE: 'preview' }), 'preview');
  assert.equal(
    resolvePersistenceMode({
      PROPCONNECT_PERSISTENCE_MODE: 'preview',
      DATABASE_URL: 'postgresql://user:pass@localhost:5432/propconnect',
    }),
    'preview',
  );
  assert.equal(
    resolvePersistenceMode({ DATABASE_URL: 'postgresql://user:pass@localhost:5432/propconnect' }),
    'postgresql',
  );
  assert.equal(resolvePersistenceMode({ PROPCONNECT_PERSISTENCE_MODE: 'postgresql' }), 'postgresql');
  assert.throws(
    () => resolvePersistenceMode({ PROPCONNECT_PERSISTENCE_MODE: 'sqlite' }),
    /Invalid PROPCONNECT_PERSISTENCE_MODE/,
  );

  // Preview runtime initialization
  const previewCtx = await initializeRuntimePersistence({ env: {} });
  assert.equal(previewCtx.mode, 'preview');
  assert.equal(previewCtx.propertyRepository.getPersistenceMeta().databaseConnected, false);
  assert.equal(await previewCtx.checkDatabaseHealth(), false);

  // Explicit PostgreSQL mode without DATABASE_URL fails fast
  await assert.rejects(
    () => initializeRuntimePersistence({ env: { PROPCONNECT_PERSISTENCE_MODE: 'postgresql' } }),
    /DATABASE_URL is missing/,
  );

  // 2. Deterministic UUID mapping for preview actors
  const agentUuid1 = toDbActorUuid('usr-prev-agt-003');
  const agentUuid2 = toDbActorUuid('usr-prev-agt-003');
  assert.ok(agentUuid1);
  assert.equal(agentUuid1, agentUuid2);
  assert.equal(isValidUuid(agentUuid1), true);
  const resolvedAgent = resolveActorMetadata(agentUuid1);
  assert.equal(resolvedAgent.userId, 'usr-prev-agt-003');
  assert.equal(resolvedAgent.displayName, 'Priya Patil');

  const rawUuid = '11111111-1111-4111-8111-111111111001';
  assert.equal(toDbActorUuid(rawUuid), rawUuid);

  // 3. PostgreSQL error mapping
  assert.equal(
    mapPgErrorToAppError({ code: '23505', constraint: 'property_property_reference_key' }).errorCode,
    'ERR-004',
  );
  assert.equal(
    mapPgErrorToAppError({ code: '23505', constraint: 'owner_party_id_key' }).statusCode,
    409,
  );
  assert.equal(
    mapPgErrorToAppError({ code: '23505', constraint: 'uq_property_image_primary' }).errorCode,
    'ERR-007',
  );
  assert.equal(mapPgErrorToAppError({ code: '23514', constraint: 'ck_test' }).statusCode, 400);
  assert.equal(mapPgErrorToAppError({ code: '23503' }).errorCode, 'ERR-003');
  assert.equal(mapPgErrorToAppError({ code: '22001' }).statusCode, 400);
  assert.equal(mapPgErrorToAppError({ code: '40001' }).errorCode, 'ERR-007');
  assert.equal(mapPgErrorToAppError({ code: 'ECONNREFUSED' }).statusCode, 503);

  // 4. Health router reflects PostgreSQL status without leaking credentials
  let healthy = true;
  const healthApp = express();
  healthApp.use(
    '/api',
    createHealthRouter({
      persistenceMode: 'postgresql',
      checkDatabaseHealth: async () => healthy,
    }),
  );

  const server = http.createServer(healthApp);
  await new Promise<void>((resolve) => server.listen(0, '127.0.0.1', () => resolve()));
  const addr = server.address();
  assert.ok(addr && typeof addr !== 'string');
  const baseUrl = `http://127.0.0.1:${addr.port}`;

  try {
    const okRes = await fetch(`${baseUrl}/api/health`);
    assert.equal(okRes.status, 200);
    const okJson = (await okRes.json()) as {
      status: string;
      persistenceMode: string;
      database: { connected: boolean; status: string };
    };
    assert.equal(okJson.status, 'ok');
    assert.equal(okJson.persistenceMode, 'postgresql');
    assert.equal(okJson.database.connected, true);
    assert.equal(okJson.database.status, 'connected');

    healthy = false;
    const degradedRes = await fetch(`${baseUrl}/api/health`);
    assert.equal(degradedRes.status, 503);
    const degradedJson = (await degradedRes.json()) as {
      status: string;
      database: { connected: boolean; status: string };
    };
    assert.equal(degradedJson.status, 'degraded');
    assert.equal(degradedJson.database.connected, false);
  } finally {
    await new Promise<void>((resolve) => server.close(() => resolve()));
  }
});
