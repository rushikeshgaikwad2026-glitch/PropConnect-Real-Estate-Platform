import crypto from 'node:crypto';
import type { Pool, PoolClient } from 'pg';
import { isValidUuid, resolveActorMetadata, toDbActorUuid } from '../db/actorMapping.ts';
import { mapPgErrorToAppError } from '../db/pgErrors.ts';
import { AppError } from '../middleware/errorHandler.ts';
import {
  maskEmailAddress,
  maskPhoneNumber,
  normalizePhoneForMatch,
} from '../services/ownerValidation.ts';
import type {
  ChangeOwnerStatusInput,
  CreateOwnerInput,
  CreateOwnerPropertyAssociationInput,
  DuplicatePartyCandidate,
  OwnerActivityEntry,
  OwnerActorContext,
  OwnerDetailResponse,
  OwnerListItem,
  OwnerListQuery,
  OwnerListResponse,
  OwnerPropertySummary,
  OwnerRoleRecord,
  OwnerStatus,
  OwnerType,
  PartyRecord,
  PartyType,
  PreferredContactMethod,
  PropertyLookupOption,
  PropertyOwnerAssociationsResponse,
  UpdateOwnerInput,
  UpdateOwnerPropertyAssociationInput,
} from '../types/owner.ts';
import type {
  OwnerAssociationType,
  OwnerPropertyRecord,
  PersistenceMetadata,
} from '../types/property.ts';
import type { OwnerRepository } from './ownerRepository.ts';
import { PG_PERSISTENCE_META } from './pgPropertyRepository.ts';

interface DbPartyRow {
  party_id: string;
  party_type: PartyType;
  display_name: string;
  first_name: string | null;
  middle_name: string | null;
  last_name: string | null;
  organization_name: string | null;
  primary_email: string | null;
  alternate_email: string | null;
  primary_phone: string | null;
  alternate_phone: string | null;
  address_line_1: string | null;
  address_line_2: string | null;
  locality: string | null;
  city: string | null;
  state: string | null;
  postal_code: string | null;
  country: string;
  record_status: 'Active' | 'Inactive';
  created_at: Date | string;
  created_by_user_id: string | null;
  updated_at: Date | string | null;
  updated_by_user_id: string | null;
}

interface DbOwnerRow {
  owner_id: string;
  party_id: string;
  owner_reference: string;
  owner_type: OwnerType;
  owner_status: OwnerStatus;
  owner_since: string | null;
  preferred_contact_method: PreferredContactMethod | null;
  preferred_contact_time: string | null;
  communication_notes: string | null;
  source: string | null;
  contact_person_name: string | null;
  notes: string | null;
  version: number;
  created_at: Date | string;
  created_by_user_id: string | null;
  updated_at: Date | string | null;
  updated_by_user_id: string | null;
}

interface DbOwnerJoinedListRow extends DbOwnerRow {
  party_type: PartyType;
  display_name: string;
  primary_phone: string | null;
  primary_email: string | null;
  locality: string | null;
  city: string | null;
  active_property_count: string | number;
  total_association_count: string | number;
}

interface DbOwnerPropertyWithPropRow {
  owner_property_id: string;
  property_id: string;
  property_reference: string;
  property_title: string;
  property_type: string;
  listing_type: string;
  locality: string;
  city: string;
  property_status: string;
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

interface DbPropertyOwnerRow {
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

interface DbStatusHistoryRow {
  status_history_id: string;
  actor_user_id: string | null;
  previous_status: string | null;
  new_status: string;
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

function toIsoString(value: Date | string | null | undefined): string {
  if (!value) return new Date().toISOString();
  return value instanceof Date ? value.toISOString() : new Date(value).toISOString();
}

function toNullableIsoString(value: Date | string | null | undefined): string | null {
  if (!value) return null;
  return toIsoString(value);
}

function toNullableNumber(value: string | number | null | undefined): number | null {
  if (value === null || value === undefined) return null;
  const parsed = typeof value === 'number' ? value : Number(value);
  return Number.isFinite(parsed) ? parsed : null;
}

function shouldMaskContacts(actor: OwnerActorContext): boolean {
  return actor.roleCode === 'ADMINISTRATOR';
}

function canActorEditOwnerRecord(
  createdByDbUuid: string | null,
  actor: OwnerActorContext,
): boolean {
  if (actor.roleCode === 'SALES_MANAGER' || actor.roleCode === 'OPERATIONS_COORDINATOR') {
    return true;
  }
  if (actor.roleCode === 'REAL_ESTATE_AGENT') {
    const resolvedCreator = resolveActorMetadata(createdByDbUuid, 'Consultancy Staff');
    return resolvedCreator.userId === actor.userId;
  }
  return false;
}

function mapPartyRow(row: DbPartyRow, hasOwnerRole: boolean): PartyRecord {
  const createdActor = resolveActorMetadata(row.created_by_user_id, 'Consultancy Staff');
  const updatedActor = row.updated_by_user_id
    ? resolveActorMetadata(row.updated_by_user_id, 'Consultancy Staff')
    : null;

  return {
    partyId: row.party_id,
    partyType: row.party_type,
    displayName: row.display_name,
    firstName: row.first_name,
    middleName: row.middle_name,
    lastName: row.last_name,
    organizationName: row.organization_name,
    primaryEmail: row.primary_email,
    alternateEmail: row.alternate_email,
    primaryPhone: row.primary_phone,
    alternatePhone: row.alternate_phone,
    addressLine1: row.address_line_1,
    addressLine2: row.address_line_2,
    locality: row.locality,
    city: row.city,
    state: row.state,
    postalCode: row.postal_code,
    country: row.country,
    recordStatus: row.record_status,
    createdAt: toIsoString(row.created_at),
    createdByUserId: createdActor.userId,
    createdByName: createdActor.displayName,
    updatedAt: toNullableIsoString(row.updated_at),
    updatedByUserId: updatedActor ? updatedActor.userId : null,
    updatedByName: updatedActor ? updatedActor.displayName : null,
    existingRoles: hasOwnerRole ? ['Owner'] : [],
  };
}

function mapOwnerRow(row: DbOwnerRow): OwnerRoleRecord {
  const createdActor = resolveActorMetadata(row.created_by_user_id, 'Consultancy Staff');
  const updatedActor = row.updated_by_user_id
    ? resolveActorMetadata(row.updated_by_user_id, 'Consultancy Staff')
    : null;

  return {
    ownerId: row.owner_id,
    partyId: row.party_id,
    ownerReference: row.owner_reference,
    ownerType: row.owner_type,
    ownerStatus: row.owner_status,
    ownerSince: row.owner_since,
    preferredContactMethod: row.preferred_contact_method,
    preferredContactTime: row.preferred_contact_time,
    communicationNotes: row.communication_notes,
    source: row.source,
    contactPersonName: row.contact_person_name,
    notes: row.notes,
    version: row.version,
    isDemoRecord: row.owner_reference.startsWith('OWN-DEMO-'),
    createdAt: toIsoString(row.created_at),
    createdByUserId: createdActor.userId,
    createdByName: createdActor.displayName,
    updatedAt: toNullableIsoString(row.updated_at),
    updatedByUserId: updatedActor ? updatedActor.userId : null,
    updatedByName: updatedActor ? updatedActor.displayName : null,
  };
}

export class PgOwnerRepository implements OwnerRepository {
  private readonly pool: Pool;

  constructor(pool: Pool) {
    this.pool = pool;
  }

  public getPersistenceMeta(): PersistenceMetadata {
    return PG_PERSISTENCE_META;
  }

