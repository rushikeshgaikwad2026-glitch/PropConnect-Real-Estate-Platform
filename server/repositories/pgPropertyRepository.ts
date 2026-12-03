import crypto from 'node:crypto';
import type { Pool, PoolClient } from 'pg';
import { isValidUuid, resolveActorMetadata, toDbActorUuid } from '../db/actorMapping.ts';
import { mapPgErrorToAppError } from '../db/pgErrors.ts';
import { AppError } from '../middleware/errorHandler.ts';
import { maskEmailAddress, maskPhoneNumber } from '../services/ownerValidation.ts';
import { getAllowedStatusTransitionsForProperty } from '../services/propertyValidation.ts';
import type {
  ActorContext,
  AllowedImageMimeType,
  AreaUnit,
  ChangePropertyStatusInput,
  CreatePropertyInput,
  FurnishingStatus,
  ListingType,
  OwnerAssociationType,
  OwnerPropertyRecord,
  OwnerSummaryRecord,
  PersistenceMetadata,
  PropertyActivityEntry,
  PropertyDetailResponse,
  PropertyImageRecord,
  PropertyListItem,
  PropertyListQuery,
  PropertyListResponse,
  PropertyRecord,
  PropertyStatus,
  PropertyType,
  UpdatePropertyInput,
  UploadPropertyImageInput,
} from '../types/property.ts';
import type { PropertyRepository } from './propertyRepository.ts';

export const PG_PERSISTENCE_META: PersistenceMetadata = {
  persistenceMode: 'postgresql',
  databaseConnected: true,
  objectStorageConfigured: false,
  notice:
    'PostgreSQL Connected: Property, Party, Owner, and Ownership History records persist to PostgreSQL. Cloud object storage is not configured; property image uploads persist metadata only.',
};

interface DbPropertyRow {
  property_id: string;
  property_reference: string;
  property_title: string;
  property_type: PropertyType;
  listing_type: ListingType;
  description: string | null;
  address_line_1: string;
  address_line_2: string | null;
  locality: string;
  city: string;
  state: string;
  postal_code: string;
  country: string;
  landmark: string | null;
  built_up_area: string | number | null;
  carpet_area: string | number | null;
  area_unit: AreaUnit | null;
  bedroom_count: number | null;
  bathroom_count: number | null;
  balcony_count: number | null;
  floor_number: number | null;
  total_floors: number | null;
  furnishing_status: FurnishingStatus | null;
  parking_details: string | null;
  amenities: unknown;
  possession_status: string | null;
  facing: string | null;
  age_of_property: string | null;
  sale_price: string | number | null;
  monthly_rent: string | number | null;
  security_deposit: string | number | null;
  currency_code: string;
  is_price_negotiable: boolean;
  property_status: PropertyStatus;
  source_notes: string | null;
  version: number;
  created_at: Date | string;
  created_by_user_id: string | null;
  updated_at: Date | string | null;
  updated_by_user_id: string | null;
}

interface DbPropertyListRow extends DbPropertyRow {
  primary_owner_id: string | null;
  primary_owner_name: string | null;
  image_count: string | number;
}

interface DbOwnerSummaryRow {
  owner_id: string;
  party_id: string;
  owner_reference: string;
  display_name: string;
  owner_type: OwnerSummaryRecord['ownerType'];
  owner_status: OwnerSummaryRecord['ownerStatus'];
  primary_phone: string | null;
  primary_email: string | null;
  city: string | null;
}

interface DbOwnerPropertyJoinedRow {
  owner_property_id: string;
  property_id: string;
  owner_id: string;
  owner_reference: string;
  owner_display_name: string;
  primary_phone: string | null;
  primary_email: string | null;
  association_type: OwnerAssociationType | 'Previous Owner';
  effective_from: string;
  effective_to: string | null;
  ownership_share: string | number | null;
  is_primary_contact: boolean;
  association_status: 'Active' | 'Historical' | 'Inactive';
  association_notes: string | null;
  created_at: Date | string;
  created_by_user_id: string | null;
}

interface DbPropertyImageRow {
  property_image_id: string;
  property_id: string;
  storage_reference: string;
  file_name: string;
  mime_type: AllowedImageMimeType;
  file_size_bytes: string | number;
  display_order: number;
  is_primary: boolean;
  uploaded_at: Date | string;
  uploaded_by_user_id: string | null;
}

interface DbStatusHistoryRow {
  status_history_id: string;
  actor_user_id: string | null;
  previous_status: PropertyStatus | null;
  new_status: PropertyStatus;
  changed_at: Date | string;
  change_reason: string | null;
}

interface DbAuditEventRow {
  audit_event_id: string;
  actor_user_id: string | null;
  event_type: string;
  event_at: Date | string;
  after_value: Record<string, unknown> | null;
  event_description: string | null;
}

function toNullableNumber(value: string | number | null | undefined): number | null {
  if (value === null || value === undefined) return null;
  const parsed = typeof value === 'number' ? value : Number(value);
  return Number.isFinite(parsed) ? parsed : null;
}

function toIsoString(value: Date | string | null | undefined): string {
  if (!value) return new Date().toISOString();
  return value instanceof Date ? value.toISOString() : new Date(value).toISOString();
}

function toNullableIsoString(value: Date | string | null | undefined): string | null {
  if (!value) return null;
  return toIsoString(value);
}

function shouldMaskContacts(actor: ActorContext): boolean {
  return actor.roleCode === 'ADMINISTRATOR';
}

function mapPropertyRow(row: DbPropertyRow): PropertyRecord {
  const createdActor = resolveActorMetadata(row.created_by_user_id, 'Consultancy Staff');
  const updatedActor = row.updated_by_user_id
    ? resolveActorMetadata(row.updated_by_user_id, 'Consultancy Staff')
    : null;

  return {
    propertyId: row.property_id,
    propertyReference: row.property_reference,
    propertyTitle: row.property_title,
    propertyType: row.property_type,
    listingType: row.listing_type,
    description: row.description,
    addressLine1: row.address_line_1,
    addressLine2: row.address_line_2,
    locality: row.locality,
    city: row.city,
    state: row.state,
    postalCode: row.postal_code,
    country: row.country,
    landmark: row.landmark,
    builtUpArea: toNullableNumber(row.built_up_area),
    carpetArea: toNullableNumber(row.carpet_area),
    areaUnit: row.area_unit,
    bedroomCount: row.bedroom_count,
    bathroomCount: row.bathroom_count,
    balconyCount: row.balcony_count,
    floorNumber: row.floor_number,
    totalFloors: row.total_floors,
    furnishingStatus: row.furnishing_status,
    parkingDetails: row.parking_details,
    amenities: Array.isArray(row.amenities) ? row.amenities.map(String) : [],
    possessionStatus: row.possession_status,
    facing: row.facing,
    ageOfProperty: row.age_of_property,
    salePrice: toNullableNumber(row.sale_price),
    monthlyRent: toNullableNumber(row.monthly_rent),
    securityDeposit: toNullableNumber(row.security_deposit),
    currencyCode: row.currency_code,
    isPriceNegotiable: Boolean(row.is_price_negotiable),
    propertyStatus: row.property_status,
    sourceNotes: row.source_notes,
    version: row.version,
    createdAt: toIsoString(row.created_at),
    createdByUserId: createdActor.userId,
    createdByName: createdActor.displayName,
    updatedAt: toNullableIsoString(row.updated_at),
    updatedByUserId: updatedActor ? updatedActor.userId : null,
    updatedByName: updatedActor ? updatedActor.displayName : null,
  };
}

