import type {
  ChangeOwnerStatusInput,
  CreateOwnerInput,
  CreateOwnerPropertyAssociationInput,
  DuplicatePartyCandidate,
  OwnerActorContext,
  OwnerDetailResponse,
  OwnerListQuery,
  OwnerListResponse,
  OwnerPropertySummary,
  PropertyLookupOption,
  PropertyOwnerAssociationsResponse,
  UpdateOwnerInput,
  UpdateOwnerPropertyAssociationInput,
} from '../types/owner.ts';
import type { PersistenceMetadata } from '../types/property.ts';
import type { Awaitable } from './types.ts';

/**
 * Persistence boundary for Stage 3 Owner and Seller Management.
 * Shares underlying Party / Owner / OwnerProperty / Property state with PropertyRepository.
 * Supports both synchronous preview stores and asynchronous PostgreSQL adapters.
 */
export interface OwnerRepository {
  getPersistenceMeta(): PersistenceMetadata;
  listOwnersDetailed(query: OwnerListQuery, actor: OwnerActorContext): Awaitable<OwnerListResponse>;
  getOwnerDetails(ownerId: string, actor: OwnerActorContext): Awaitable<OwnerDetailResponse>;
  checkDuplicateParties(params: {
    displayName?: string;
    firstName?: string;
    lastName?: string;
    organizationName?: string;
    primaryPhone?: string;
    primaryEmail?: string;
    excludePartyId?: string;
  }): Awaitable<DuplicatePartyCandidate[]>;
  createOwner(input: CreateOwnerInput, actor: OwnerActorContext): Awaitable<OwnerDetailResponse>;
  updateOwner(
    ownerId: string,
    input: UpdateOwnerInput,
    actor: OwnerActorContext,
  ): Awaitable<OwnerDetailResponse>;
  changeOwnerStatus(
    ownerId: string,
    input: ChangeOwnerStatusInput,
    actor: OwnerActorContext,
  ): Awaitable<OwnerDetailResponse>;
  getOwnerProperties(
    ownerId: string,
    actor: OwnerActorContext,
  ): Awaitable<{
    meta: PersistenceMetadata;
    ownerId: string;
    ownerReference: string;
    currentProperties: OwnerPropertySummary[];
    ownershipHistory: OwnerPropertySummary[];
  }>;
  listPropertiesForAssociation(search?: string): Awaitable<PropertyLookupOption[]>;
  getPropertyOwners(
    propertyId: string,
    actor: OwnerActorContext,
  ): Awaitable<PropertyOwnerAssociationsResponse>;
  createPropertyOwnerAssociation(
    propertyId: string,
    input: CreateOwnerPropertyAssociationInput,
    actor: OwnerActorContext,
  ): Awaitable<PropertyOwnerAssociationsResponse>;
  updatePropertyOwnerAssociation(
    propertyId: string,
    associationId: string,
    input: UpdateOwnerPropertyAssociationInput,
    actor: OwnerActorContext,
  ): Awaitable<PropertyOwnerAssociationsResponse>;
}
