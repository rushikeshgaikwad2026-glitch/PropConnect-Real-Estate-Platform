import assert from 'node:assert/strict';
import http from 'node:http';
import test from 'node:test';
import { createApp } from '../app.ts';

async function startTestServer(): Promise<{
  baseUrl: string;
  close: () => Promise<void>;
}> {
  const app = createApp();
  const server = http.createServer(app);
  await new Promise<void>((resolve) => {
    server.listen(0, '127.0.0.1', () => resolve());
  });
  const addr = server.address();
  if (!addr || typeof addr === 'string') {
    throw new Error('Unexpected server address');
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

test('Stage 3 Owner & Seller Management — Party reuse, duplicate detection, RBAC, contact masking, ownership history, and Property integration', async () => {
  const srv = await startTestServer();
  try {
    const managerToken = await loginAs(srv.baseUrl, 'SALES_MANAGER');
    const coordToken = await loginAs(srv.baseUrl, 'OPERATIONS_COORDINATOR');
    const agentToken = await loginAs(srv.baseUrl, 'REAL_ESTATE_AGENT');
    const adminToken = await loginAs(srv.baseUrl, 'ADMINISTRATOR');

    // 1. Unauthenticated requests return 401 ERR-001
    const unauthRes = await fetch(`${srv.baseUrl}/api/owners`);
    assert.equal(unauthRes.status, 401);

    // 2. Owner list, search, multi-filters, and pagination
    const listRes = await fetch(`${srv.baseUrl}/api/owners?page=1&pageSize=2`, {
      headers: { Authorization: `Bearer ${managerToken}` },
    });
    assert.equal(listRes.status, 200);
    const listJson = (await listRes.json()) as {
      meta: { persistenceMode: string; databaseConnected: boolean };
      items: Array<{ ownerId: string; ownerReference: string; displayName: string }>;
      pagination: { page: number; pageSize: number; totalItems: number; totalPages: number };
    };
    assert.equal(listJson.meta.persistenceMode, 'preview-non-persistent');
    assert.equal(listJson.meta.databaseConnected, false);
    assert.equal(listJson.items.length, 2);
    assert.ok(listJson.pagination.totalItems >= 4);

    // Search by linked Property Reference (PRP-2027-0084)
    const searchByProp = await fetch(`${srv.baseUrl}/api/owners?search=PRP-2027-0084`, {
      headers: { Authorization: `Bearer ${coordToken}` },
    });
    assert.equal(searchByProp.status, 200);
    const searchByPropJson = (await searchByProp.json()) as {
      items: Array<{ ownerReference: string }>;
    };
    assert.ok(searchByPropJson.items.some((o) => o.ownerReference === 'OWN-DEMO-001'));

    // Combined filter: Inactive + Without Active Properties
    const inactiveFilter = await fetch(
      `${srv.baseUrl}/api/owners?status=Inactive&propertyAssociation=WITHOUT_ACTIVE`,
      { headers: { Authorization: `Bearer ${managerToken}` } },
    );
    assert.equal(inactiveFilter.status, 200);
    const inactiveJson = (await inactiveFilter.json()) as {
      items: Array<{ ownerReference: string; ownerStatus: string; activePropertyCount: number }>;
    };
    assert.equal(inactiveJson.items.length, 1);
    assert.equal(inactiveJson.items[0].ownerReference, 'OWN-DEMO-004');
    assert.equal(inactiveJson.items[0].activePropertyCount, 0);

    // 3. System Administrator oversight RBAC: masked contacts on read + 403 on mutations
    const adminListRes = await fetch(`${srv.baseUrl}/api/owners`, {
      headers: { Authorization: `Bearer ${adminToken}` },
    });
    assert.equal(adminListRes.status, 200);
    const adminListJson = (await adminListRes.json()) as {
      accessNotice: string | null;
      items: Array<{
        ownerId: string;
        primaryPhone: string | null;
        primaryEmail: string | null;
        contactMasked: boolean;
        canEdit: boolean;
      }>;
    };
    assert.ok(adminListJson.accessNotice);
    assert.ok(adminListJson.items[0].contactMasked);
    assert.ok(adminListJson.items[0].primaryPhone?.includes('•'));
    assert.equal(adminListJson.items[0].canEdit, false);

    const adminCreateAttempt = await fetch(`${srv.baseUrl}/api/owners`, {
      method: 'POST',
      headers: {
        Authorization: `Bearer ${adminToken}`,
        'Content-Type': 'application/json',
      },
      body: JSON.stringify({
        ownerType: 'Individual',
        partyType: 'Individual',
        firstName: 'Blocked',
        lastName: 'Admin',
        primaryPhone: '+91 98230 88888',
      }),
    });
    assert.equal(adminCreateAttempt.status, 403);

    // 4. Validation errors on create (400 ERR-003 with fieldErrors)
    const invalidCreateRes = await fetch(`${srv.baseUrl}/api/owners`, {
      method: 'POST',
      headers: {
        Authorization: `Bearer ${managerToken}`,
        'Content-Type': 'application/json',
      },
      body: JSON.stringify({
        ownerType: 'Individual',
        partyType: 'Individual',
        firstName: '',
        lastName: '',
        primaryPhone: '123',
        primaryEmail: 'not-an-email',
      }),
    });
    assert.equal(invalidCreateRes.status, 400);
    const invalidJson = (await invalidCreateRes.json()) as {
      error: { code: string; details: { fieldErrors: Record<string, string> } };
    };
    assert.equal(invalidJson.error.code, 'ERR-003');
    assert.ok(invalidJson.error.details.fieldErrors.firstName);
    assert.ok(invalidJson.error.details.fieldErrors.primaryPhone);
    assert.ok(invalidJson.error.details.fieldErrors.primaryEmail);

    // 5. Duplicate Party detection on matching phone/email of seeded Customer Party
    const dupCheckRes = await fetch(`${srv.baseUrl}/api/owners`, {
      method: 'POST',
      headers: {
        Authorization: `Bearer ${managerToken}`,
        'Content-Type': 'application/json',
      },
      body: JSON.stringify({
        ownerType: 'Individual',
        partyType: 'Individual',
        firstName: 'Vikramaditya',
        lastName: 'Patwardhan',
        primaryPhone: '+91 98230 00105',
        primaryEmail: 'vikramaditya.party.demo@example.invalid',
      }),
    });
    assert.equal(dupCheckRes.status, 409);
    const dupJson = (await dupCheckRes.json()) as {
      error: {
        code: string;
        details: { potentialMatches: Array<{ partyId: string; existingOwnerId: string | null }> };
      };
    };
    assert.equal(dupJson.error.code, 'ERR-004');
    const matchedParty = dupJson.error.details.potentialMatches.find(
      (m) => m.partyId === '22222222-2222-4222-8222-222222222005',
    );
    assert.ok(matchedParty);
    assert.equal(matchedParty.existingOwnerId, null);

    // 6. Reuse existing Party (DMD-001 Scenario 3: Customer -> also Owner without duplicate Party)
    const reuseRes = await fetch(`${srv.baseUrl}/api/owners`, {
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
        source: 'Existing Customer',
      }),
    });
    assert.equal(reuseRes.status, 201);
    const reusedOwner = (await reuseRes.json()) as {
      owner: { ownerId: string; partyId: string; ownerReference: string; version: number };
      party: { partyId: string; existingRoles?: string[] };
    };
    assert.equal(reusedOwner.party.partyId, '22222222-2222-4222-8222-222222222005');
    assert.ok(reusedOwner.party.existingRoles?.some((r) => r.includes('Customer')));
    assert.ok(reusedOwner.party.existingRoles?.includes('Owner'));

    // Duplicate Owner role on same Party blocked (DMD-BR-005)
    const dupRoleRes = await fetch(`${srv.baseUrl}/api/owners`, {
      method: 'POST',
      headers: {
        Authorization: `Bearer ${managerToken}`,
        'Content-Type': 'application/json',
      },
      body: JSON.stringify({
        existingPartyId: '22222222-2222-4222-8222-222222222005',
        ownerType: 'Individual',
        partyType: 'Individual',
        firstName: 'Vikramaditya',
        lastName: 'Patwardhan',
        primaryPhone: '+91 98230 00199',
      }),
    });
    assert.equal(dupRoleRes.status, 409);

    // 7. Agent RBAC: Agent can create an owner and edit their own created owner, but NOT seeded/other owners
    const agentCreateRes = await fetch(`${srv.baseUrl}/api/owners`, {
      method: 'POST',
      headers: {
        Authorization: `Bearer ${agentToken}`,
        'Content-Type': 'application/json',
      },
      body: JSON.stringify({
        ownerType: 'Organization',
        partyType: 'Organization',
        organizationName: 'Kharadi Crest Developers LLP (Demo)',
        contactPersonName: 'Nitin Bhosale',
        primaryPhone: '+91 98230 77711',
        primaryEmail: 'crest.demo@example.invalid',
        locality: 'Kharadi',
        city: 'Pune',
      }),
    });
    assert.equal(agentCreateRes.status, 201);
    const agentOwner = (await agentCreateRes.json()) as {
      owner: { ownerId: string; partyId: string; ownerReference: string; version: number };
      canEdit: boolean;
      canChangeStatus: boolean;
    };
    assert.equal(agentOwner.canEdit, true);
    assert.equal(agentOwner.canChangeStatus, false);

    // Agent CAN edit own owner
    const agentSelfEdit = await fetch(`${srv.baseUrl}/api/owners/${agentOwner.owner.ownerId}`, {
      method: 'PATCH',
      headers: {
        Authorization: `Bearer ${agentToken}`,
        'Content-Type': 'application/json',
      },
      body: JSON.stringify({
        version: agentOwner.owner.version,
        ownerType: 'Organization',
        partyType: 'Organization',
        organizationName: 'Kharadi Crest Developers LLP (Demo)',
        contactPersonName: 'Nitin Bhosale (Updated)',
        primaryPhone: '+91 98230 77712',
        primaryEmail: 'crest.demo@example.invalid',
        locality: 'Kharadi',
        city: 'Pune',
      }),
    });
    assert.equal(agentSelfEdit.status, 200);

    // Agent CANNOT edit another staff member's owner (OWN-DEMO-001)
    const agentDeniedOtherEdit = await fetch(
      `${srv.baseUrl}/api/owners/11111111-1111-4111-8111-111111111001`,
      {
        method: 'PATCH',
        headers: {
          Authorization: `Bearer ${agentToken}`,
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({
          version: 1,
          ownerType: 'Individual',
          partyType: 'Individual',
          firstName: 'Tamper',
          lastName: 'Attempt',
          primaryPhone: '+91 98230 00101',
        }),
      },
    );
    assert.equal(agentDeniedOtherEdit.status, 403);

    // Agent CANNOT deactivate owners
    const agentDeniedStatus = await fetch(
      `${srv.baseUrl}/api/owners/${agentOwner.owner.ownerId}/status`,
      {
        method: 'PATCH',
        headers: {
          Authorization: `Bearer ${agentToken}`,
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({ newStatus: 'Inactive', reason: 'Agent test', version: 2 }),
      },
    );
    assert.equal(agentDeniedStatus.status, 403);

    // 8. Immutable identifier protection + optimistic concurrency + shared Party update preserving history
    const immutableErr = await fetch(
      `${srv.baseUrl}/api/owners/11111111-1111-4111-8111-111111111001`,
      {
        method: 'PATCH',
        headers: {
          Authorization: `Bearer ${managerToken}`,
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({
          ownerReference: 'OWN-FAKE-999',
          version: 1,
          ownerType: 'Individual',
          partyType: 'Individual',
          firstName: 'Raghavendra',
          lastName: 'Kulkarni',
          primaryPhone: '+91 98230 00101',
        }),
      },
    );
    assert.equal(immutableErr.status, 400);

    const staleVersionErr = await fetch(
      `${srv.baseUrl}/api/owners/11111111-1111-4111-8111-111111111001`,
      {
        method: 'PATCH',
        headers: {
          Authorization: `Bearer ${managerToken}`,
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({
          version: 99,
          ownerType: 'Individual',
          partyType: 'Individual',
          firstName: 'Raghavendra',
          lastName: 'Kulkarni',
          primaryPhone: '+91 98230 00101',
        }),
      },
    );
    assert.equal(staleVersionErr.status, 409);

    // Valid manager edit updates shared Party without duplicating Party or losing associations
    const validUpdate = await fetch(
      `${srv.baseUrl}/api/owners/11111111-1111-4111-8111-111111111001`,
      {
        method: 'PATCH',
        headers: {
          Authorization: `Bearer ${managerToken}`,
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({
          version: 1,
          ownerType: 'Individual',
          partyType: 'Individual',
          firstName: 'Raghavendra',
          middleName: 'Vasant',
          lastName: 'Kulkarni',
          displayName: 'Raghavendra Kulkarni (Demo Owner)',
          primaryPhone: '+91 98230 00188',
          primaryEmail: 'raghavendra.demo@example.invalid',
          locality: 'Kharadi',
          city: 'Pune',
        }),
      },
    );
    assert.equal(validUpdate.status, 200);
    const validUpdatedJson = (await validUpdate.json()) as {
      owner: { partyId: string; version: number };
      currentProperties: Array<{ propertyReference: string }>;
    };
    assert.equal(validUpdatedJson.owner.partyId, '22222222-2222-4222-8222-222222222001');
    assert.equal(validUpdatedJson.owner.version, 2);
    assert.ok(validUpdatedJson.currentProperties.length >= 2);

    // 9. Property <-> Owner Association, Primary Reassignment, Ending Association & Stage 2 sync
    const propId = '33333333-3333-4333-8333-333333333001'; // PRP-2027-0084

    // Reject associating Inactive owner (OWN-DEMO-004)
    const inactiveAssocAttempt = await fetch(`${srv.baseUrl}/api/properties/${propId}/owners`, {
      method: 'POST',
      headers: {
        Authorization: `Bearer ${coordToken}`,
        'Content-Type': 'application/json',
      },
      body: JSON.stringify({
        ownerId: '11111111-1111-4111-8111-111111111004',
        associationType: 'Co-Owner',
        effectiveFrom: '2027-03-01',
      }),
    });
    assert.equal(inactiveAssocAttempt.status, 400);

    // Add Co-Owner association for newly created reusedOwner
    const coOwnerRes = await fetch(`${srv.baseUrl}/api/properties/${propId}/owners`, {
      method: 'POST',
      headers: {
        Authorization: `Bearer ${coordToken}`,
        'Content-Type': 'application/json',
      },
      body: JSON.stringify({
        ownerId: reusedOwner.owner.ownerId,
        associationType: 'Co-Owner',
        effectiveFrom: '2027-03-01',
        ownershipShare: 25,
        isPrimaryContact: false,
      }),
    });
    assert.equal(coOwnerRes.status, 201);
    const coOwnerJson = (await coOwnerRes.json()) as {
      currentOwners: Array<{ ownerPropertyId: string; ownerId: string; associationType: string }>;
    };
    const coAssoc = coOwnerJson.currentOwners.find(
      (o) => o.ownerId === reusedOwner.owner.ownerId,
    );
    assert.ok(coAssoc);

    // Reject ending association with effectiveTo earlier than effectiveFrom
    const badEndDateRes = await fetch(
      `${srv.baseUrl}/api/properties/${propId}/owners/${coAssoc.ownerPropertyId}`,
      {
        method: 'PATCH',
        headers: {
          Authorization: `Bearer ${coordToken}`,
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({ action: 'end', effectiveTo: '2026-01-01' }),
      },
    );
    assert.equal(badEndDateRes.status, 400);

    // End Co-Owner association -> moves to Historical without deletion
    const goodEndRes = await fetch(
      `${srv.baseUrl}/api/properties/${propId}/owners/${coAssoc.ownerPropertyId}`,
      {
        method: 'PATCH',
        headers: {
          Authorization: `Bearer ${coordToken}`,
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({ action: 'end', effectiveTo: '2027-03-10' }),
      },
    );
    assert.equal(goodEndRes.status, 200);
    const endedJson = (await goodEndRes.json()) as {
      currentOwners: Array<{ ownerPropertyId: string }>;
      history: Array<{
        ownerPropertyId: string;
        associationStatus: string;
        effectiveTo: string | null;
      }>;
    };
    assert.ok(!endedJson.currentOwners.some((o) => o.ownerPropertyId === coAssoc.ownerPropertyId));
    const histRow = endedJson.history.find((h) => h.ownerPropertyId === coAssoc.ownerPropertyId);
    assert.equal(histRow?.associationStatus, 'Historical');
    assert.equal(histRow?.effectiveTo, '2027-03-10');

    // Stage 2 Property Details reflects updated shared Party phone & preserved ownership history!
    const propDetailRes = await fetch(`${srv.baseUrl}/api/properties/${propId}`, {
      headers: { Authorization: `Bearer ${managerToken}` },
    });
    assert.equal(propDetailRes.status, 200);
    const propDetailJson = (await propDetailRes.json()) as {
      currentOwner: { ownerPhone: string | null };
      ownerHistory: Array<{ ownerPropertyId: string; associationStatus: string }>;
    };
    assert.equal(propDetailJson.currentOwner.ownerPhone, '+91 98230 00188');
    assert.ok(
      propDetailJson.ownerHistory.some(
        (h) => h.ownerPropertyId === coAssoc.ownerPropertyId && h.associationStatus === 'Historical',
      ),
    );

    // 10. Deactivating an owner retains existing associations & does not deactivate linked properties
    const deactivateRes = await fetch(
      `${srv.baseUrl}/api/owners/${reusedOwner.owner.ownerId}/status`,
      {
        method: 'PATCH',
        headers: {
          Authorization: `Bearer ${managerToken}`,
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({
          newStatus: 'Inactive',
          reason: 'Mandate concluded cleanly',
          version: reusedOwner.owner.version,
        }),
      },
    );
    assert.equal(deactivateRes.status, 200);
    const deactivatedJson = (await deactivateRes.json()) as {
      owner: { ownerStatus: string };
      ownershipHistory: Array<{ ownerPropertyId: string }>;
    };
    assert.equal(deactivatedJson.owner.ownerStatus, 'Inactive');
    assert.ok(deactivatedJson.ownershipHistory.length >= 1);
  } finally {
    await srv.close();
  }
});