function mapPropertyImageRow(row: DbPropertyImageRow): PropertyImageRecord {
  const uploader = resolveActorMetadata(row.uploaded_by_user_id, 'Consultancy Staff');
  return {
    propertyImageId: row.property_image_id,
    propertyId: row.property_id,
    fileName: row.file_name,
    mimeType: row.mime_type,
    fileSizeBytes: Number(row.file_size_bytes),
    storageReference: row.storage_reference,
    previewDataUrl: null,
    displayOrder: row.display_order,
    isPrimary: Boolean(row.is_primary),
    uploadedAt: toIsoString(row.uploaded_at),
    uploadedByUserId: uploader.userId,
    uploadedByName: uploader.displayName,
    storageStatus: 'pending-object-storage',
  };
}

export class PgPropertyRepository implements PropertyRepository {
  private readonly pool: Pool;

  constructor(pool: Pool) {
    this.pool = pool;
  }

  public getPersistenceMeta(): PersistenceMetadata {
    return PG_PERSISTENCE_META;
  }

  public async listOwners(options?: {
    search?: string;
    simulateEmpty?: boolean;
  }): Promise<OwnerSummaryRecord[]> {
    if (options?.simulateEmpty) {
      return [];
    }

    try {
      const params: unknown[] = [];
      const conditions = ["o.owner_status = 'Active'"];
      const search = options?.search?.trim();

      if (search) {
        params.push(`%${search}%`);
        conditions.push(
          `(p.display_name ILIKE $${params.length} OR o.owner_reference ILIKE $${params.length} OR COALESCE(p.primary_phone, '') ILIKE $${params.length})`,
        );
      }

      const res = await this.pool.query<DbOwnerSummaryRow>(
        `SELECT
          o.owner_id,
          o.party_id,
          o.owner_reference,
          p.display_name,
          o.owner_type,
          o.owner_status,
          p.primary_phone,
          p.primary_email,
          p.city
        FROM owner o
        INNER JOIN party p ON p.party_id = o.party_id
        WHERE ${conditions.join(' AND ')}
        ORDER BY p.display_name ASC`,
        params,
      );

      return res.rows.map((row) => ({
        ownerId: row.owner_id,
        partyId: row.party_id,
        ownerReference: row.owner_reference,
        displayName: row.display_name,
        ownerType: row.owner_type,
        ownerStatus: row.owner_status,
        primaryPhone: row.primary_phone,
        primaryEmail: row.primary_email,
        city: row.city,
        isDemoRecord: row.owner_reference.startsWith('OWN-DEMO-'),
      }));
    } catch (error) {
      throw mapPgErrorToAppError(error, 'listing owners');
    }
  }

  public async getOwnerById(
    ownerId: string,
    options?: { simulateEmpty?: boolean },
  ): Promise<OwnerSummaryRecord | null> {
    if (options?.simulateEmpty || !isValidUuid(ownerId)) {
      return null;
    }

    try {
      const res = await this.pool.query<DbOwnerSummaryRow>(
        `SELECT
          o.owner_id,
          o.party_id,
          o.owner_reference,
          p.display_name,
          o.owner_type,
          o.owner_status,
          p.primary_phone,
          p.primary_email,
          p.city
        FROM owner o
        INNER JOIN party p ON p.party_id = o.party_id
        WHERE o.owner_id = $1`,
        [ownerId],
      );

      const row = res.rows[0];
      if (!row) return null;

      return {
        ownerId: row.owner_id,
        partyId: row.party_id,
        ownerReference: row.owner_reference,
        displayName: row.display_name,
        ownerType: row.owner_type,
        ownerStatus: row.owner_status,
        primaryPhone: row.primary_phone,
        primaryEmail: row.primary_email,
        city: row.city,
        isDemoRecord: row.owner_reference.startsWith('OWN-DEMO-'),
      };
    } catch (error) {
      throw mapPgErrorToAppError(error, 'fetching owner summary');
    }
  }

