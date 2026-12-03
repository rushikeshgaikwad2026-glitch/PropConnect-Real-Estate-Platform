import 'dotenv/config';
import assert from 'node:assert/strict';
import crypto from 'node:crypto';
import fs from 'node:fs/promises';
import http from 'node:http';
import path from 'node:path';
import test from 'node:test';
import { Pool } from 'pg';
import { createApp } from '../app.ts';
import { mapPgErrorToAppError } from '../db/pgErrors.ts';
import { seedDemoData } from '../db/seedDemoData.ts';
import { PgOwnerRepository } from '../repositories/pgOwnerRepository.ts';
import { PgPropertyRepository } from '../repositories/pgPropertyRepository.ts';
import { buildPostgresRuntimeContext } from '../services/runtimePersistence.ts';

async function startPostgresTestApp(pool: Pool): Promise<{
  baseUrl: string;
  close: () => Promise<void>;
}> {
  const runtime = buildPostgresRuntimeContext(pool);
  const app = createApp(runtime);
  const server = http.createServer(app);
  await new Promise<void>((resolve) => server.listen(0, '127.0.0.1', () => resolve()));
  const addr = server.address();
  if (!addr || typeof addr === 'string') {
    throw new Error('Unexpected test server address');
  }
  return {
    baseUrl: `http://127.0.0.1:${addr.port}`,
    close: () => new Promise<void>((resolve) => server.close(() => resolve())),
  };
}

async function loginAs(
  baseUrl: string,
  roleCode: 'ADMINISTRATOR' | 'SALES_MANAGER' | 'REAL_ESTATE_AGENT' | 'OPERATIONS_COORDINATOR',
): Promise<string> {
  const res = await fetch(`${baseUrl}/api/auth/preview-session`, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({ roleCode }),
  });
  assert.equal(res.status, 200);
  const json = (await res.json()) as { token: string };
  assert.ok(json.token);
  return json.token;
}

