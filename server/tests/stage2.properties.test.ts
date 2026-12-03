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

test('Stage 2 Property Management — list, search, filter, pagination, validation, RBAC, lifecycle, concurrency, and images', async () => {
  const srv = await startTestServer();
  try {
    const managerToken = await loginAs(srv.baseUrl, 'SALES_MANAGER');
    const coordToken = await loginAs(srv.baseUrl, 'OPERATIONS_COORDINATOR');
    const agentToken = await loginAs(srv.baseUrl, 'REAL_ESTATE_AGENT');
    const adminToken = await loginAs(srv.baseUrl, 'ADMINISTRATOR');

    // Unauthenticated access rejected
    const unauthRes = await fetch(`${srv.baseUrl}/api/properties`);
    assert.equal(unauthRes.status, 401);

    // 1. Property list + explicit non-persistent meta notice
    const listRes = await fetch(`${srv.baseUrl}/api/properties?page=1&pageSize=2`, {
      headers: { Authorization: `Bearer ${managerToken}` },
    });
    assert.equal(listRes.status, 200);
    const listJson = (await listRes.json()) as {
      meta: { persistenceMode: string; databaseConnected: boolean };
      items: Array<{ propertyId: string; propertyReference: string }>;
      pagination: { page: number; pageSize: number; totalItems: number; totalPages: number };
    };
    assert.equal(listJson.meta.persistenceMode, 'preview-non-persistent');
    assert.equal(listJson.meta.databaseConnected, false);
    assert.equal(listJson.items.length, 2);
    assert.ok(listJson.pagination.totalPages >= 3);

    // 2. Search & combined filters
    const searchRes = await fetch(`${srv.baseUrl}/api/properties?search=Eon+Waterfront`, {
      headers: { Authorization: `Bearer ${agentToken}` },
    });
    assert.equal(searchRes.status, 200);
    const searchJson = (await searchRes.json()) as {
      items: Array<{ propertyReference: string; locality: string }>;
    };
    assert.ok(searchJson.items.some((p) => p.propertyReference === 'PRP-2027-0084'));

    const combinedRes = await fetch(
      `${srv.baseUrl}/api/properties?status=Available&listingType=Rent&locality=Wagholi&minPrice=20000&maxPrice=30000`,
      { headers: { Authorization: `Bearer ${managerToken}` } },
    );
    assert.equal(combinedRes.status, 200);
    const combinedJson = (await combinedRes.json()) as {
      items: Array<{ propertyReference: string; listingType: string; locality: string }>;
    };
    assert.equal(combinedJson.items.length, 1);
    assert.equal(combinedJson.items[0].propertyReference, 'PRP-2027-0061');

    // 3. Owner lookup & empty owner directory guidance
    const ownersRes = await fetch(`${srv.baseUrl}/api/properties/owners/lookup`, {
      headers: { Authorization: `Bearer ${coordToken}` },
    });
    assert.equal(ownersRes.status, 200);
    const ownersJson = (await ownersRes.json()) as {
      owners: Array<{ ownerId: string; ownerReference: string }>;
      emptyGuidance: string | null;
    };
    assert.ok(ownersJson.owners.length >= 2);
    assert.equal(ownersJson.emptyGuidance, null);

    const emptyOwnersRes = await fetch(
      `${srv.baseUrl}/api/properties/owners/lookup?ownerDirectory=empty`,
      { headers: { Authorization: `Bearer ${coordToken}` } },
    );
    assert.equal(emptyOwnersRes.status, 200);
    const emptyOwnersJson = (await emptyOwnersRes.json()) as {
      owners: unknown[];
      emptyGuidance: string | null;
    };
    assert.equal(emptyOwnersJson.owners.length, 0);
    assert.ok(emptyOwnersJson.emptyGuidance?.includes('owner profile must be registered'));

    // 4. Unauthorized role restrictions (Agent & Administrator blocked on mutations)
    for (const restrictedToken of [agentToken, adminToken]) {
      const deniedCreate = await fetch(`${srv.baseUrl}/api/properties`, {
        method: 'POST',
        headers: {
          Authorization: `Bearer ${restrictedToken}`,
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({ propertyTitle: 'Unauthorized Attempt' }),
      });
      assert.equal(deniedCreate.status, 403);
    }

    // 5. Validation failures: conditional Sale vs Rent, negative price, floor > totalFloors
    const invalidRes = await fetch(`${srv.baseUrl}/api/properties`, {
      method: 'POST',
      headers: {
        Authorization: `Bearer ${coordToken}`,
        'Content-Type': 'application/json',
      },
      body: JSON.stringify({
        propertyTitle: 'Invalid Test Unit',
        propertyType: 'Apartment',
        listingType: 'Sale',
        addressLine1: 'Tower 1',
        locality: 'Kharadi',
        city: 'Pune',
        state: 'Maharashtra',
        postalCode: '411014',
        salePrice: -100,
        monthlyRent: 25000,
        floorNumber: 15,
        totalFloors: 10,
        builtUpArea: 900,
        carpetArea: 1100,
        areaUnit: 'sq.ft',
        ownerId: '00000000-0000-0000-0000-000000000000',
      }),
    });
    assert.equal(invalidRes.status, 400);
    const invalidJson = (await invalidRes.json()) as {
      error: { code: string; details?: { fieldErrors?: Record<string, string> } };
    };
    assert.equal(invalidJson.error.code, 'ERR-003');
    assert.ok(invalidJson.error.details?.fieldErrors?.salePrice);
    assert.ok(invalidJson.error.details?.fieldErrors?.monthlyRent);
    assert.ok(invalidJson.error.details?.fieldErrors?.floorNumber);
    assert.ok(invalidJson.error.details?.fieldErrors?.carpetArea);

    // Non-existent owner rejected
    const badOwnerRes = await fetch(`${srv.baseUrl}/api/properties`, {
      method: 'POST',
      headers: {
        Authorization: `Bearer ${coordToken}`,
        'Content-Type': 'application/json',
      },
      body: JSON.stringify({
        propertyTitle: 'Valid Fields Bad Owner',
        propertyType: 'Flat',
        listingType: 'Rent',
        addressLine1: 'Wing A, Flat 201',
        locality: 'Kharadi',
        city: 'Pune',
        state: 'Maharashtra',
        postalCode: '411014',
        monthlyRent: 32000,
        ownerId: '99999999-9999-4999-8999-999999999999',
      }),
    });
    assert.equal(badOwnerRes.status, 400);

    // 6. Valid Property Create (Sale) + Duplicate Reference Rejection
    const firstOwnerId = ownersJson.owners[0].ownerId;
    const secondOwnerId = ownersJson.owners[1].ownerId;
    const customRef = `PRP-TEST-${Date.now()}`;

    const createRes = await fetch(`${srv.baseUrl}/api/properties`, {
      method: 'POST',
      headers: {
        Authorization: `Bearer ${coordToken}`,
        'Content-Type': 'application/json',
      },
      body: JSON.stringify({
        propertyReference: customRef,
        propertyTitle: '3 BHK Riverwalk Residence',
        propertyType: 'Apartment',
        listingType: 'Sale',
        addressLine1: 'Tower E, Flat 701, Riverwalk',
        locality: 'Kharadi',
        city: 'Pune',
        state: 'Maharashtra',
        postalCode: '411014',
        builtUpArea: 1450,
        carpetArea: 1100,
        areaUnit: 'sq.ft',
        bedroomCount: 3,
        bathroomCount: 3,
        floorNumber: 7,
        totalFloors: 14,
        furnishingStatus: 'Semi-Furnished',
        salePrice: 13800000,
        currencyCode: 'INR',
        isPriceNegotiable: true,
        propertyStatus: 'Draft',
        ownerId: firstOwnerId,
        associationType: 'Primary Owner',
        ownershipShare: 100,
      }),
    });
    assert.equal(createRes.status, 201);
    const createdJson = (await createRes.json()) as {
      property: { propertyId: string; propertyReference: string; version: number; propertyStatus: string };
      relatedModules: { enquiriesCount: number; negotiationsCount: number; transactionsCount: number };
    };
    assert.equal(createdJson.property.propertyReference, customRef);
    assert.equal(createdJson.property.version, 1);
    assert.equal(createdJson.property.propertyStatus, 'Draft');
    assert.equal(createdJson.relatedModules.enquiriesCount, 0);

    // Duplicate code rejected (409 ERR-004)
    const dupRes = await fetch(`${srv.baseUrl}/api/properties`, {
      method: 'POST',
      headers: {
        Authorization: `Bearer ${coordToken}`,
        'Content-Type': 'application/json',
      },
      body: JSON.stringify({
        propertyReference: customRef,
        propertyTitle: 'Duplicate Ref Property',
        propertyType: 'Apartment',
        listingType: 'Sale',
        addressLine1: 'Tower X',
        locality: 'Kharadi',
        city: 'Pune',
        state: 'Maharashtra',
        postalCode: '411014',
        salePrice: 9000000,
        ownerId: firstOwnerId,
      }),
    });
    assert.equal(dupRes.status, 409);

    const createdId = createdJson.property.propertyId;

    // 7. Edit Property: protect immutable propertyReference, preserve owner history, enforce concurrency version
    const immutableAttempt = await fetch(`${srv.baseUrl}/api/properties/${createdId}`, {
      method: 'PUT',
      headers: {
        Authorization: `Bearer ${managerToken}`,
        'Content-Type': 'application/json',
      },
      body: JSON.stringify({
        propertyReference: 'PRP-TAMPERED-001',
        version: 1,
        propertyTitle: '3 BHK Riverwalk Residence Updated',
        propertyType: 'Apartment',
        listingType: 'Sale',
        addressLine1: 'Tower E, Flat 701, Riverwalk',
        locality: 'Kharadi',
        city: 'Pune',
        state: 'Maharashtra',
        postalCode: '411014',
        salePrice: 14100000,
      }),
    });
    assert.equal(immutableAttempt.status, 400);

    const editRes = await fetch(`${srv.baseUrl}/api/properties/${createdId}`, {
      method: 'PUT',
      headers: {
        Authorization: `Bearer ${managerToken}`,
        'Content-Type': 'application/json',
      },
      body: JSON.stringify({
        version: 1,
        propertyTitle: '3 BHK Riverwalk Residence Updated',
        propertyType: 'Apartment',
        listingType: 'Sale',
        addressLine1: 'Tower E, Flat 701, Riverwalk',
        locality: 'Kharadi',
        city: 'Pune',
        state: 'Maharashtra',
        postalCode: '411014',
        salePrice: 14100000,
        ownerId: secondOwnerId,
        associationType: 'Primary Owner',
        ownershipShare: 100,
      }),
    });
    assert.equal(editRes.status, 200);
    const editedJson = (await editRes.json()) as {
      property: { version: number; salePrice: number };
      ownerHistory: Array<{ ownerId: string; associationStatus: string }>;
    };
    assert.equal(editedJson.property.version, 2);
    assert.equal(editedJson.property.salePrice, 14100000);
    assert.equal(editedJson.ownerHistory.length, 2);
    assert.ok(editedJson.ownerHistory.some((h) => h.ownerId === firstOwnerId && h.associationStatus === 'Historical'));
    assert.ok(editedJson.ownerHistory.some((h) => h.ownerId === secondOwnerId && h.associationStatus === 'Active'));

    // Stale version conflict rejected (409 ERR-007)
    const staleEditRes = await fetch(`${srv.baseUrl}/api/properties/${createdId}`, {
      method: 'PUT',
      headers: {
        Authorization: `Bearer ${managerToken}`,
        'Content-Type': 'application/json',
      },
      body: JSON.stringify({
        version: 1,
        propertyTitle: 'Stale Overwrite Attempt',
        propertyType: 'Apartment',
        listingType: 'Sale',
        addressLine1: 'Tower E, Flat 701, Riverwalk',
        locality: 'Kharadi',
        city: 'Pune',
        state: 'Maharashtra',
        postalCode: '411014',
        salePrice: 14100000,
      }),
    });
    assert.equal(staleEditRes.status, 409);

    // 8. Status Transition Lifecycle Rules
    // Invalid Draft -> Sold rejected
    const badStatusRes = await fetch(`${srv.baseUrl}/api/properties/${createdId}/status`, {
      method: 'PATCH',
      headers: {
        Authorization: `Bearer ${managerToken}`,
        'Content-Type': 'application/json',
      },
      body: JSON.stringify({
        newStatus: 'Sold',
        reason: 'Direct skip',
        version: 2,
      }),
    });
    assert.equal(badStatusRes.status, 400);

    // Valid Draft -> Available
    const availRes = await fetch(`${srv.baseUrl}/api/properties/${createdId}/status`, {
      method: 'PATCH',
      headers: {
        Authorization: `Bearer ${coordToken}`,
        'Content-Type': 'application/json',
      },
      body: JSON.stringify({
        newStatus: 'Available',
        reason: 'Inventory details verified',
        version: 2,
      }),
    });
    assert.equal(availRes.status, 200);

    // Coordinator blocked from terminal Sold closure (403)
    const coordSoldRes = await fetch(`${srv.baseUrl}/api/properties/${createdId}/status`, {
      method: 'PATCH',
      headers: {
        Authorization: `Bearer ${coordToken}`,
        'Content-Type': 'application/json',
      },
      body: JSON.stringify({
        newStatus: 'Sold',
        reason: 'Attempted closure',
        version: 3,
      }),
    });
    assert.equal(coordSoldRes.status, 403);

    // Sales Manager transitions Available -> Sold, then terminal Sold -> Available is rejected
    const mgrSoldRes = await fetch(`${srv.baseUrl}/api/properties/${createdId}/status`, {
      method: 'PATCH',
      headers: {
        Authorization: `Bearer ${managerToken}`,
        'Content-Type': 'application/json',
      },
      body: JSON.stringify({
        newStatus: 'Sold',
        reason: 'Sale closure confirmed',
        version: 3,
      }),
    });
    assert.equal(mgrSoldRes.status, 200);

    const reopenSoldRes = await fetch(`${srv.baseUrl}/api/properties/${createdId}/status`, {
      method: 'PATCH',
      headers: {
        Authorization: `Bearer ${managerToken}`,
        'Content-Type': 'application/json',
      },
      body: JSON.stringify({
        newStatus: 'Available',
        reason: 'Attempted terminal revert',
        version: 4,
      }),
    });
    assert.equal(reopenSoldRes.status, 400);

    // 9. Image Validation, Set Primary, and Delete
    const badMimeRes = await fetch(`${srv.baseUrl}/api/properties/${createdId}/images`, {
      method: 'POST',
      headers: {
        Authorization: `Bearer ${coordToken}`,
        'Content-Type': 'application/json',
      },
      body: JSON.stringify({
        fileName: 'brochure.pdf',
        mimeType: 'application/pdf',
        fileSizeBytes: 1024,
      }),
    });
    assert.equal(badMimeRes.status, 400);

    const tooLargeRes = await fetch(`${srv.baseUrl}/api/properties/${createdId}/images`, {
      method: 'POST',
      headers: {
        Authorization: `Bearer ${coordToken}`,
        'Content-Type': 'application/json',
      },
      body: JSON.stringify({
        fileName: 'huge.jpg',
        mimeType: 'image/jpeg',
        fileSizeBytes: 6 * 1024 * 1024,
      }),
    });
    assert.equal(tooLargeRes.status, 400);

    const img1Res = await fetch(`${srv.baseUrl}/api/properties/${createdId}/images`, {
      method: 'POST',
      headers: {
        Authorization: `Bearer ${coordToken}`,
        'Content-Type': 'application/json',
      },
      body: JSON.stringify({
        fileName: 'living-room.jpg',
        mimeType: 'image/jpeg',
        fileSizeBytes: 256000,
        previewDataUrl: 'data:image/jpeg;base64,/9j/4AAQSkZJRg==',
      }),
    });
    assert.equal(img1Res.status, 201);

    const img2Res = await fetch(`${srv.baseUrl}/api/properties/${createdId}/images`, {
      method: 'POST',
      headers: {
        Authorization: `Bearer ${coordToken}`,
        'Content-Type': 'application/json',
      },
      body: JSON.stringify({
        fileName: 'balcony.webp',
        mimeType: 'image/webp',
        fileSizeBytes: 180000,
        previewDataUrl: 'data:image/webp;base64,UklGRh4AAABXRUJQ',
      }),
    });
    assert.equal(img2Res.status, 201);
    const img2Json = (await img2Res.json()) as {
      images: Array<{ propertyImageId: string; isPrimary: boolean; storageStatus: string }>;
    };
    assert.equal(img2Json.images.length, 2);
    assert.equal(img2Json.images[0].isPrimary, true);
    assert.equal(img2Json.images[1].storageStatus, 'pending-object-storage');

    const secondImgId = img2Json.images[1].propertyImageId;
    const setPrimaryRes = await fetch(
      `${srv.baseUrl}/api/properties/${createdId}/images/${secondImgId}/primary`,
      {
        method: 'PATCH',
        headers: { Authorization: `Bearer ${coordToken}` },
      },
    );
    assert.equal(setPrimaryRes.status, 200);
    const primaryJson = (await setPrimaryRes.json()) as {
      images: Array<{ propertyImageId: string; isPrimary: boolean }>;
    };
    assert.equal(
      primaryJson.images.find((i) => i.propertyImageId === secondImgId)?.isPrimary,
      true,
    );

    const delRes = await fetch(
      `${srv.baseUrl}/api/properties/${createdId}/images/${secondImgId}`,
      {
        method: 'DELETE',
        headers: { Authorization: `Bearer ${coordToken}` },
      },
    );
    assert.equal(delRes.status, 200);
    const delJson = (await delRes.json()) as {
      images: Array<{ isPrimary: boolean }>;
    };
    assert.equal(delJson.images.length, 1);
    assert.equal(delJson.images[0].isPrimary, true);
  } finally {
    await srv.close();
  }
});