  public async listProperties(query: PropertyListQuery): Promise<PropertyListResponse> {
    const search = query.search?.trim() ?? '';
    const statusFilter = query.status?.trim() ?? '';
    const typeFilter = query.propertyType?.trim() ?? '';
    const listingFilter = query.listingType?.trim() ?? '';
    const localityFilter = query.locality?.trim() ?? '';
    const minPrice =
      query.minPrice !== undefined && query.minPrice !== '' ? Number(query.minPrice) : null;
    const maxPrice =
      query.maxPrice !== undefined && query.maxPrice !== '' ? Number(query.maxPrice) : null;

    if (minPrice !== null && !Number.isFinite(minPrice)) {
      throw new AppError(400, 'ERR-003', 'Minimum price filter must be a valid number.');
    }
    if (maxPrice !== null && !Number.isFinite(maxPrice)) {
      throw new AppError(400, 'ERR-003', 'Maximum price filter must be a valid number.');
    }
    if (minPrice !== null && maxPrice !== null && minPrice > maxPrice) {
      throw new AppError(
        400,
        'ERR-003',
        'Minimum price filter cannot exceed maximum price filter.',
      );
    }

    try {
      const conditions: string[] = [];
      const params: unknown[] = [];

      if (search) {
        params.push(`%${search}%`);
        const idx = params.length;
        conditions.push(
          `(p.property_reference ILIKE $${idx}
            OR p.property_title ILIKE $${idx}
            OR p.locality ILIKE $${idx}
            OR p.address_line_1 ILIKE $${idx}
            OR EXISTS (
              SELECT 1
              FROM owner_property op_s
              INNER JOIN owner o_s ON o_s.owner_id = op_s.owner_id
              INNER JOIN party pa_s ON pa_s.party_id = o_s.party_id
              WHERE op_s.property_id = p.property_id
                AND op_s.association_status = 'Active'
                AND pa_s.display_name ILIKE $${idx}
            ))`,
        );
      }

      if (statusFilter && statusFilter !== 'ALL') {
        params.push(statusFilter);
        conditions.push(`p.property_status = $${params.length}`);
      }

      if (typeFilter && typeFilter !== 'ALL') {
        params.push(typeFilter);
        conditions.push(`p.property_type = $${params.length}`);
      }

      if (listingFilter && listingFilter !== 'ALL') {
        params.push(listingFilter);
        conditions.push(`p.listing_type = $${params.length}`);
      }

      if (localityFilter && localityFilter.toLowerCase() !== 'all') {
        params.push(localityFilter);
        conditions.push(`LOWER(p.locality) = LOWER($${params.length})`);
      }

      if (minPrice !== null) {
        params.push(minPrice);
        conditions.push(
          `(CASE WHEN p.listing_type = 'Sale' THEN p.sale_price ELSE p.monthly_rent END) >= $${params.length}`,
        );
      }

      if (maxPrice !== null) {
        params.push(maxPrice);
        conditions.push(
          `(CASE WHEN p.listing_type = 'Sale' THEN p.sale_price ELSE p.monthly_rent END) <= $${params.length}`,
        );
      }

      const whereSql = conditions.length > 0 ? `WHERE ${conditions.join(' AND ')}` : '';

      const countRes = await this.pool.query<{ total: string }>(
        `SELECT COUNT(*)::text AS total FROM property p ${whereSql}`,
        params,
      );
      const totalItems = Number(countRes.rows[0]?.total ?? 0);

      const pageRaw = Number.parseInt(query.page ?? '1', 10);
      const sizeRaw = Number.parseInt(query.pageSize ?? '10', 10);
      const pageSize = Number.isFinite(sizeRaw) && sizeRaw >= 1 ? Math.min(sizeRaw, 50) : 10;
      const totalPages = Math.max(1, Math.ceil(totalItems / pageSize));
      const page = Number.isFinite(pageRaw) && pageRaw >= 1 ? Math.min(pageRaw, totalPages) : 1;
      const offset = (page - 1) * pageSize;

      const listParams = [...params, pageSize, offset];
      const limitParam = listParams.length - 1;
      const offsetParam = listParams.length;

      const rowsRes = await this.pool.query<DbPropertyListRow>(
        `SELECT
          p.*,
          active_owner.owner_id AS primary_owner_id,
          active_owner.display_name AS primary_owner_name,
          COALESCE(img_counts.cnt, 0) AS image_count
        FROM property p
        LEFT JOIN LATERAL (
          SELECT op.owner_id, pa.display_name
          FROM owner_property op
          INNER JOIN owner o ON o.owner_id = op.owner_id
          INNER JOIN party pa ON pa.party_id = o.party_id
          WHERE op.property_id = p.property_id
            AND op.association_status = 'Active'
          ORDER BY op.is_primary_contact DESC, op.effective_from DESC
          LIMIT 1
        ) active_owner ON TRUE
        LEFT JOIN LATERAL (
          SELECT COUNT(*)::int AS cnt
          FROM property_image pi
          WHERE pi.property_id = p.property_id
        ) img_counts ON TRUE
        ${whereSql}
        ORDER BY COALESCE(p.updated_at, p.created_at) DESC, p.created_at DESC
        LIMIT $${limitParam} OFFSET $${offsetParam}`,
        listParams,
      );

      const locRes = await this.pool.query<{ locality: string }>(
        `SELECT DISTINCT locality FROM property ORDER BY locality ASC`,
      );

      const items: PropertyListItem[] = rowsRes.rows.map((row) => ({
        propertyId: row.property_id,
        propertyReference: row.property_reference,
        propertyTitle: row.property_title,
        propertyType: row.property_type,
        listingType: row.listing_type,
        locality: row.locality,
        city: row.city,
        bedroomCount: row.bedroom_count,
        builtUpArea: toNullableNumber(row.built_up_area),
        carpetArea: toNullableNumber(row.carpet_area),
        areaUnit: row.area_unit,
        salePrice: toNullableNumber(row.sale_price),
        monthlyRent: toNullableNumber(row.monthly_rent),
        currencyCode: row.currency_code,
        propertyStatus: row.property_status,
        primaryOwnerId: row.primary_owner_id,
        primaryOwnerName: row.primary_owner_name,
        primaryImageUrl: null,
        imageCount: Number(row.image_count ?? 0),
        version: row.version,
        createdAt: toIsoString(row.created_at),
        updatedAt: toNullableIsoString(row.updated_at),
      }));

      return {
        meta: PG_PERSISTENCE_META,
        items,
        pagination: {
          page,
          pageSize,
          totalItems,
          totalPages,
        },
        availableLocalities: locRes.rows.map((r) => r.locality),
      };
    } catch (error) {
      throw mapPgErrorToAppError(error, 'listing properties');
    }
  }

  public async getPropertyDetails(
    propertyId: string,
    actor: ActorContext,
  ): Promise<PropertyDetailResponse> {
    if (!isValidUuid(propertyId)) {
      throw new AppError(404, 'ERR-006', `Property record "${propertyId}" was not found.`);
    }

    try {
      return await this.buildPropertyDetailResponse(this.pool, propertyId, actor);
    } catch (error) {
      throw mapPgErrorToAppError(error, 'fetching property details');
    }
  }