  public async listOwnersDetailed(
    query: OwnerListQuery,
    actor: OwnerActorContext,
  ): Promise<OwnerListResponse> {
    try {
      const search = query.search?.trim() ?? '';
      const statusFilter = query.status?.trim() ?? '';
      const typeFilter = query.ownerType?.trim() ?? '';
      const locationFilter = query.location?.trim() ?? '';
      const assocFilter = query.propertyAssociation?.trim() ?? '';
      const masked = shouldMaskContacts(actor);

      const conditions: string[] = [];
      const params: unknown[] = [];

      if (search) {
        params.push(`%${search}%`);
        const searchIdx = params.length;
        const normalizedDigits = normalizePhoneForMatch(search);
        let phoneClause = '';
        if (normalizedDigits) {
          params.push(`%${normalizedDigits}%`);
          phoneClause = `OR regexp_replace(COALESCE(pa.primary_phone, ''), '\\D', '', 'g') LIKE $${params.length}`;
        }

        conditions.push(
          `(o.owner_reference ILIKE $${searchIdx}
            OR pa.display_name ILIKE $${searchIdx}
            OR COALESCE(pa.organization_name, '') ILIKE $${searchIdx}
            OR COALESCE(o.contact_person_name, '') ILIKE $${searchIdx}
            OR COALESCE(pa.primary_email, '') ILIKE $${searchIdx}
            OR COALESCE(pa.primary_phone, '') ILIKE $${searchIdx}
            ${phoneClause}
            OR EXISTS (
              SELECT 1
              FROM owner_property op_s
              INNER JOIN property pr_s ON pr_s.property_id = op_s.property_id
              WHERE op_s.owner_id = o.owner_id
                AND pr_s.property_reference ILIKE $${searchIdx}
            ))`,
        );
      }

      if (statusFilter && statusFilter !== 'ALL') {
        params.push(statusFilter);
        conditions.push(`o.owner_status = $${params.length}`);
      }

      if (typeFilter && typeFilter !== 'ALL') {
        params.push(typeFilter);
        conditions.push(`o.owner_type = $${params.length}`);
      }

      if (locationFilter && locationFilter.toLowerCase() !== 'all') {
        params.push(locationFilter);
        conditions.push(
          `(LOWER(COALESCE(pa.locality, '')) = LOWER($${params.length}) OR LOWER(COALESCE(pa.city, '')) = LOWER($${params.length}))`,
        );
      }

      if (assocFilter === 'HAS_PROPERTY') {
        conditions.push(
          `EXISTS (SELECT 1 FROM owner_property op_a WHERE op_a.owner_id = o.owner_id AND op_a.association_status = 'Active')`,
        );
      } else if (assocFilter === 'NO_PROPERTY') {
        conditions.push(
          `NOT EXISTS (SELECT 1 FROM owner_property op_a WHERE op_a.owner_id = o.owner_id)`,
        );
      } else if (assocFilter === 'WITHOUT_ACTIVE') {
        conditions.push(
          `NOT EXISTS (SELECT 1 FROM owner_property op_a WHERE op_a.owner_id = o.owner_id AND op_a.association_status = 'Active')`,
        );
      }

      const whereSql = conditions.length > 0 ? `WHERE ${conditions.join(' AND ')}` : '';

      const countRes = await this.pool.query<{ total: string }>(
        `SELECT COUNT(*)::text AS total
         FROM owner o
         INNER JOIN party pa ON pa.party_id = o.party_id
         ${whereSql}`,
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
      const limitIdx = listParams.length - 1;
      const offsetIdx = listParams.length;

      const rowsRes = await this.pool.query<DbOwnerJoinedListRow>(
        `SELECT
          o.owner_id,
          o.party_id,
          o.owner_reference,
          o.owner_type,
          o.owner_status,
          TO_CHAR(o.owner_since, 'YYYY-MM-DD') AS owner_since,
          o.preferred_contact_method,
          o.preferred_contact_time,
          o.communication_notes,
          o.source,
          o.contact_person_name,
          o.notes,
          o.version,
          o.created_at,
          o.created_by_user_id,
          o.updated_at,
          o.updated_by_user_id,
          pa.party_type,
          pa.display_name,
          pa.primary_phone,
          pa.primary_email,
          pa.locality,
          pa.city,
          COALESCE(counts.active_cnt, 0) AS active_property_count,
          COALESCE(counts.total_cnt, 0) AS total_association_count
        FROM owner o
        INNER JOIN party pa ON pa.party_id = o.party_id
        LEFT JOIN LATERAL (
          SELECT
            COUNT(*) FILTER (WHERE op.association_status = 'Active')::int AS active_cnt,
            COUNT(*)::int AS total_cnt
          FROM owner_property op
          WHERE op.owner_id = o.owner_id
        ) counts ON TRUE
        ${whereSql}
        ORDER BY COALESCE(o.updated_at, o.created_at) DESC, o.created_at DESC
        LIMIT $${limitIdx} OFFSET $${offsetIdx}`,
        listParams,
      );

      const locRes = await this.pool.query<{ loc: string }>(
        `SELECT DISTINCT COALESCE(NULLIF(pa.locality, ''), pa.city) AS loc
         FROM owner o
         INNER JOIN party pa ON pa.party_id = o.party_id
         WHERE COALESCE(NULLIF(pa.locality, ''), pa.city) IS NOT NULL
         ORDER BY loc ASC`,
      );

      const items: OwnerListItem[] = rowsRes.rows.map((row) => ({
        ownerId: row.owner_id,
        partyId: row.party_id,
        ownerReference: row.owner_reference,
        displayName: row.display_name,
        ownerType: row.owner_type,
        partyType: row.party_type,
        contactPersonName: row.contact_person_name,
        primaryPhone: masked ? maskPhoneNumber(row.primary_phone) : row.primary_phone,
        primaryEmail: masked ? maskEmailAddress(row.primary_email) : row.primary_email,
        contactMasked: masked,
        locality: row.locality,
        city: row.city,
        activePropertyCount: Number(row.active_property_count ?? 0),
        totalAssociationCount: Number(row.total_association_count ?? 0),
        ownerStatus: row.owner_status,
        preferredContactMethod: row.preferred_contact_method,
        isDemoRecord: row.owner_reference.startsWith('OWN-DEMO-'),
        canEdit: canActorEditOwnerRecord(row.created_by_user_id, actor),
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
        availableLocations: locRes.rows.map((r) => r.loc),
        accessNotice: masked
          ? 'System Administrator oversight view: personal phone numbers and emails are masked per PC-SD-030 (SOD-001) and UXD-042.'
          : null,
      };
    } catch (error) {
      throw mapPgErrorToAppError(error, 'listing owners');
    }
  }

  public async getOwnerDetails(
    ownerId: string,
    actor: OwnerActorContext,
  ): Promise<OwnerDetailResponse> {
    if (!isValidUuid(ownerId)) {
      throw new AppError(404, 'ERR-006', `Owner record "${ownerId}" was not found.`);
    }

    try {
      return await this.buildOwnerDetailResponse(this.pool, ownerId, actor);
    } catch (error) {
      throw mapPgErrorToAppError(error, 'fetching owner details');
    }
  }

  public async checkDuplicateParties(params: {
    displayName?: string;
    firstName?: string;
    lastName?: string;
    organizationName?: string;
    primaryPhone?: string;
    primaryEmail?: string;
    excludePartyId?: string;
  }): Promise<DuplicatePartyCandidate[]> {
    try {
      return await this.findDuplicateParties(this.pool, params);
    } catch (error) {
      throw mapPgErrorToAppError(error, 'checking duplicate parties');
    }
  }

  public async createOwner(
    input: CreateOwnerInput,
    actor: OwnerActorContext,
  ): Promise<OwnerDetailResponse> {
    const client = await this.pool.connect();

    try {
      await client.query('BEGIN');

      const dbActorId = toDbActorUuid(actor.userId);
      let targetPartyId: string;
      let targetDisplayName: string;
      let linkedExistingParty = false;

      if (input.existingPartyId) {
        if (!isValidUuid(input.existingPartyId)) {
          throw new AppError(404, 'ERR-006', `Selected Party "${input.existingPartyId}" was not found.`);
        }

        const partyRes = await client.query<DbPartyRow>(
          `SELECT * FROM party WHERE party_id = $1 FOR UPDATE`,
          [input.existingPartyId],
        );
        const existingParty = partyRes.rows[0];
        if (!existingParty) {
          throw new AppError(404, 'ERR-006', `Selected Party "${input.existingPartyId}" was not found.`);
        }

        const existingRoleRes = await client.query<{ owner_id: string; owner_reference: string }>(
          `SELECT owner_id, owner_reference FROM owner WHERE party_id = $1`,
          [existingParty.party_id],
        );
        const existingRole = existingRoleRes.rows[0];
        if (existingRole) {
          throw new AppError(
            409,
            'ERR-004',
            `Party "${existingParty.display_name}" already holds Owner role "${existingRole.owner_reference}" (DMD-BR-005). Open or edit the existing owner record instead.`,
            {
              existingOwnerId: existingRole.owner_id,
              existingOwnerReference: existingRole.owner_reference,
            },
          );
        }

        linkedExistingParty = true;
        targetPartyId = existingParty.party_id;
        targetDisplayName = input.displayName ?? existingParty.display_name;

        await client.query(
          `UPDATE party
           SET party_type = $2,
               display_name = $3,
               first_name = $4,
               middle_name = $5,
               last_name = $6,
               organization_name = $7,
               primary_phone = $8,
               alternate_phone = $9,
               primary_email = $10,
               alternate_email = $11,
               address_line_1 = $12,
               address_line_2 = $13,
               locality = $14,
               city = $15,
               state = $16,
               postal_code = $17,
               country = $18,
               updated_at = NOW(),
               updated_by_user_id = $19
           WHERE party_id = $1`,
          [
            targetPartyId,
            input.partyType,
            targetDisplayName,
            input.partyType === 'Individual' ? (input.firstName ?? existingParty.first_name) : null,
            input.partyType === 'Individual' ? (input.middleName ?? existingParty.middle_name) : null,
            input.partyType === 'Individual' ? (input.lastName ?? existingParty.last_name) : null,
            input.partyType === 'Organization'
              ? (input.organizationName ?? existingParty.organization_name)
              : null,
            input.primaryPhone,
            input.alternatePhone ?? existingParty.alternate_phone,
            input.primaryEmail ?? existingParty.primary_email,
            input.alternateEmail ?? existingParty.alternate_email,
            input.addressLine1 ?? existingParty.address_line_1,
            input.addressLine2 ?? existingParty.address_line_2,
            input.locality ?? existingParty.locality,
            input.city ?? existingParty.city,
            input.state ?? existingParty.state,
            input.postalCode ?? existingParty.postal_code,
            input.country ?? existingParty.country,
            dbActorId,
          ],
        );
      } else {
        const potentialMatches = await this.findDuplicateParties(client, {
          displayName: input.displayName ?? undefined,
          firstName: input.firstName ?? undefined,
          lastName: input.lastName ?? undefined,
          organizationName: input.organizationName ?? undefined,
          primaryPhone: input.primaryPhone,
          primaryEmail: input.primaryEmail ?? undefined,
        });

        if (potentialMatches.length > 0 && !input.proceedWithNewParty) {
          throw new AppError(
            409,
            'ERR-004',
            'Potential duplicate Party match detected. Review the matching identity record: link to the existing Party (if it has no Owner role), open the existing Owner, or confirm a new distinct Party.',
            { potentialMatches },
          );
        }

        targetPartyId = crypto.randomUUID();
        targetDisplayName = input.displayName ?? 'Unnamed Party';

        await client.query(
          `INSERT INTO party (
            party_id, party_type, display_name, first_name, middle_name, last_name,
            organization_name, primary_email, alternate_email, primary_phone, alternate_phone,
            address_line_1, address_line_2, locality, city, state, postal_code, country,
            record_status, created_by_user_id
          ) VALUES (
            $1, $2, $3, $4, $5, $6,
            $7, $8, $9, $10, $11,
            $12, $13, $14, $15, $16, $17, $18,
            'Active', $19
          )`,
          [
            targetPartyId,
            input.partyType,
            targetDisplayName,
            input.partyType === 'Individual' ? (input.firstName ?? null) : null,
            input.partyType === 'Individual' ? (input.middleName ?? null) : null,
            input.partyType === 'Individual' ? (input.lastName ?? null) : null,
            input.partyType === 'Organization' ? (input.organizationName ?? null) : null,
            input.primaryEmail ?? null,
            input.alternateEmail ?? null,
            input.primaryPhone,
            input.alternatePhone ?? null,
            input.addressLine1 ?? null,
            input.addressLine2 ?? null,
            input.locality ?? null,
            input.city ?? null,
            input.state ?? null,
            input.postalCode ?? null,
            input.country ?? 'India',
            dbActorId,
          ],
        );
      }

      const ownerId = crypto.randomUUID();
      const ownerReference = await this.generateUniqueOwnerReference(client);

      await client.query(
        `INSERT INTO owner (
          owner_id, party_id, owner_reference, owner_type, owner_status,
          owner_since, preferred_contact_method, preferred_contact_time,
          communication_notes, source, contact_person_name, notes,
          version, created_by_user_id
        ) VALUES (
          $1, $2, $3, $4, $5,
          COALESCE($6::date, CURRENT_DATE), $7, $8,
          $9, $10, $11, $12,
          1, $13
        )`,
        [
          ownerId,
          targetPartyId,
          ownerReference,
          input.ownerType,
          input.ownerStatus,
          input.ownerSince ?? null,
          input.preferredContactMethod ?? null,
          input.preferredContactTime ?? null,
          input.communicationNotes ?? null,
          input.source ?? null,
          input.contactPersonName ?? null,
          input.notes ?? null,
          dbActorId,
        ],
      );

      await this.insertAuditEvent(client, {
        actor,
        eventType: linkedExistingParty ? 'OWNER_ROLE_LINKED_TO_PARTY' : 'OWNER_CREATED',
        entityType: 'Owner',
        entityRecordId: ownerId,
        summary: linkedExistingParty
          ? `Added Owner role ${ownerReference} (${input.ownerType}) to existing shared Party "${targetDisplayName}" without duplicating identity.`
          : `Created Owner ${ownerReference} (${input.ownerType}) with shared Party "${targetDisplayName}".`,
      });

      const detail = await this.buildOwnerDetailResponse(client, ownerId, actor);
      await client.query('COMMIT');
      return detail;
    } catch (error) {
      await client.query('ROLLBACK');
      throw mapPgErrorToAppError(error, 'creating owner');
    } finally {
      client.release();
    }
  }

  public async updateOwner(
    ownerId: string,
    input: UpdateOwnerInput,
    actor: OwnerActorContext,
  ): Promise<OwnerDetailResponse> {
    if (!isValidUuid(ownerId)) {
      throw new AppError(404, 'ERR-006', `Owner record "${ownerId}" was not found.`);
    }

    const client = await this.pool.connect();

    try {
      await client.query('BEGIN');

      const ownerRes = await client.query<DbOwnerRow>(
        `SELECT
          owner_id, party_id, owner_reference, owner_type, owner_status,
          TO_CHAR(owner_since, 'YYYY-MM-DD') AS owner_since,
          preferred_contact_method, preferred_contact_time, communication_notes,
          source, contact_person_name, notes, version,
          created_at, created_by_user_id, updated_at, updated_by_user_id
         FROM owner
         WHERE owner_id = $1
         FOR UPDATE`,
        [ownerId],
      );
      const owner = ownerRes.rows[0];
      if (!owner) {
        throw new AppError(404, 'ERR-006', `Owner record "${ownerId}" was not found.`);
      }

      if (!canActorEditOwnerRecord(owner.created_by_user_id, actor)) {
        throw new AppError(
          403,
          'ERR-002',
          'Access denied. Real Estate Agents may only edit owner records they registered; contact a Sales Manager or Operations Coordinator.',
        );
      }

      if (owner.version !== input.version) {
        throw new AppError(
          409,
          'ERR-007',
          `Concurrency conflict: Owner ${owner.owner_reference} was modified by another user (expected version ${input.version}, current version ${owner.version}). Reload before saving.`,
        );
      }

      const partyRes = await client.query<DbPartyRow>(
        `SELECT * FROM party WHERE party_id = $1 FOR UPDATE`,
        [owner.party_id],
      );
      const party = partyRes.rows[0];
      if (!party) {
        throw new AppError(500, 'ERR-006', `Linked Party record for owner "${ownerId}" is missing.`);
      }

      const requestedStatus = input.ownerStatus ?? owner.owner_status;
      if (
        requestedStatus !== owner.owner_status &&
        actor.roleCode !== 'SALES_MANAGER' &&
        actor.roleCode !== 'OPERATIONS_COORDINATOR'
      ) {
        throw new AppError(
          403,
          'ERR-002',
          'Only a Sales Manager or Operations Coordinator may change Owner lifecycle status.',
        );
      }

      const contactChanged =
        party.primary_phone !== input.primaryPhone ||
        party.alternate_phone !== (input.alternatePhone ?? null) ||
        party.primary_email !== (input.primaryEmail ?? null) ||
        party.alternate_email !== (input.alternateEmail ?? null);

      const dbActorId = toDbActorUuid(actor.userId);

      await client.query(
        `UPDATE party
         SET party_type = $2,
             display_name = $3,
             first_name = $4,
             middle_name = $5,
             last_name = $6,
             organization_name = $7,
             primary_phone = $8,
             alternate_phone = $9,
             primary_email = $10,
             alternate_email = $11,
             address_line_1 = $12,
             address_line_2 = $13,
             locality = $14,
             city = $15,
             state = $16,
             postal_code = $17,
             country = $18,
             updated_at = NOW(),
             updated_by_user_id = $19
         WHERE party_id = $1`,
        [
          party.party_id,
          input.partyType,
          input.displayName ?? party.display_name,
          input.partyType === 'Individual' ? (input.firstName ?? null) : null,
          input.partyType === 'Individual' ? (input.middleName ?? null) : null,
          input.partyType === 'Individual' ? (input.lastName ?? null) : null,
          input.partyType === 'Organization' ? (input.organizationName ?? null) : null,
          input.primaryPhone,
          input.alternatePhone ?? null,
          input.primaryEmail ?? null,
          input.alternateEmail ?? null,
          input.addressLine1 ?? null,
          input.addressLine2 ?? null,
          input.locality ?? null,
          input.city ?? null,
          input.state ?? null,
          input.postalCode ?? null,
          input.country ?? 'India',
          dbActorId,
        ],
      );

      const updateOwnerRes = await client.query<{ version: number }>(
        `UPDATE owner
         SET owner_type = $2,
             owner_status = $3,
             preferred_contact_method = $4,
             preferred_contact_time = $5,
             communication_notes = $6,
             source = $7,
             contact_person_name = $8,
             notes = $9,
             version = version + 1,
             updated_at = NOW(),
             updated_by_user_id = $10
         WHERE owner_id = $1 AND version = $11
         RETURNING version`,
        [
          ownerId,
          input.ownerType,
          requestedStatus,
          input.preferredContactMethod ?? null,
          input.preferredContactTime ?? null,
          input.communicationNotes ?? null,
          input.source ?? null,
          input.contactPersonName ?? null,
          input.notes ?? null,
          dbActorId,
          input.version,
        ],
      );

      if (updateOwnerRes.rowCount === 0) {
        throw new AppError(
          409,
          'ERR-007',
          `Concurrency conflict: Owner ${owner.owner_reference} was modified by another user. Reload before saving.`,
        );
      }

      const nextVersion = updateOwnerRes.rows[0].version;
      await this.insertAuditEvent(client, {
        actor,
        eventType: contactChanged ? 'OWNER_CONTACT_AND_PROFILE_UPDATED' : 'OWNER_UPDATED',
        entityType: 'Owner',
        entityRecordId: ownerId,
        summary: contactChanged
          ? `Updated owner role & shared Party contact details for ${owner.owner_reference} (version ${nextVersion}); property ownership history preserved.`
          : `Updated owner profile for ${owner.owner_reference} (version ${nextVersion}).`,
      });

      if (requestedStatus !== owner.owner_status) {
        await client.query(
          `INSERT INTO status_history (
            status_history_id, actor_user_id, entity_type, entity_record_id,
            previous_status, new_status, change_reason
          ) VALUES ($1, $2, 'Owner', $3, $4, $5, NULL)`,
          [crypto.randomUUID(), dbActorId, ownerId, owner.owner_status, requestedStatus],
        );
      }

      const detail = await this.buildOwnerDetailResponse(client, ownerId, actor);
      await client.query('COMMIT');
      return detail;
    } catch (error) {
      await client.query('ROLLBACK');
      throw mapPgErrorToAppError(error, 'updating owner');
    } finally {
      client.release();
    }
  }

  public async changeOwnerStatus(
    ownerId: string,
    input: ChangeOwnerStatusInput,
    actor: OwnerActorContext,
  ): Promise<OwnerDetailResponse> {
    if (!isValidUuid(ownerId)) {
      throw new AppError(404, 'ERR-006', `Owner record "${ownerId}" was not found.`);
    }

    const client = await this.pool.connect();

    try {
      await client.query('BEGIN');

      const ownerRes = await client.query<{
        owner_id: string;
        owner_reference: string;
        owner_status: OwnerStatus;
        version: number;
      }>(
        `SELECT owner_id, owner_reference, owner_status, version
         FROM owner
         WHERE owner_id = $1
         FOR UPDATE`,
        [ownerId],
      );
      const owner = ownerRes.rows[0];
      if (!owner) {
        throw new AppError(404, 'ERR-006', `Owner record "${ownerId}" was not found.`);
      }

      if (owner.version !== input.version) {
        throw new AppError(
          409,
          'ERR-007',
          `Concurrency conflict: Owner ${owner.owner_reference} was modified by another user (expected version ${input.version}, current version ${owner.version}). Reload before changing status.`,
        );
      }

      const dbActorId = toDbActorUuid(actor.userId);
      const updateRes = await client.query(
        `UPDATE owner
         SET owner_status = $2,
             version = version + 1,
             updated_at = NOW(),
             updated_by_user_id = $3
         WHERE owner_id = $1 AND version = $4`,
        [ownerId, input.newStatus, dbActorId, input.version],
      );

      if (updateRes.rowCount === 0) {
        throw new AppError(
          409,
          'ERR-007',
          `Concurrency conflict: Owner ${owner.owner_reference} was modified concurrently. Reload before changing status.`,
        );
      }

      await client.query(
        `INSERT INTO status_history (
          status_history_id, actor_user_id, entity_type, entity_record_id,
          previous_status, new_status, change_reason
        ) VALUES ($1, $2, 'Owner', $3, $4, $5, $6)`,
        [
          crypto.randomUUID(),
          dbActorId,
          ownerId,
          owner.owner_status,
          input.newStatus,
          input.reason ?? null,
        ],
      );

      const detail = await this.buildOwnerDetailResponse(client, ownerId, actor);
      await client.query('COMMIT');
      return detail;
    } catch (error) {
      await client.query('ROLLBACK');
      throw mapPgErrorToAppError(error, 'changing owner status');
    } finally {
      client.release();
    }
  }

  public async getOwnerProperties(
    ownerId: string,
    _actor: OwnerActorContext,
  ): Promise<{
    meta: PersistenceMetadata;
    ownerId: string;
    ownerReference: string;
    currentProperties: OwnerPropertySummary[];
    ownershipHistory: OwnerPropertySummary[];
  }> {
    if (!isValidUuid(ownerId)) {
      throw new AppError(404, 'ERR-006', `Owner record "${ownerId}" was not found.`);
    }

    try {
      const ownerRes = await this.pool.query<{ owner_id: string; owner_reference: string }>(
        `SELECT owner_id, owner_reference FROM owner WHERE owner_id = $1`,
        [ownerId],
      );
      const owner = ownerRes.rows[0];
      if (!owner) {
        throw new AppError(404, 'ERR-006', `Owner record "${ownerId}" was not found.`);
      }

      const history = await this.fetchOwnerPropertySummaries(this.pool, owner.owner_id);
      return {
        meta: PG_PERSISTENCE_META,
        ownerId: owner.owner_id,
        ownerReference: owner.owner_reference,
        currentProperties: history.filter((item) => item.associationStatus === 'Active'),
        ownershipHistory: history,
      };
    } catch (error) {
      throw mapPgErrorToAppError(error, 'fetching owner properties');
    }
  }

  public async listPropertiesForAssociation(search?: string): Promise<PropertyLookupOption[]> {
    try {
      const params: unknown[] = [];
      let whereSql = '';
      const q = search?.trim();
      if (q) {
        params.push(`%${q}%`);
        whereSql = `WHERE p.property_reference ILIKE $1 OR p.property_title ILIKE $1 OR p.locality ILIKE $1`;
      }

      const res = await this.pool.query<{
        property_id: string;
        property_reference: string;
        property_title: string;
        property_type: string;
        listing_type: string;
        locality: string;
        city: string;
        property_status: string;
        current_primary_owner_name: string | null;
      }>(
        `SELECT
          p.property_id,
          p.property_reference,
          p.property_title,
          p.property_type,
          p.listing_type,
          p.locality,
          p.city,
          p.property_status,
          active_owner.display_name AS current_primary_owner_name
        FROM property p
        LEFT JOIN LATERAL (
          SELECT pa.display_name
          FROM owner_property op
          INNER JOIN owner o ON o.owner_id = op.owner_id
          INNER JOIN party pa ON pa.party_id = o.party_id
          WHERE op.property_id = p.property_id AND op.association_status = 'Active'
          ORDER BY op.is_primary_contact DESC, op.effective_from DESC
          LIMIT 1
        ) active_owner ON TRUE
        ${whereSql}
        ORDER BY p.created_at DESC`,
        params,
      );

      return res.rows.map((row) => ({
        propertyId: row.property_id,
        propertyReference: row.property_reference,
        propertyTitle: row.property_title,
        propertyType: row.property_type,
        listingType: row.listing_type,
        locality: row.locality,
        city: row.city,
        propertyStatus: row.property_status,
        currentPrimaryOwnerName: row.current_primary_owner_name,
      }));
    } catch (error) {
      throw mapPgErrorToAppError(error, 'listing properties for association');
    }
  }

  public async getPropertyOwners(
    propertyId: string,
    actor: OwnerActorContext,
  ): Promise<PropertyOwnerAssociationsResponse> {
    if (!isValidUuid(propertyId)) {
      throw new AppError(404, 'ERR-006', `Property record "${propertyId}" was not found.`);
    }

    try {
      return await this.fetchPropertyOwnersResponse(this.pool, propertyId, actor);
    } catch (error) {
      throw mapPgErrorToAppError(error, 'fetching property owners');
    }
  }

  public async createPropertyOwnerAssociation(
    propertyId: string,
    input: CreateOwnerPropertyAssociationInput,
    actor: OwnerActorContext,
  ): Promise<PropertyOwnerAssociationsResponse> {
    if (!isValidUuid(propertyId)) {
      throw new AppError(404, 'ERR-006', `Property record "${propertyId}" was not found.`);
    }
    if (!isValidUuid(input.ownerId)) {
      throw new AppError(404, 'ERR-006', `Owner record "${input.ownerId}" was not found.`);
    }

    const client = await this.pool.connect();

    try {
      await client.query('BEGIN');

      const propRes = await client.query<{
        property_id: string;
        property_reference: string;
        property_title: string;
      }>(
        `SELECT property_id, property_reference, property_title
         FROM property
         WHERE property_id = $1
         FOR UPDATE`,
        [propertyId],
      );
      const prop = propRes.rows[0];
      if (!prop) {
        throw new AppError(404, 'ERR-006', `Property record "${propertyId}" was not found.`);
      }

      const ownerRes = await client.query<{
        owner_id: string;
        owner_reference: string;
        owner_status: OwnerStatus;
        display_name: string;
      }>(
        `SELECT o.owner_id, o.owner_reference, o.owner_status, pa.display_name
         FROM owner o
         INNER JOIN party pa ON pa.party_id = o.party_id
         WHERE o.owner_id = $1
         FOR UPDATE`,
        [input.ownerId],
      );
      const owner = ownerRes.rows[0];
      if (!owner) {
        throw new AppError(404, 'ERR-006', `Owner record "${input.ownerId}" was not found.`);
      }

      if (owner.owner_status !== 'Active') {
        throw new AppError(
          400,
          'ERR-005',
          `Owner ${owner.owner_reference} is currently Inactive and cannot be newly associated with a property.`,
          { fieldErrors: { ownerId: 'Only Active owners can be newly associated.' } },
        );
      }

      const duplicateActiveRes = await client.query(
        `SELECT 1 FROM owner_property
         WHERE property_id = $1 AND owner_id = $2 AND association_status = 'Active'`,
        [propertyId, owner.owner_id],
      );
      if (duplicateActiveRes.rowCount && duplicateActiveRes.rowCount > 0) {
        throw new AppError(
          409,
          'ERR-004',
          `Owner ${owner.owner_reference} (${owner.display_name}) already has an active association with ${prop.property_reference}.`,
        );
      }

      const wantsPrimary = Boolean(input.isPrimaryContact);
      const existingPrimaryRes = await client.query<{
        owner_property_id: string;
        owner_id: string;
        effective_from: string;
      }>(
        `SELECT owner_property_id, owner_id, TO_CHAR(effective_from, 'YYYY-MM-DD') AS effective_from
         FROM owner_property
         WHERE property_id = $1 AND association_status = 'Active' AND is_primary_contact = TRUE
         LIMIT 1
         FOR UPDATE`,
        [propertyId],
      );
      const existingPrimary = existingPrimaryRes.rows[0] ?? null;
      const dbActorId = toDbActorUuid(actor.userId);

      if (wantsPrimary && existingPrimary) {
        if (!input.replaceCurrentPrimary) {
          throw new AppError(
            409,
            'ERR-004',
            `Property ${prop.property_reference} already has an active primary contact. Choose Co-Owner / non-primary contact or confirm replacing the existing primary contact.`,
          );
        }

        const todayDate = new Date().toISOString().slice(0, 10);
        const closeDate =
          input.effectiveFrom >= existingPrimary.effective_from ? input.effectiveFrom : todayDate;

        // Close prior active primary first so uq_owner_property_primary_contact permits inserting the replacement
        await client.query(
          `UPDATE owner_property
           SET effective_to = $2::date,
               association_status = 'Historical',
               is_primary_contact = FALSE,
               updated_at = NOW(),
               updated_by_user_id = $3
           WHERE owner_property_id = $1`,
          [existingPrimary.owner_property_id, closeDate, dbActorId],
        );

        await this.insertAuditEvent(client, {
          actor,
          eventType: 'ASSOCIATION_ENDED',
          entityType: 'Owner',
          entityRecordId: existingPrimary.owner_id,
          summary: `Closed active association with ${prop.property_reference} (${prop.property_title}) effective ${closeDate} upon ownership reassignment.`,
        });
      }

      const isPrimary = wantsPrimary || !existingPrimary;
      await client.query(
        `INSERT INTO owner_property (
          owner_property_id, property_id, owner_id, association_type,
          effective_from, effective_to, ownership_share, is_primary_contact,
          association_status, association_notes, created_by_user_id
        ) VALUES (
          $1, $2, $3, $4,
          $5::date, NULL, $6, $7,
          'Active', $8, $9
        )`,
        [
          crypto.randomUUID(),
          propertyId,
          owner.owner_id,
          input.associationType,
          input.effectiveFrom,
          input.ownershipShare ?? null,
          isPrimary,
          input.associationNotes ?? null,
          dbActorId,
        ],
      );

      await this.insertAuditEvent(client, {
        actor,
        eventType: 'OWNER_ASSOCIATION_ADDED',
        entityType: 'Property',
        entityRecordId: propertyId,
        summary: `Associated ${owner.owner_reference} (${owner.display_name}) as ${input.associationType}${isPrimary ? ' (Primary Contact)' : ''}.`,
      });

      await this.insertAuditEvent(client, {
        actor,
        eventType: 'PROPERTY_ASSOCIATED',
        entityType: 'Owner',
        entityRecordId: owner.owner_id,
        summary: `Associated with ${prop.property_reference} (${prop.property_title}) as ${input.associationType} effective ${input.effectiveFrom}.`,
      });

      const response = await this.fetchPropertyOwnersResponse(client, propertyId, actor);
      await client.query('COMMIT');
      return response;
    } catch (error) {
      await client.query('ROLLBACK');
      throw mapPgErrorToAppError(error, 'creating property owner association');
    } finally {
      client.release();
    }
  }

  public async updatePropertyOwnerAssociation(
    propertyId: string,
    associationId: string,
    input: UpdateOwnerPropertyAssociationInput,
    actor: OwnerActorContext,
  ): Promise<PropertyOwnerAssociationsResponse> {
    if (!isValidUuid(propertyId)) {
      throw new AppError(404, 'ERR-006', `Property record "${propertyId}" was not found.`);
    }
    if (!isValidUuid(associationId)) {
      throw new AppError(
        404,
        'ERR-006',
        `Owner-property association "${associationId}" was not found.`,
      );
    }

    const client = await this.pool.connect();

    try {
      await client.query('BEGIN');

      const propRes = await client.query<{
        property_id: string;
        property_reference: string;
        property_title: string;
      }>(
        `SELECT property_id, property_reference, property_title
         FROM property
         WHERE property_id = $1
         FOR UPDATE`,
        [propertyId],
      );
      const prop = propRes.rows[0];
      if (!prop) {
        throw new AppError(404, 'ERR-006', `Property record "${propertyId}" was not found.`);
      }

      const rowRes = await client.query<{
        owner_property_id: string;
        owner_id: string;
        association_status: 'Active' | 'Historical' | 'Inactive';
        effective_from: string;
        owner_reference: string;
        display_name: string;
      }>(
        `SELECT
          op.owner_property_id,
          op.owner_id,
          op.association_status,
          TO_CHAR(op.effective_from, 'YYYY-MM-DD') AS effective_from,
          o.owner_reference,
          pa.display_name
         FROM owner_property op
         INNER JOIN owner o ON o.owner_id = op.owner_id
         INNER JOIN party pa ON pa.party_id = o.party_id
         WHERE op.property_id = $1 AND op.owner_property_id = $2
         FOR UPDATE OF op`,
        [propertyId, associationId],
      );
      const row = rowRes.rows[0];
      if (!row) {
        throw new AppError(
          404,
          'ERR-006',
          `Owner-property association "${associationId}" was not found on ${prop.property_reference}.`,
        );
      }

      const dbActorId = toDbActorUuid(actor.userId);

      if (input.action === 'end') {
        if (row.association_status !== 'Active') {
          throw new AppError(
            400,
            'ERR-005',
            'This ownership association is already closed in historical records.',
          );
        }

        const effectiveTo = input.effectiveTo ?? new Date().toISOString().slice(0, 10);
        if (effectiveTo < row.effective_from) {
          throw new AppError(
            400,
            'ERR-003',
            `Effective end date (${effectiveTo}) cannot precede start date (${row.effective_from}).`,
            { fieldErrors: { effectiveTo: 'End date cannot precede start date.' } },
          );
        }

        await client.query(
          `UPDATE owner_property
           SET effective_to = $2::date,
               association_status = 'Historical',
               is_primary_contact = FALSE,
               association_notes = CASE WHEN $3::boolean THEN $4 ELSE association_notes END,
               updated_at = NOW(),
               updated_by_user_id = $5
           WHERE owner_property_id = $1`,
          [
            associationId,
            effectiveTo,
            input.associationNotes !== undefined,
            input.associationNotes ?? null,
            dbActorId,
          ],
        );

        const remainingActive = await client.query<{
          owner_property_id: string;
          is_primary_contact: boolean;
        }>(
          `SELECT owner_property_id, is_primary_contact
           FROM owner_property
           WHERE property_id = $1 AND association_status = 'Active'
           ORDER BY created_at ASC`,
          [propertyId],
        );
        if (
          remainingActive.rows.length > 0 &&
          !remainingActive.rows.some((item) => item.is_primary_contact)
        ) {
          await client.query(
            `UPDATE owner_property
             SET is_primary_contact = TRUE
             WHERE owner_property_id = $1`,
            [remainingActive.rows[0].owner_property_id],
          );
        }

        await this.insertAuditEvent(client, {
          actor,
          eventType: 'OWNER_ASSOCIATION_ENDED',
          entityType: 'Property',
          entityRecordId: propertyId,
          summary: `Ended active association for ${row.owner_reference} (${row.display_name}) effective ${effectiveTo}; historical record retained.`,
        });

        await this.insertAuditEvent(client, {
          actor,
          eventType: 'ASSOCIATION_ENDED',
          entityType: 'Owner',
          entityRecordId: row.owner_id,
          summary: `Association with ${prop.property_reference} (${prop.property_title}) ended effective ${effectiveTo}; historical link retained.`,
        });

        const response = await this.fetchPropertyOwnersResponse(client, propertyId, actor);
        await client.query('COMMIT');
        return response;
      }

      // action === 'update'
      if (row.association_status !== 'Active') {
        throw new AppError(
          400,
          'ERR-005',
          'Historical ownership associations are immutable and cannot be overwritten.',
        );
      }

      if (input.isPrimaryContact === true) {
        // Clear existing primary first to satisfy uq_owner_property_primary_contact
        await client.query(
          `UPDATE owner_property
           SET is_primary_contact = FALSE
           WHERE property_id = $1
             AND association_status = 'Active'
             AND owner_property_id <> $2
             AND is_primary_contact = TRUE`,
          [propertyId, associationId],
        );
      }

      await client.query(
        `UPDATE owner_property
         SET is_primary_contact = CASE WHEN $2::boolean IS NOT NULL THEN $2::boolean ELSE is_primary_contact END,
             association_type = COALESCE($3, association_type),
             ownership_share = CASE WHEN $4::boolean THEN $5::numeric ELSE ownership_share END,
             association_notes = CASE WHEN $6::boolean THEN $7 ELSE association_notes END,
             updated_at = NOW(),
             updated_by_user_id = $8
         WHERE owner_property_id = $1`,
        [
          associationId,
          input.isPrimaryContact !== undefined ? input.isPrimaryContact : null,
          input.associationType ?? null,
          input.ownershipShare !== undefined,
          input.ownershipShare ?? null,
          input.associationNotes !== undefined,
          input.associationNotes ?? null,
          dbActorId,
        ],
      );

      await this.insertAuditEvent(client, {
        actor,
        eventType: 'OWNER_ASSOCIATION_UPDATED',
        entityType: 'Property',
        entityRecordId: propertyId,
        summary: `Updated active association metadata for ${row.owner_reference} (${row.display_name}).`,
      });

      await this.insertAuditEvent(client, {
        actor,
        eventType: 'ASSOCIATION_UPDATED',
        entityType: 'Owner',
        entityRecordId: row.owner_id,
        summary: `Updated association role/notes on ${prop.property_reference} (${prop.property_title}).`,
      });

      const response = await this.fetchPropertyOwnersResponse(client, propertyId, actor);
      await client.query('COMMIT');
      return response;
    } catch (error) {
      await client.query('ROLLBACK');
      throw mapPgErrorToAppError(error, 'updating property owner association');
    } finally {
      client.release();
    }
  }

  private async findDuplicateParties(
    db: Pool | PoolClient,
    params: {
      displayName?: string;
      firstName?: string;
      lastName?: string;
      organizationName?: string;
      primaryPhone?: string;
      primaryEmail?: string;
      excludePartyId?: string;
    },
  ): Promise<DuplicatePartyCandidate[]> {
    const phoneDigits = normalizePhoneForMatch(params.primaryPhone);
    const emailLower = params.primaryEmail?.trim().toLowerCase() ?? '';
    const fullName = (
      params.displayName?.trim() ||
      params.organizationName?.trim() ||
      [params.firstName, params.lastName].filter(Boolean).join(' ').trim()
    ).toLowerCase();

    if (!phoneDigits && !emailLower && !fullName) {
      return [];
    }

    const filterClauses: string[] = [];
    const queryParams: unknown[] = [];

    if (phoneDigits && phoneDigits.length >= 7) {
      queryParams.push(`%${phoneDigits}%`);
      const idx = queryParams.length;
      filterClauses.push(
        `regexp_replace(COALESCE(pa.primary_phone, ''), '\\D', '', 'g') LIKE $${idx}
         OR regexp_replace(COALESCE(pa.alternate_phone, ''), '\\D', '', 'g') LIKE $${idx}`,
      );
    }

    if (emailLower) {
      queryParams.push(emailLower);
      const idx = queryParams.length;
      filterClauses.push(
        `LOWER(COALESCE(pa.primary_email, '')) = $${idx}
         OR LOWER(COALESCE(pa.alternate_email, '')) = $${idx}`,
      );
    }

    if (fullName && fullName.length >= 3) {
      queryParams.push(`%${fullName}%`);
      const idx = queryParams.length;
      filterClauses.push(
        `LOWER(pa.display_name) ILIKE $${idx} OR LOWER(COALESCE(pa.organization_name, '')) ILIKE $${idx}`,
      );
    }

    if (filterClauses.length === 0) {
      return [];
    }

    let excludeClause = '';
    if (params.excludePartyId && isValidUuid(params.excludePartyId)) {
      queryParams.push(params.excludePartyId);
      excludeClause = `AND pa.party_id <> $${queryParams.length}`;
    }

    const res = await db.query<{
      party_id: string;
      party_type: PartyType;
      display_name: string;
      organization_name: string | null;
      primary_phone: string | null;
      alternate_phone: string | null;
      primary_email: string | null;
      alternate_email: string | null;
      city: string | null;
      locality: string | null;
      existing_owner_id: string | null;
      existing_owner_reference: string | null;
    }>(
      `SELECT
        pa.party_id,
        pa.party_type,
        pa.display_name,
        pa.organization_name,
        pa.primary_phone,
        pa.alternate_phone,
        pa.primary_email,
        pa.alternate_email,
        pa.city,
        pa.locality,
        o.owner_id AS existing_owner_id,
        o.owner_reference AS existing_owner_reference
      FROM party pa
      LEFT JOIN owner o ON o.party_id = pa.party_id
      WHERE (${filterClauses.join(' OR ')})
      ${excludeClause}`,
      queryParams,
    );

    const candidates: DuplicatePartyCandidate[] = [];
    for (const row of res.rows) {
      const reasons: string[] = [];
      const rowPrimaryDigits = normalizePhoneForMatch(row.primary_phone);
      const rowAltDigits = normalizePhoneForMatch(row.alternate_phone);

      if (
        phoneDigits &&
        phoneDigits.length >= 7 &&
        (rowPrimaryDigits === phoneDigits || rowAltDigits === phoneDigits)
      ) {
        reasons.push('Matching phone number');
      }

      if (
        emailLower &&
        (row.primary_email?.toLowerCase() === emailLower ||
          row.alternate_email?.toLowerCase() === emailLower)
      ) {
        reasons.push('Matching email address');
      }

      const cleanDisplayName = row.display_name
        .replace(/\s*\(Demo[^)]*\)\s*/gi, '')
        .trim()
        .toLowerCase();
      const orgLower = row.organization_name?.trim().toLowerCase() ?? '';
      if (
        fullName &&
        fullName.length >= 3 &&
        (cleanDisplayName === fullName ||
          row.display_name.toLowerCase() === fullName ||
          (orgLower && orgLower === fullName))
      ) {
        reasons.push('Matching party / organization name');
      }

      if (reasons.length > 0) {
        candidates.push({
          partyId: row.party_id,
          partyType: row.party_type,
          displayName: row.display_name,
          primaryPhone: row.primary_phone,
          primaryEmail: row.primary_email,
          city: row.city,
          locality: row.locality,
          existingOwnerId: row.existing_owner_id,
          existingOwnerReference: row.existing_owner_reference,
          existingRoles: row.existing_owner_id ? ['Owner'] : [],
          matchReasons: reasons,
        });
      }
    }

    return candidates;
  }

  private async fetchOwnerPropertySummaries(
    db: Pool | PoolClient,
    ownerId: string,
  ): Promise<OwnerPropertySummary[]> {
    const res = await db.query<DbOwnerPropertyWithPropRow>(
      `SELECT
        op.owner_property_id,
        op.property_id,
        pr.property_reference,
        pr.property_title,
        pr.property_type,
        pr.listing_type,
        pr.locality,
        pr.city,
        pr.property_status,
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
      INNER JOIN property pr ON pr.property_id = op.property_id
      WHERE op.owner_id = $1
      ORDER BY
        CASE WHEN op.association_status = 'Active' THEN 0 ELSE 1 END ASC,
        op.is_primary_contact DESC,
        op.effective_from DESC,
        op.created_at DESC`,
      [ownerId],
    );

    return res.rows.map((row) => {
      const createdActor = resolveActorMetadata(row.created_by_user_id, 'Consultancy Staff');
      return {
        ownerPropertyId: row.owner_property_id,
        propertyId: row.property_id,
        propertyReference: row.property_reference,
        propertyTitle: row.property_title,
        propertyType: row.property_type,
        listingType: row.listing_type,
        locality: row.locality,
        city: row.city,
        propertyStatus: row.property_status,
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
  }

  private async fetchPropertyOwnersResponse(
    db: Pool | PoolClient,
    propertyId: string,
    actor: OwnerActorContext,
  ): Promise<PropertyOwnerAssociationsResponse> {
    const propRes = await db.query<{
      property_id: string;
      property_reference: string;
      property_title: string;
    }>(
      `SELECT property_id, property_reference, property_title
       FROM property
       WHERE property_id = $1`,
      [propertyId],
    );
    const prop = propRes.rows[0];
    if (!prop) {
      throw new AppError(404, 'ERR-006', `Property record "${propertyId}" was not found.`);
    }

    const masked = shouldMaskContacts(actor);
    const rowsRes = await db.query<DbPropertyOwnerRow>(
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

    const history: OwnerPropertyRecord[] = rowsRes.rows.map((row) => {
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

    return {
      meta: PG_PERSISTENCE_META,
      propertyId: prop.property_id,
      propertyReference: prop.property_reference,
      propertyTitle: prop.property_title,
      currentOwners: history.filter((item) => item.associationStatus === 'Active'),
      history,
    };
  }

  private async buildOwnerDetailResponse(
    db: Pool | PoolClient,
    ownerId: string,
    actor: OwnerActorContext,
  ): Promise<OwnerDetailResponse> {
    const ownerRes = await db.query<DbOwnerRow>(
      `SELECT
        owner_id, party_id, owner_reference, owner_type, owner_status,
        TO_CHAR(owner_since, 'YYYY-MM-DD') AS owner_since,
        preferred_contact_method, preferred_contact_time, communication_notes,
        source, contact_person_name, notes, version,
        created_at, created_by_user_id, updated_at, updated_by_user_id
       FROM owner
       WHERE owner_id = $1`,
      [ownerId],
    );
    const ownerRow = ownerRes.rows[0];
    if (!ownerRow) {
      throw new AppError(404, 'ERR-006', `Owner record "${ownerId}" was not found.`);
    }

    const partyRes = await db.query<DbPartyRow>(
      `SELECT * FROM party WHERE party_id = $1`,
      [ownerRow.party_id],
    );
    const partyRow = partyRes.rows[0];
    if (!partyRow) {
      throw new AppError(500, 'ERR-006', `Linked Party record for owner "${ownerId}" is missing.`);
    }

    const owner = mapOwnerRow(ownerRow);
    const party = mapPartyRow(partyRow, true);
    const masked = shouldMaskContacts(actor);
    const partyCopy: PartyRecord = masked
      ? {
          ...party,
          primaryPhone: maskPhoneNumber(party.primaryPhone),
          alternatePhone: maskPhoneNumber(party.alternatePhone),
          primaryEmail: maskEmailAddress(party.primaryEmail),
          alternateEmail: maskEmailAddress(party.alternateEmail),
        }
      : party;

    const allAssociations = await this.fetchOwnerPropertySummaries(db, owner.ownerId);
    const currentProperties = allAssociations.filter((a) => a.associationStatus === 'Active');

    const statusRes = await db.query<DbStatusHistoryRow>(
      `SELECT
        status_history_id, actor_user_id, previous_status, new_status, changed_at, change_reason
       FROM status_history
       WHERE entity_type = 'Owner' AND entity_record_id = $1
       ORDER BY changed_at DESC`,
      [owner.ownerId],
    );

    const auditRes = await db.query<DbAuditEventRow>(
      `SELECT
        audit_event_id, actor_user_id, event_type, event_at, after_value, event_description
       FROM audit_event
       WHERE entity_type = 'Owner' AND entity_record_id = $1
       ORDER BY event_at DESC`,
      [owner.ownerId],
    );

    const activityHistory: OwnerActivityEntry[] = [
      ...statusRes.rows.map((row): OwnerActivityEntry => {
        const actorInfo = resolveActorMetadata(row.actor_user_id, 'Consultancy Staff', 'Staff');
        return {
          id: row.status_history_id,
          kind: 'STATUS_CHANGE',
          eventType: 'OWNER_STATUS_CHANGED',
          actorName: actorInfo.displayName,
          actorRole: actorInfo.roleName,
          timestamp: toIsoString(row.changed_at),
          summary: `Owner status changed from "${row.previous_status ?? 'None'}" to "${row.new_status}".`,
          reason: row.change_reason,
        };
      }),
      ...auditRes.rows.map((row): OwnerActivityEntry => {
        const actorInfo = resolveActorMetadata(row.actor_user_id, 'Consultancy Staff', 'Staff');
        const afterActorName =
          typeof row.after_value?.actorName === 'string'
            ? row.after_value.actorName
            : actorInfo.displayName;
        const afterActorRole =
          typeof row.after_value?.actorRole === 'string'
            ? row.after_value.actorRole
            : actorInfo.roleName;
        const isAssociationEvent = row.event_type.includes('ASSOCIATION') || row.event_type === 'PROPERTY_ASSOCIATED';
        return {
          id: row.audit_event_id,
          kind: isAssociationEvent ? 'ASSOCIATION_EVENT' : 'AUDIT_EVENT',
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
      owner,
      party: partyCopy,
      contactMasked: masked,
      canEdit: canActorEditOwnerRecord(ownerRow.created_by_user_id, actor),
      canChangeStatus:
        actor.roleCode === 'SALES_MANAGER' || actor.roleCode === 'OPERATIONS_COORDINATOR',
      canManageAssociations:
        actor.roleCode === 'SALES_MANAGER' || actor.roleCode === 'OPERATIONS_COORDINATOR',
      currentProperties,
      ownershipHistory: allAssociations,
      activityHistory,
      relatedModules: {
        enquiriesCount: 0,
        negotiationsCount: 0,
        transactionsCount: 0,
        statusNote:
          'Enquiries, Negotiations, and Transactions are scheduled in upcoming stages. Only verified Property and Ownership History records are shown.',
      },
    };
  }

  private async generateUniqueOwnerReference(client: PoolClient): Promise<string> {
    const year = new Date().getFullYear();
    const prefix = `OWN-${year}-`;
    const res = await client.query<{ owner_reference: string }>(
      `SELECT owner_reference
       FROM owner
       WHERE owner_reference LIKE $1`,
      [`${prefix}%`],
    );

    let maxSeq = 10;
    for (const row of res.rows) {
      const suffix = row.owner_reference.slice(prefix.length);
      if (/^\d+$/.test(suffix)) {
        maxSeq = Math.max(maxSeq, Number.parseInt(suffix, 10));
      }
    }

    return `${prefix}${String(maxSeq + 1).padStart(4, '0')}`;
  }

  private async insertAuditEvent(
    client: PoolClient,
    params: {
      actor: OwnerActorContext;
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