test('Stage 4 Task 3 — PostgreSQL persistence integration (isolated schema)', async (t) => {
  const connectionString =
    process.env.TEST_DATABASE_URL?.trim() || process.env.DATABASE_URL?.trim() || '';

  if (!connectionString) {
    t.skip('PostgreSQL integration skipped: neither TEST_DATABASE_URL nor DATABASE_URL is configured.');
    return;
  }

  const adminPool = new Pool({
    connectionString,
    ssl: process.env.DB_SSL === 'true' ? { rejectUnauthorized: true } : false,
    connectionTimeoutMillis: 3000,
  });

  try {
    await adminPool.query('SELECT 1');
  } catch (err) {
    await adminPool.end();
    t.skip(
      `PostgreSQL integration skipped: unable to connect to configured database (${err instanceof Error ? err.message : 'connection failed'}).`,
    );
    return;
  }

  const schemaName = `propconnect_test_${Date.now()}_${crypto.randomBytes(3).toString('hex')}`;
  let isolatedPool: Pool | null = null;

  try {
    await adminPool.query(`CREATE SCHEMA "${schemaName}"`);

    isolatedPool = new Pool({
      connectionString,
      ssl: process.env.DB_SSL === 'true' ? { rejectUnauthorized: true } : false,
      options: `-c search_path=${schemaName},public`,
      max: 5,
    });

    const migrationsDir = path.resolve(import.meta.dirname, '../db/migrations');
    const sql1 = await fs.readFile(
      path.join(migrationsDir, '0001_stage2_property_management_proposal.sql'),
      'utf8',
    );
    const sql2 = await fs.readFile(
      path.join(migrationsDir, '0002_stage3_owner_management_proposal.sql'),
      'utf8',
    );

    await isolatedPool.query(sql1);
    await isolatedPool.query(sql2);

    // 1. Repeatable demo seeding (no duplicate inserts; skips when user data exists)
    const firstSeed = await seedDemoData(isolatedPool, { onlyIfEmpty: true });
    assert.equal(firstSeed.skipped, false);
    assert.equal(firstSeed.inserted.parties, 5);
    assert.equal(firstSeed.inserted.owners, 4);
    assert.equal(firstSeed.inserted.properties, 6);

    const secondSeed = await seedDemoData(isolatedPool, { onlyIfEmpty: false });
    assert.equal(secondSeed.inserted.parties, 0);
    assert.equal(secondSeed.inserted.owners, 0);
    assert.equal(secondSeed.inserted.properties, 0);

    const onlyEmptySkip = await seedDemoData(isolatedPool, { onlyIfEmpty: true });
    assert.equal(onlyEmptySkip.skipped, true);

    // 2. Start PostgreSQL-backed Express app
    let srv = await startPostgresTestApp(isolatedPool);

    let createdPropId = '';
    let createdOwnerId = '';
    let reusedOwnerId = '';
    let coAssocId = '';

    try {
      const managerToken = await loginAs(srv.baseUrl, 'SALES_MANAGER');
      const coordToken = await loginAs(srv.baseUrl, 'OPERATIONS_COORDINATOR');
      const agentToken = await loginAs(srv.baseUrl, 'REAL_ESTATE_AGENT');
      const adminToken = await loginAs(srv.baseUrl, 'ADMINISTRATOR');

      // Health endpoint reflects real PostgreSQL connection
      const healthRes = await fetch(`${srv.baseUrl}/api/health`);
      assert.equal(healthRes.status, 200);
      const healthJson = (await healthRes.json()) as {
        status: string;
        persistenceMode: string;
        database: { connected: boolean };
      };
      assert.equal(healthJson.status, 'ok');
      assert.equal(healthJson.persistenceMode, 'postgresql');
      assert.equal(healthJson.database.connected, true);

      // Invalid UUID lookup returns 404 ERR-006 cleanly (not 500 22P02)
      const invalidUuidProp = await fetch(`${srv.baseUrl}/api/properties/non-existent-id`, {
        headers: { Authorization: `Bearer ${managerToken}` },
      });
      assert.equal(invalidUuidProp.status, 404);

      // Property list & filtering
      const listRes = await fetch(
        `${srv.baseUrl}/api/properties?status=Available&listingType=Rent&locality=Wagholi&minPrice=20000&maxPrice=30000`,
        { headers: { Authorization: `Bearer ${managerToken}` } },
      );
      assert.equal(listRes.status, 200);
      const listJson = (await listRes.json()) as {
        meta: { persistenceMode: string; databaseConnected: boolean };
        items: Array<{ propertyReference: string }>;
      };
      assert.equal(listJson.meta.persistenceMode, 'postgresql');
      assert.equal(listJson.meta.databaseConnected, true);
      assert.equal(listJson.items[0]?.propertyReference, 'PRP-2027-0061');

      // Property create, read, update, concurrency conflict, status transition
      const propRef = `PRP-PG-${Date.now()}`;
      const createPropRes = await fetch(`${srv.baseUrl}/api/properties`, {
        method: 'POST',
        headers: {
          Authorization: `Bearer ${coordToken}`,
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({
          propertyReference: propRef,
          propertyTitle: '3 BHK Kharadi Riverside Persisted',
          propertyType: 'Apartment',
          listingType: 'Sale',
          addressLine1: 'Tower G, Flat 502',
          locality: 'Kharadi',
          city: 'Pune',
          state: 'Maharashtra',
          postalCode: '411014',
          builtUpArea: 1520,
          carpetArea: 1150,
          areaUnit: 'sq.ft',
          salePrice: 14500000,
          propertyStatus: 'Draft',
          ownerId: '11111111-1111-4111-8111-111111111001',
        }),
      });
      assert.equal(createPropRes.status, 201);
      const createdProp = (await createPropRes.json()) as {
        property: { propertyId: string; version: number; propertyStatus: string };
      };
      createdPropId = createdProp.property.propertyId;
      assert.equal(createdProp.property.version, 1);

      const updatePropRes = await fetch(`${srv.baseUrl}/api/properties/${createdPropId}`, {
        method: 'PUT',
        headers: {
          Authorization: `Bearer ${managerToken}`,
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({
          version: 1,
          propertyTitle: '3 BHK Kharadi Riverside Updated',
          propertyType: 'Apartment',
          listingType: 'Sale',
          addressLine1: 'Tower G, Flat 502',
          locality: 'Kharadi',
          city: 'Pune',
          state: 'Maharashtra',
          postalCode: '411014',
          salePrice: 14900000,
        }),
      });
      assert.equal(updatePropRes.status, 200);
      const updatedProp = (await updatePropRes.json()) as { property: { version: number } };
      assert.equal(updatedProp.property.version, 2);

      // Optimistic concurrency conflict (409 ERR-007)
      const stalePropRes = await fetch(`${srv.baseUrl}/api/properties/${createdPropId}`, {
        method: 'PUT',
        headers: {
          Authorization: `Bearer ${managerToken}`,
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({
          version: 1,
          propertyTitle: 'Stale Overwrite',
          propertyType: 'Apartment',
          listingType: 'Sale',
          addressLine1: 'Tower G, Flat 502',
          locality: 'Kharadi',
          city: 'Pune',
          state: 'Maharashtra',
          postalCode: '411014',
          salePrice: 14900000,
        }),
      });
      assert.equal(stalePropRes.status, 409);
      const stalePropJson = (await stalePropRes.json()) as { error: { code: string } };
      assert.equal(stalePropJson.error.code, 'ERR-007');

      // Property status change
      const statusPropRes = await fetch(`${srv.baseUrl}/api/properties/${createdPropId}/status`, {
        method: 'PATCH',
        headers: {
          Authorization: `Bearer ${coordToken}`,
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({
          newStatus: 'Available',
          reason: 'Ready for client walkthroughs',
          version: 2,
        }),
      });
      assert.equal(statusPropRes.status, 200);
      const statusPropJson = (await statusPropRes.json()) as {
        property: { propertyStatus: string; version: number };
      };
      assert.equal(statusPropJson.property.propertyStatus, 'Available');
      assert.equal(statusPropJson.property.version, 3);

      // Property image metadata (storageStatus pending-object-storage, previewDataUrl null)
      const addImgRes = await fetch(`${srv.baseUrl}/api/properties/${createdPropId}/images`, {
        method: 'POST',
        headers: {
          Authorization: `Bearer ${coordToken}`,
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({
          fileName: 'facade.jpg',
          mimeType: 'image/jpeg',
          fileSizeBytes: 120000,
          previewDataUrl: 'data:image/jpeg;base64,/9j/4AAQSkZJRg==',
        }),
      });
      assert.equal(addImgRes.status, 201);
      const addImgJson = (await addImgRes.json()) as {
        images: Array<{ previewDataUrl: string | null; storageStatus: string; isPrimary: boolean }>;
      };
      assert.equal(addImgJson.images.length, 1);
      assert.equal(addImgJson.images[0].isPrimary, true);
      assert.equal(addImgJson.images[0].previewDataUrl, null);
      assert.equal(addImgJson.images[0].storageStatus, 'pending-object-storage');

      // Duplicate Party detection + Party reuse (no duplicate Party inserted)
      const dupCheckRes = await fetch(
        `${srv.baseUrl}/api/owners/duplicates/check?primaryPhone=${encodeURIComponent('+91 98230 00105')}`,
        { headers: { Authorization: `Bearer ${managerToken}` } },
      );
      assert.equal(dupCheckRes.status, 200);
      const dupCandidates = (await dupCheckRes.json()) as {
        candidates: Array<{ partyId: string; existingOwnerId: string | null }>;
      };
      assert.ok(
        dupCandidates.candidates.some(
          (c) => c.partyId === '22222222-2222-4222-8222-222222222005' && c.existingOwnerId === null,
        ),
      );

      const reusePartyRes = await fetch(`${srv.baseUrl}/api/owners`, {
        method: 'POST',
        headers: {
          Authorization: `Bearer ${managerToken}`,
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({
          existingPartyId: '22222222-2222-4222-8222-222222222005',
          ownerType: 'Individual',
          partyType: 'Individual',
          ownerStatus: 'Active',
          firstName: 'Vikramaditya',
          lastName: 'Patwardhan',
          displayName: 'Vikramaditya Patwardhan (Demo Party)',
          primaryPhone: '+91 98230 00105',
          primaryEmail: 'vikramaditya.party.demo@example.invalid',
          locality: 'Ghorpadi',
          city: 'Pune',
        }),
      });
      assert.equal(reusePartyRes.status, 201);
      const reusedJson = (await reusePartyRes.json()) as {
        owner: { ownerId: string; partyId: string };
      };
      reusedOwnerId = reusedJson.owner.ownerId;
      assert.equal(reusedJson.owner.partyId, '22222222-2222-4222-8222-222222222005');

      const partyCountRes = await isolatedPool.query<{ cnt: string }>(
        `SELECT COUNT(*)::text AS cnt FROM party WHERE party_id = $1`,
        ['22222222-2222-4222-8222-222222222005'],
      );
      assert.equal(Number(partyCountRes.rows[0].cnt), 1);

      // Owner create, Agent self-edit, Manager edit, and concurrency conflict
      const agentCreateRes = await fetch(`${srv.baseUrl}/api/owners`, {
        method: 'POST',
        headers: {
          Authorization: `Bearer ${agentToken}`,
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({
          ownerType: 'Individual',
          partyType: 'Individual',
          ownerStatus: 'Active',
          firstName: 'Aarav',
          lastName: 'Gokhale',
          primaryPhone: '+91 98230 55443',
          locality: 'Kharadi',
          city: 'Pune',
        }),
      });
      assert.equal(agentCreateRes.status, 201);
      const agentOwner = (await agentCreateRes.json()) as {
        owner: { ownerId: string; version: number };
        canEdit: boolean;
      };
      createdOwnerId = agentOwner.owner.ownerId;
      assert.equal(agentOwner.canEdit, true);

      const agentEditRes = await fetch(`${srv.baseUrl}/api/owners/${createdOwnerId}`, {
        method: 'PATCH',
        headers: {
          Authorization: `Bearer ${agentToken}`,
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({
          version: 1,
          ownerType: 'Individual',
          partyType: 'Individual',
          firstName: 'Aarav',
          lastName: 'Gokhale',
          primaryPhone: '+91 98230 55444',
          locality: 'Kharadi',
          city: 'Pune',
        }),
      });
      assert.equal(agentEditRes.status, 200);

      const staleOwnerRes = await fetch(`${srv.baseUrl}/api/owners/${createdOwnerId}`, {
        method: 'PATCH',
        headers: {
          Authorization: `Bearer ${managerToken}`,
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({
          version: 1,
          ownerType: 'Individual',
          partyType: 'Individual',
          firstName: 'Aarav',
          lastName: 'Gokhale',
          primaryPhone: '+91 98230 55444',
        }),
      });
      assert.equal(staleOwnerRes.status, 409);

      // Admin masking check
      const adminOwnerRes = await fetch(`${srv.baseUrl}/api/owners/${createdOwnerId}`, {
        headers: { Authorization: `Bearer ${adminToken}` },
      });
      assert.equal(adminOwnerRes.status, 200);
      const adminOwnerJson = (await adminOwnerRes.json()) as {
        contactMasked: boolean;
        party: { primaryPhone: string };
      };
      assert.equal(adminOwnerJson.contactMasked, true);
      assert.ok(adminOwnerJson.party.primaryPhone.includes('•'));

      // Property-Owner association + ending association preserves Historical record
      const assocRes = await fetch(`${srv.baseUrl}/api/properties/${createdPropId}/owners`, {
        method: 'POST',
        headers: {
          Authorization: `Bearer ${coordToken}`,
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({
          ownerId: reusedOwnerId,
          associationType: 'Co-Owner',
          effectiveFrom: '2027-03-01',
          ownershipShare: 30,
          isPrimaryContact: false,
        }),
      });
      assert.equal(assocRes.status, 201);
      const assocJson = (await assocRes.json()) as {
        currentOwners: Array<{ ownerPropertyId: string; ownerId: string }>;
      };
      const coOwnerRow = assocJson.currentOwners.find((o) => o.ownerId === reusedOwnerId);
      assert.ok(coOwnerRow);
      coAssocId = coOwnerRow.ownerPropertyId;

      const endAssocRes = await fetch(
        `${srv.baseUrl}/api/properties/${createdPropId}/owners/${coAssocId}`,
        {
          method: 'PATCH',
          headers: {
            Authorization: `Bearer ${coordToken}`,
            'Content-Type': 'application/json',
          },
          body: JSON.stringify({ action: 'end', effectiveTo: '2027-03-15' }),
        },
      );
      assert.equal(endAssocRes.status, 200);

      // Transaction rollback check: invalid listing pricing / constraint failure inside transaction leaves no orphaned party/property
      const partyBeforeCount = Number(
        (await isolatedPool.query<{ cnt: string }>('SELECT COUNT(*)::text AS cnt FROM party')).rows[0].cnt,
      );
      const pgOwnerRepo = new PgOwnerRepository(isolatedPool);
      const pgPropRepo = new PgPropertyRepository(isolatedPool);

      // Force DB constraint error inside createOwner (e.g., postalCode > 20 chars triggers 22001 rollback)
      await assert.rejects(
        () =>
          pgOwnerRepo.createOwner(
            {
              partyType: 'Individual',
              ownerType: 'Individual',
              ownerStatus: 'Active',
              firstName: 'Rollback',
              lastName: 'Tester',
              displayName: 'Rollback Tester',
              primaryPhone: '+91 98230 11223',
              postalCode: 'X'.repeat(40),
            },
            {
              userId: 'usr-prev-mgr-002',
              displayName: 'Rohan Kulkarni',
              roleCode: 'SALES_MANAGER',
              roleName: 'Sales Manager',
            },
          ),
        (err: unknown) => (err as { errorCode?: string }).errorCode === 'ERR-003',
      );

      const partyAfterCount = Number(
        (await isolatedPool.query<{ cnt: string }>('SELECT COUNT(*)::text AS cnt FROM party')).rows[0].cnt,
      );
      assert.equal(partyAfterCount, partyBeforeCount);

      // Direct DB check constraint violation maps cleanly via mapPgErrorToAppError
      await assert.rejects(
        async () => {
          try {
            await isolatedPool!.query(
              `INSERT INTO property (
                property_reference, property_title, property_type, listing_type,
                address_line_1, locality, city, state, postal_code, sale_price
              ) VALUES ('PRP-BAD-CHK', 'Bad Check', 'Apartment', 'Sale', 'Addr', 'Loc', 'Pune', 'MH', '411014', NULL)`,
            );
          } catch (err) {
            throw mapPgErrorToAppError(err, 'constraint test');
          }
        },
        (err: unknown) =>
          (err as { statusCode?: number; errorCode?: string }).statusCode === 400 &&
          (err as { errorCode?: string }).errorCode === 'ERR-003',
      );
      void pgPropRepo;
    } finally {
      await srv.close();
    }

    // 3. Persistence after repository & Express application restart
    srv = await startPostgresTestApp(isolatedPool);
    try {
      const managerToken = await loginAs(srv.baseUrl, 'SALES_MANAGER');

      const reloadedPropRes = await fetch(`${srv.baseUrl}/api/properties/${createdPropId}`, {
        headers: { Authorization: `Bearer ${managerToken}` },
      });
      assert.equal(reloadedPropRes.status, 200);
      const reloadedProp = (await reloadedPropRes.json()) as {
        property: { propertyTitle: string; propertyStatus: string; version: number };
        ownerHistory: Array<{ ownerPropertyId: string; associationStatus: string; effectiveTo: string | null }>;
        images: Array<{ fileName: string; storageStatus: string }>;
      };
      assert.equal(reloadedProp.property.propertyTitle, '3 BHK Kharadi Riverside Updated');
      assert.equal(reloadedProp.property.propertyStatus, 'Available');
      assert.equal(reloadedProp.property.version, 3);
      assert.equal(reloadedProp.images.length, 1);
      const histItem = reloadedProp.ownerHistory.find((h) => h.ownerPropertyId === coAssocId);
      assert.equal(histItem?.associationStatus, 'Historical');
      assert.equal(histItem?.effectiveTo, '2027-03-15');

      const reloadedOwnerRes = await fetch(`${srv.baseUrl}/api/owners/${createdOwnerId}`, {
        headers: { Authorization: `Bearer ${managerToken}` },
      });
      assert.equal(reloadedOwnerRes.status, 200);
      const reloadedOwner = (await reloadedOwnerRes.json()) as {
        owner: { version: number };
        party: { primaryPhone: string };
      };
      assert.equal(reloadedOwner.owner.version, 2);
      assert.equal(reloadedOwner.party.primaryPhone, '+91 98230 55444');
    } finally {
      await srv.close();
    }
  } finally {
    if (isolatedPool) {
      await isolatedPool.end();
    }
    await adminPool.query(`DROP SCHEMA IF EXISTS "${schemaName}" CASCADE`);
    await adminPool.end();
  }
});