  public async createProperty(
    input: CreatePropertyInput,
    actor: ActorContext,
    options?: { simulateEmptyOwners?: boolean },
  ): Promise<PropertyDetailResponse> {
    const client = await this.pool.connect();

    try {
      await client.query('BEGIN');

      if (options?.simulateEmptyOwners || !isValidUuid(input.ownerId)) {
        throw new AppError(
          400,
          'ERR-003',
          'Selected owner record does not exist or is inactive. Register or select an active owner first.',
          { fieldErrors: { ownerId: 'Selected active owner does not exist.' } },
        );
      }

      const ownerRes = await client.query<{
        owner_id: string;
        owner_reference: string;
        owner_status: string;
      }>(
        `SELECT owner_id, owner_reference, owner_status
         FROM owner
         WHERE owner_id = $1`,
        [input.ownerId],
      );
      const ownerRow = ownerRes.rows[0];
      if (!ownerRow || ownerRow.owner_status !== 'Active') {
        throw new AppError(
          400,
          'ERR-003',
          'Selected owner record does not exist or is inactive. Register or select an active owner first.',
          { fieldErrors: { ownerId: 'Selected active owner does not exist.' } },
        );
      }

      let propertyReference = input.propertyReference;
      if (propertyReference) {
        const dupRefRes = await client.query(
          `SELECT 1 FROM property WHERE LOWER(property_reference) = LOWER($1)`,
          [propertyReference],
        );
        if (dupRefRes.rowCount && dupRefRes.rowCount > 0) {
          throw new AppError(
            409,
            'ERR-004',
            `Property reference "${propertyReference}" already exists. Property codes must be unique.`,
            { fieldErrors: { propertyReference: 'Property reference already exists.' } },
          );
        }
      } else {
        propertyReference = await this.generateUniquePropertyReference(client);
      }

      const propertyId = crypto.randomUUID();
      const dbActorId = toDbActorUuid(actor.userId);

      await client.query(
        `INSERT INTO property (
          property_id, property_reference, property_title, property_type, listing_type,
          description, address_line_1, address_line_2, locality, city, state, postal_code, country,
          landmark, built_up_area, carpet_area, area_unit, bedroom_count, bathroom_count,
          balcony_count, floor_number, total_floors, furnishing_status, parking_details,
          amenities, possession_status, facing, age_of_property,
          sale_price, monthly_rent, security_deposit, currency_code, is_price_negotiable,
          property_status, source_notes, version, created_by_user_id
        ) VALUES (
          $1, $2, $3, $4, $5,
          $6, $7, $8, $9, $10, $11, $12, $13,
          $14, $15, $16, $17, $18, $19,
          $20, $21, $22, $23, $24,
          $25::jsonb, $26, $27, $28,
          $29, $30, $31, $32, $33,
          $34, $35, 1, $36
        )`,
        [
          propertyId,
          propertyReference,
          input.propertyTitle,
          input.propertyType,
          input.listingType,
          input.description ?? null,
          input.addressLine1,
          input.addressLine2 ?? null,
          input.locality,
          input.city,
          input.state,
          input.postalCode,
          input.country ?? 'India',
          input.landmark ?? null,
          input.builtUpArea ?? null,
          input.carpetArea ?? null,
          input.areaUnit ?? null,
          input.bedroomCount ?? null,
          input.bathroomCount ?? null,
          input.balconyCount ?? null,
          input.floorNumber ?? null,
          input.totalFloors ?? null,
          input.furnishingStatus ?? null,
          input.parkingDetails ?? null,
          JSON.stringify(input.amenities ?? []),
          input.possessionStatus ?? null,
          input.facing ?? null,
          input.ageOfProperty ?? null,
          input.listingType === 'Sale' ? (input.salePrice ?? null) : null,
          input.listingType === 'Rent' ? (input.monthlyRent ?? null) : null,
          input.listingType === 'Rent' ? (input.securityDeposit ?? null) : null,
          input.currencyCode ?? 'INR',
          Boolean(input.isPriceNegotiable),
          input.propertyStatus ?? 'Available',
          input.sourceNotes ?? null,
          dbActorId,
        ],
      );

      const associationType = input.associationType ?? 'Primary Owner';
      await client.query(
        `INSERT INTO owner_property (
          owner_property_id, property_id, owner_id, association_type,
          effective_from, effective_to, ownership_share, is_primary_contact,
          association_status, association_notes, created_by_user_id
        ) VALUES (
          $1, $2, $3, $4,
          CURRENT_DATE, NULL, $5, TRUE,
          'Active', $6, $7
        )`,
        [
          crypto.randomUUID(),
          propertyId,
          ownerRow.owner_id,
          associationType,
          input.ownershipShare ?? 100,
          input.associationNotes ?? null,
          dbActorId,
        ],
      );

      await this.insertAuditEvent(client, {
        actor,
        eventType: 'PROPERTY_CREATED',
        entityType: 'Property',
        entityRecordId: propertyId,
        summary: `Registered property ${propertyReference} (${input.listingType}) with owner ${ownerRow.owner_reference}.`,
      });

      await this.insertAuditEvent(client, {
        actor,
        eventType: 'PROPERTY_ASSOCIATED',
        entityType: 'Owner',
        entityRecordId: ownerRow.owner_id,
        summary: `Associated with property ${propertyReference} (${input.propertyTitle}) as ${associationType}.`,
      });

      const details = await this.buildPropertyDetailResponse(client, propertyId, actor);
      await client.query('COMMIT');
      return details;
    } catch (error) {
      await client.query('ROLLBACK');
      throw mapPgErrorToAppError(error, 'creating property');
    } finally {
      client.release();
    }
  }

  public async updateProperty(
    propertyId: string,
    input: UpdatePropertyInput,
    actor: ActorContext,
  ): Promise<PropertyDetailResponse> {
    if (!isValidUuid(propertyId)) {
      throw new AppError(404, 'ERR-006', `Property record "${propertyId}" was not found.`);
    }

    const client = await this.pool.connect();

    try {
      await client.query('BEGIN');

      const existingRes = await client.query<DbPropertyRow>(
        `SELECT * FROM property WHERE property_id = $1 FOR UPDATE`,
        [propertyId],
      );
      const existing = existingRes.rows[0];
      if (!existing) {
        throw new AppError(404, 'ERR-006', `Property record "${propertyId}" was not found.`);
      }

      if (existing.property_status === 'Sold') {
        throw new AppError(
          400,
          'ERR-005',
          'Sold properties are in a terminal state and cannot be modified through ordinary editing.',
        );
      }

      if (existing.version !== input.version) {
        throw new AppError(
          409,
          'ERR-007',
          `Concurrency conflict: Property ${existing.property_reference} was modified by another user (expected version ${input.version}, current version ${existing.version}). Reload the latest record before saving.`,
        );
      }

      const dbActorId = toDbActorUuid(actor.userId);

      if (input.ownerId) {
        if (!isValidUuid(input.ownerId)) {
          throw new AppError(400, 'ERR-003', 'Selected owner record does not exist.', {
            fieldErrors: { ownerId: 'Selected owner does not exist.' },
          });
        }

        const nextOwnerRes = await client.query<{
          owner_id: string;
          owner_reference: string;
          owner_status: string;
          display_name: string;
        }>(
          `SELECT o.owner_id, o.owner_reference, o.owner_status, p.display_name
           FROM owner o
           INNER JOIN party p ON p.party_id = o.party_id
           WHERE o.owner_id = $1`,
          [input.ownerId],
        );
        const nextOwner = nextOwnerRes.rows[0];
        if (!nextOwner) {
          throw new AppError(400, 'ERR-003', 'Selected owner record does not exist.', {
            fieldErrors: { ownerId: 'Selected owner does not exist.' },
          });
        }

        const currentActiveRes = await client.query<{
          owner_property_id: string;
          owner_id: string;
          effective_from: string;
        }>(
          `SELECT owner_property_id, owner_id, TO_CHAR(effective_from, 'YYYY-MM-DD') AS effective_from
           FROM owner_property
           WHERE property_id = $1 AND association_status = 'Active'
           ORDER BY is_primary_contact DESC, effective_from DESC
           LIMIT 1
           FOR UPDATE`,
          [propertyId],
        );
        const currentActive = currentActiveRes.rows[0] ?? null;

        if (!currentActive || currentActive.owner_id !== nextOwner.owner_id) {
          if (nextOwner.owner_status !== 'Active') {
            throw new AppError(
              400,
              'ERR-005',
              `Cannot assign inactive owner ${nextOwner.owner_reference} to a property.`,
              { fieldErrors: { ownerId: 'Select an Active owner record.' } },
            );
          }

          if (currentActive) {
            await client.query(
              `UPDATE owner_property
               SET effective_to = CURRENT_DATE,
                   association_status = 'Historical',
                   is_primary_contact = FALSE,
                   updated_at = NOW(),
                   updated_by_user_id = $2
               WHERE owner_property_id = $1`,
              [currentActive.owner_property_id, dbActorId],
            );

            await this.insertAuditEvent(client, {
              actor,
              eventType: 'ASSOCIATION_ENDED',
              entityType: 'Owner',
              entityRecordId: currentActive.owner_id,
              summary: `Primary ownership association for ${existing.property_reference} ended; retained in ownership history.`,
            });
          }

          // If the next owner already had a non-primary active row on this property, close or promote safely
          const existingSameOwnerActive = await client.query<{ owner_property_id: string }>(
            `SELECT owner_property_id
             FROM owner_property
             WHERE property_id = $1 AND owner_id = $2 AND association_status = 'Active'
             FOR UPDATE`,
            [propertyId, nextOwner.owner_id],
          );

          const assocType = input.associationType ?? 'Primary Owner';
          if (existingSameOwnerActive.rows[0]) {
            await client.query(
              `UPDATE owner_property
               SET association_type = $2,
                   ownership_share = COALESCE($3, ownership_share),
                   association_notes = COALESCE($4, association_notes),
                   is_primary_contact = TRUE,
                   updated_at = NOW(),
                   updated_by_user_id = $5
               WHERE owner_property_id = $1`,
              [
                existingSameOwnerActive.rows[0].owner_property_id,
                assocType,
                input.ownershipShare ?? null,
                input.associationNotes ?? null,
                dbActorId,
              ],
            );
          } else {
            await client.query(
              `INSERT INTO owner_property (
                owner_property_id, property_id, owner_id, association_type,
                effective_from, effective_to, ownership_share, is_primary_contact,
                association_status, association_notes, created_by_user_id
              ) VALUES (
                $1, $2, $3, $4,
                CURRENT_DATE, NULL, $5, TRUE,
                'Active', $6, $7
              )`,
              [
                crypto.randomUUID(),
                propertyId,
                nextOwner.owner_id,
                assocType,
                input.ownershipShare ?? 100,
                input.associationNotes ?? null,
                dbActorId,
              ],
            );
          }

          await this.insertAuditEvent(client, {
            actor,
            eventType: 'OWNER_ASSOCIATION_UPDATED',
            entityType: 'Property',
            entityRecordId: propertyId,
            summary: `Updated primary owner association to ${nextOwner.owner_reference} (${nextOwner.display_name}); prior ownership history preserved.`,
          });

          await this.insertAuditEvent(client, {
            actor,
            eventType: 'PROPERTY_ASSOCIATED',
            entityType: 'Owner',
            entityRecordId: nextOwner.owner_id,
            summary: `Assigned as ${assocType} for ${existing.property_reference} (${input.propertyTitle}).`,
          });
        } else {
          await client.query(
            `UPDATE owner_property
             SET association_type = COALESCE($2, association_type),
                 ownership_share = CASE WHEN $3::numeric IS NOT NULL THEN $3::numeric ELSE ownership_share END,
                 association_notes = CASE WHEN $4::boolean THEN $5 ELSE association_notes END,
                 updated_at = NOW(),
                 updated_by_user_id = $6
             WHERE owner_property_id = $1`,
            [
              currentActive.owner_property_id,
              input.associationType ?? null,
              input.ownershipShare ?? null,
              input.associationNotes !== undefined,
              input.associationNotes ?? null,
              dbActorId,
            ],
          );
        }
      }

      const updateRes = await client.query(
        `UPDATE property
         SET property_title = $2,
             property_type = $3,
             listing_type = $4,
             description = $5,
             address_line_1 = $6,
             address_line_2 = $7,
             locality = $8,
             city = $9,
             state = $10,
             postal_code = $11,
             country = $12,
             landmark = $13,
             built_up_area = $14,
             carpet_area = $15,
             area_unit = $16,
             bedroom_count = $17,
             bathroom_count = $18,
             balcony_count = $19,
             floor_number = $20,
             total_floors = $21,
             furnishing_status = $22,
             parking_details = $23,
             amenities = $24::jsonb,
             possession_status = $25,
             facing = $26,
             age_of_property = $27,
             sale_price = $28,
             monthly_rent = $29,
             security_deposit = $30,
             currency_code = $31,
             is_price_negotiable = $32,
             source_notes = $33,
             version = version + 1,
             updated_at = NOW(),
             updated_by_user_id = $34
         WHERE property_id = $1 AND version = $35
         RETURNING version`,
        [
          propertyId,
          input.propertyTitle,
          input.propertyType,
          input.listingType,
          input.description ?? null,
          input.addressLine1,
          input.addressLine2 ?? null,
          input.locality,
          input.city,
          input.state,
          input.postalCode,
          input.country ?? existing.country,
          input.landmark ?? null,
          input.builtUpArea ?? null,
          input.carpetArea ?? null,
          input.areaUnit ?? null,
          input.bedroomCount ?? null,
          input.bathroomCount ?? null,
          input.balconyCount ?? null,
          input.floorNumber ?? null,
          input.totalFloors ?? null,
          input.furnishingStatus ?? null,
          input.parkingDetails ?? null,
          JSON.stringify(input.amenities ?? []),
          input.possessionStatus ?? null,
          input.facing ?? null,
          input.ageOfProperty ?? null,
          input.listingType === 'Sale' ? (input.salePrice ?? null) : null,
          input.listingType === 'Rent' ? (input.monthlyRent ?? null) : null,
          input.listingType === 'Rent' ? (input.securityDeposit ?? null) : null,
          input.currencyCode ?? existing.currency_code,
          Boolean(input.isPriceNegotiable),
          input.sourceNotes ?? null,
          dbActorId,
          input.version,
        ],
      );

      if (updateRes.rowCount === 0) {
        throw new AppError(
          409,
          'ERR-007',
          `Concurrency conflict: Property ${existing.property_reference} was modified by another user. Reload before saving.`,
        );
      }

      const nextVersion = (updateRes.rows[0] as { version: number }).version;
      await this.insertAuditEvent(client, {
        actor,
        eventType: 'PROPERTY_UPDATED',
        entityType: 'Property',
        entityRecordId: propertyId,
        summary: `Updated property details and specifications (version ${nextVersion}).`,
      });

      const details = await this.buildPropertyDetailResponse(client, propertyId, actor);
      await client.query('COMMIT');
      return details;
    } catch (error) {
      await client.query('ROLLBACK');
      throw mapPgErrorToAppError(error, 'updating property');
    } finally {
      client.release();
    }
  }

  public async changePropertyStatus(
    propertyId: string,
    input: ChangePropertyStatusInput,
    actor: ActorContext,
  ): Promise<PropertyDetailResponse> {
    if (!isValidUuid(propertyId)) {
      throw new AppError(404, 'ERR-006', `Property record "${propertyId}" was not found.`);
    }

    const client = await this.pool.connect();

    try {
      await client.query('BEGIN');

      const existingRes = await client.query<DbPropertyRow>(
        `SELECT * FROM property WHERE property_id = $1 FOR UPDATE`,
        [propertyId],
      );
      const existing = existingRes.rows[0];
      if (!existing) {
        throw new AppError(404, 'ERR-006', `Property record "${propertyId}" was not found.`);
      }

      if (existing.version !== input.version) {
        throw new AppError(
          409,
          'ERR-007',
          `Concurrency conflict: Property ${existing.property_reference} was modified by another user (expected version ${input.version}, current version ${existing.version}). Reload before changing status.`,
        );
      }

      const dbActorId = toDbActorUuid(actor.userId);
      const updateRes = await client.query(
        `UPDATE property
         SET property_status = $2,
             version = version + 1,
             updated_at = NOW(),
             updated_by_user_id = $3
         WHERE property_id = $1 AND version = $4`,
        [propertyId, input.newStatus, dbActorId, input.version],
      );

      if (updateRes.rowCount === 0) {
        throw new AppError(
          409,
          'ERR-007',
          `Concurrency conflict: Property ${existing.property_reference} was modified concurrently. Reload before changing status.`,
        );
      }

      await client.query(
        `INSERT INTO status_history (
          status_history_id, actor_user_id, entity_type, entity_record_id,
          previous_status, new_status, change_reason
        ) VALUES ($1, $2, 'Property', $3, $4, $5, $6)`,
        [
          crypto.randomUUID(),
          dbActorId,
          propertyId,
          existing.property_status,
          input.newStatus,
          input.reason ?? null,
        ],
      );

      const details = await this.buildPropertyDetailResponse(client, propertyId, actor);
      await client.query('COMMIT');
      return details;
    } catch (error) {
      await client.query('ROLLBACK');
      throw mapPgErrorToAppError(error, 'changing property status');
    } finally {
      client.release();
    }
  }

  public async listPropertyImages(propertyId: string): Promise<PropertyImageRecord[]> {
    if (!isValidUuid(propertyId)) {
      throw new AppError(404, 'ERR-006', `Property record "${propertyId}" was not found.`);
    }

    try {
      const propCheck = await this.pool.query(
        `SELECT 1 FROM property WHERE property_id = $1`,
        [propertyId],
      );
      if (!propCheck.rowCount) {
        throw new AppError(404, 'ERR-006', `Property record "${propertyId}" was not found.`);
      }

      return await this.fetchSortedPropertyImages(this.pool, propertyId);
    } catch (error) {
      throw mapPgErrorToAppError(error, 'listing property images');
    }
  }

  public async addPropertyImage(
    propertyId: string,
    input: UploadPropertyImageInput,
    actor: ActorContext,
  ): Promise<PropertyImageRecord[]> {
    if (!isValidUuid(propertyId)) {
      throw new AppError(404, 'ERR-006', `Property record "${propertyId}" was not found.`);
    }

    const client = await this.pool.connect();

    try {
      await client.query('BEGIN');

      const propRes = await client.query(
        `SELECT property_id FROM property WHERE property_id = $1 FOR UPDATE`,
        [propertyId],
      );
      if (!propRes.rowCount) {
        throw new AppError(404, 'ERR-006', `Property record "${propertyId}" was not found.`);
      }

      const existingRes = await client.query<{ display_order: number }>(
        `SELECT display_order
         FROM property_image
         WHERE property_id = $1
         ORDER BY display_order ASC
         FOR UPDATE`,
        [propertyId],
      );
      const existingCount = existingRes.rowCount ?? 0;
      const maxOrder = existingRes.rows.reduce((max, row) => Math.max(max, row.display_order), 0);
      const shouldBePrimary = Boolean(input.setAsPrimary) || existingCount === 0;

      if (shouldBePrimary) {
        await client.query(
          `UPDATE property_image
           SET is_primary = FALSE
           WHERE property_id = $1 AND is_primary = TRUE`,
          [propertyId],
        );
      }

      const imageId = crypto.randomUUID();
      const safeName = input.fileName.replace(/[^A-Za-z0-9._-]/g, '_');
      const storageReference = `pending-object-storage://propconnect/properties/${propertyId}/${imageId}-${safeName}`;

      await client.query(
        `INSERT INTO property_image (
          property_image_id, property_id, storage_reference, file_name,
          mime_type, file_size_bytes, display_order, is_primary, uploaded_by_user_id
        ) VALUES ($1, $2, $3, $4, $5, $6, $7, $8, $9)`,
        [
          imageId,
          propertyId,
          storageReference,
          input.fileName,
          input.mimeType,
          input.fileSizeBytes,
          maxOrder + 1,
          shouldBePrimary,
          toDbActorUuid(actor.userId),
        ],
      );

      await this.insertAuditEvent(client, {
        actor,
        eventType: 'IMAGE_ADDED',
        entityType: 'Property',
        entityRecordId: propertyId,
        summary: `Added image metadata "${input.fileName}" (${shouldBePrimary ? 'Primary' : 'Gallery'}).`,
      });

      const images = await this.fetchSortedPropertyImages(client, propertyId);
      await client.query('COMMIT');
      return images;
    } catch (error) {
      await client.query('ROLLBACK');
      throw mapPgErrorToAppError(error, 'adding property image metadata');
    } finally {
      client.release();
    }
  }

  public async setPrimaryPropertyImage(
    propertyId: string,
    imageId: string,
    actor: ActorContext,
  ): Promise<PropertyImageRecord[]> {
    if (!isValidUuid(propertyId)) {
      throw new AppError(404, 'ERR-006', `Property record "${propertyId}" was not found.`);
    }
    if (!isValidUuid(imageId)) {
      throw new AppError(404, 'ERR-006', `Property image "${imageId}" was not found.`);
    }

    const client = await this.pool.connect();

    try {
      await client.query('BEGIN');

      const propRes = await client.query(
        `SELECT property_id FROM property WHERE property_id = $1 FOR UPDATE`,
        [propertyId],
      );
      if (!propRes.rowCount) {
        throw new AppError(404, 'ERR-006', `Property record "${propertyId}" was not found.`);
      }

      const targetRes = await client.query<{ file_name: string }>(
        `SELECT file_name
         FROM property_image
         WHERE property_id = $1 AND property_image_id = $2
         FOR UPDATE`,
        [propertyId, imageId],
      );
      const target = targetRes.rows[0];
      if (!target) {
        throw new AppError(404, 'ERR-006', `Property image "${imageId}" was not found.`);
      }

      // Clear existing primary first to satisfy uq_property_image_primary partial unique index
      await client.query(
        `UPDATE property_image
         SET is_primary = FALSE
         WHERE property_id = $1 AND is_primary = TRUE`,
        [propertyId],
      );
      await client.query(
        `UPDATE property_image
         SET is_primary = TRUE
         WHERE property_id = $1 AND property_image_id = $2`,
        [propertyId, imageId],
      );

      await this.insertAuditEvent(client, {
        actor,
        eventType: 'PRIMARY_IMAGE_CHANGED',
        entityType: 'Property',
        entityRecordId: propertyId,
        summary: `Set "${target.file_name}" as primary property image.`,
      });

      const images = await this.fetchSortedPropertyImages(client, propertyId);
      await client.query('COMMIT');
      return images;
    } catch (error) {
      await client.query('ROLLBACK');
      throw mapPgErrorToAppError(error, 'setting primary property image');
    } finally {
      client.release();
    }
  }

  public async deletePropertyImage(
    propertyId: string,
    imageId: string,
    actor: ActorContext,
  ): Promise<PropertyImageRecord[]> {
    if (!isValidUuid(propertyId)) {
      throw new AppError(404, 'ERR-006', `Property record "${propertyId}" was not found.`);
    }
    if (!isValidUuid(imageId)) {
      throw new AppError(404, 'ERR-006', `Property image "${imageId}" was not found.`);
    }

    const client = await this.pool.connect();

    try {
      await client.query('BEGIN');

      const propRes = await client.query(
        `SELECT property_id FROM property WHERE property_id = $1 FOR UPDATE`,
        [propertyId],
      );
      if (!propRes.rowCount) {
        throw new AppError(404, 'ERR-006', `Property record "${propertyId}" was not found.`);
      }

      const deletedRes = await client.query<{ file_name: string; is_primary: boolean }>(
        `DELETE FROM property_image
         WHERE property_id = $1 AND property_image_id = $2
         RETURNING file_name, is_primary`,
        [propertyId, imageId],
      );
      const removed = deletedRes.rows[0];
      if (!removed) {
        throw new AppError(404, 'ERR-006', `Property image "${imageId}" was not found.`);
      }

      const remainingRes = await client.query<{ property_image_id: string }>(
        `SELECT property_image_id
         FROM property_image
         WHERE property_id = $1
         ORDER BY display_order ASC`,
        [propertyId],
      );

      if (removed.is_primary && remainingRes.rows[0]) {
        await client.query(
          `UPDATE property_image
           SET is_primary = TRUE
           WHERE property_image_id = $1`,
          [remainingRes.rows[0].property_image_id],
        );
      }

      for (let i = 0; i < remainingRes.rows.length; i += 1) {
        await client.query(
          `UPDATE property_image
           SET display_order = $2
           WHERE property_image_id = $1`,
          [remainingRes.rows[i].property_image_id, i + 1],
        );
      }

      await this.insertAuditEvent(client, {
        actor,
        eventType: 'IMAGE_REMOVED',
        entityType: 'Property',
        entityRecordId: propertyId,
        summary: `Removed image "${removed.file_name}" from property gallery.`,
      });

      const images = await this.fetchSortedPropertyImages(client, propertyId);
      await client.query('COMMIT');
      return images;
    } catch (error) {
      await client.query('ROLLBACK');
      throw mapPgErrorToAppError(error, 'deleting property image metadata');
    } finally {
      client.release();
    }
  }

  private async fetchSortedPropertyImages(
    db: Pool | PoolClient,
    propertyId: string,
  ): Promise<PropertyImageRecord[]> {
    const res = await db.query<DbPropertyImageRow>(
      `SELECT
        property_image_id, property_id, storage_reference, file_name,
        mime_type, file_size_bytes, display_order, is_primary,
        uploaded_at, uploaded_by_user_id
       FROM property_image
       WHERE property_id = $1
       ORDER BY display_order ASC, uploaded_at ASC`,
      [propertyId],
    );
    return res.rows.map(mapPropertyImageRow);
  }

  private async buildPropertyDetailResponse(
    db: Pool | PoolClient,
    propertyId: string,
    actor: ActorContext,
  ): Promise<PropertyDetailResponse> {
    const propRes = await db.query<DbPropertyRow>(
      `SELECT * FROM property WHERE property_id = $1`,
      [propertyId],
    );
    const propRow = propRes.rows[0];
    if (!propRow) {
      throw new AppError(404, 'ERR-006', `Property record "${propertyId}" was not found.`);
    }

    const prop = mapPropertyRow(propRow);
    const masked = shouldMaskContacts(actor);

    const assocRes = await db.query<DbOwnerPropertyJoinedRow>(
      `SELECT
        op.owner_property_id,
        op.property_id,
        op.owner_id,
        o.owner_reference,
        pa.display_name AS owner_display_name,
        pa.primary_phone,
        pa.primary_email,
        op.association_type,
        TO_CHAR(op.effective_from, 'YYYY-MM-DD') AS effective_from,
        TO_CHAR(op.effective_to, 'YYYY-MM-DD') AS effective_to,
        op.ownership_share,
        op.is_primary_contact,
        op.association_status,
        op.association_notes,
        op.created_at,
        op.created_by_user_id
      FROM owner_property op
      INNER JOIN owner o ON o.owner_id = op.owner_id
      INNER JOIN party pa ON pa.party_id = o.party_id
      WHERE op.property_id = $1
      ORDER BY
        CASE WHEN op.association_status = 'Active' THEN 0 ELSE 1 END ASC,
        op.is_primary_contact DESC,
        op.effective_from DESC,
        op.created_at DESC`,
      [propertyId],
    );

    const ownerHistory: OwnerPropertyRecord[] = assocRes.rows.map((row) => {
      const createdActor = resolveActorMetadata(row.created_by_user_id, 'Consultancy Staff');
      return {
        ownerPropertyId: row.owner_property_id,
        propertyId: row.property_id,
        ownerId: row.owner_id,
        ownerReference: row.owner_reference,
        ownerDisplayName: row.owner_display_name,
        ownerPhone: masked ? maskPhoneNumber(row.primary_phone) : row.primary_phone,
        ownerEmail: masked ? maskEmailAddress(row.primary_email) : row.primary_email,
        associationType: row.association_type,
        effectiveFrom: row.effective_from,
        effectiveTo: row.effective_to,
        ownershipShare: toNullableNumber(row.ownership_share),
        isPrimaryContact: Boolean(row.is_primary_contact),
        associationStatus: row.association_status,
        associationNotes: row.association_notes,
        createdAt: toIsoString(row.created_at),
        createdByName: createdActor.displayName,
      };
    });

    const currentOwner =
      ownerHistory.find((op) => op.associationStatus === 'Active' && op.isPrimaryContact) ??
      ownerHistory.find((op) => op.associationStatus === 'Active') ??
      null;

    const images = await this.fetchSortedPropertyImages(db, propertyId);

    const statusRes = await db.query<DbStatusHistoryRow>(
      `SELECT
        status_history_id, actor_user_id, previous_status, new_status, changed_at, change_reason
       FROM status_history
       WHERE entity_type = 'Property' AND entity_record_id = $1
       ORDER BY changed_at DESC`,
      [propertyId],
    );

    const auditRes = await db.query<DbAuditEventRow>(
      `SELECT
        audit_event_id, actor_user_id, event_type, event_at, after_value, event_description
       FROM audit_event
       WHERE entity_type = 'Property' AND entity_record_id = $1
       ORDER BY event_at DESC`,
      [propertyId],
    );

    const activityHistory: PropertyActivityEntry[] = [
      ...statusRes.rows.map((row): PropertyActivityEntry => {
        const actorInfo = resolveActorMetadata(row.actor_user_id, 'Consultancy Staff', 'Staff');
        return {
          id: row.status_history_id,
          kind: 'STATUS_CHANGE',
          eventType: 'STATUS_TRANSITION',
          actorName: actorInfo.displayName,
          actorRole: actorInfo.roleName,
          timestamp: toIsoString(row.changed_at),
          summary: `Status changed from "${row.previous_status ?? 'None'}" to "${row.new_status}".`,
          previousStatus: row.previous_status,
          newStatus: row.new_status,
          reason: row.change_reason,
        };
      }),
      ...auditRes.rows.map((row): PropertyActivityEntry => {
        const actorInfo = resolveActorMetadata(row.actor_user_id, 'Consultancy Staff', 'Staff');
        const afterActorName =
          typeof row.after_value?.actorName === 'string'
            ? row.after_value.actorName
            : actorInfo.displayName;
        const afterActorRole =
          typeof row.after_value?.actorRole === 'string'
            ? row.after_value.actorRole
            : actorInfo.roleName;
        return {
          id: row.audit_event_id,
          kind: 'AUDIT_EVENT',
          eventType: row.event_type,
          actorName: afterActorName,
          actorRole: afterActorRole,
          timestamp: toIsoString(row.event_at),
          summary: row.event_description ?? row.event_type,
        };
      }),
    ].sort((a, b) => new Date(b.timestamp).getTime() - new Date(a.timestamp).getTime());

    return {
      meta: PG_PERSISTENCE_META,
      property: prop,
      currentOwner,
      ownerHistory,
      images,
      activityHistory,
      allowedNextStatuses: getAllowedStatusTransitionsForProperty(
        prop.propertyStatus,
        prop.listingType,
        actor.roleCode,
      ),
      relatedModules: {
        enquiriesCount: 0,
        negotiationsCount: 0,
        transactionsCount: 0,
        statusNote:
          'Related Enquiries, Negotiations, and Transactions modules are scheduled for later stages. No live linked records exist yet.',
      },
    };
  }

  private async generateUniquePropertyReference(client: PoolClient): Promise<string> {
    const year = new Date().getFullYear();
    const prefix = `PRP-${year}-`;
    const res = await client.query<{ property_reference: string }>(
      `SELECT property_reference
       FROM property
       WHERE property_reference LIKE $1`,
      [`${prefix}%`],
    );

    let maxSeq = 90;
    for (const row of res.rows) {
      const suffix = row.property_reference.slice(prefix.length);
      if (/^\d+$/.test(suffix)) {
        maxSeq = Math.max(maxSeq, Number.parseInt(suffix, 10));
      }
    }

    return `${prefix}${String(maxSeq + 1).padStart(4, '0')}`;
  }

  private async insertAuditEvent(
    client: PoolClient,
    params: {
      actor: ActorContext;
      eventType: string;
      entityType: 'Property' | 'Owner';
      entityRecordId: string;
      summary: string;
    },
  ): Promise<void> {
    await client.query(
      `INSERT INTO audit_event (
        audit_event_id, actor_user_id, event_type, entity_type, entity_record_id,
        after_value, event_description, source
      ) VALUES ($1, $2, $3, $4, $5, $6::jsonb, $7, 'api')`,
      [
        crypto.randomUUID(),
        toDbActorUuid(params.actor.userId),
        params.eventType,
        params.entityType,
        params.entityRecordId,
        JSON.stringify({
          actorUserId: params.actor.userId,
          actorName: params.actor.displayName,
          actorRole: params.actor.roleName,
        }),
        params.summary,
      ],
    );
  }
}
