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

/**
 * Persistence boundary for Stage 3 Owner and Seller Management.
 * Shares underlying Party / Owner / OwnerProperty / Property state with PropertyRepository.
 * Ready to be swapped for a PostgreSQL adapter once Cloud SQL is provisioned.
 */
export interface OwnerRepository {
  getPersistenceMeta(): PersistenceMetadata;
  listOwnersDetailed(query: OwnerListQuery, actor: OwnerActorContext): OwnerListResponse;
  getOwnerDetails(ownerId: string, actor: OwnerActorContext): OwnerDetailResponse;
  checkDuplicateParties(params: {
    displayName?: string;
    firstName?: string;
    lastName?: string;
    organizationName?: string;
    primaryPhone?: string;
    primaryEmail?: string;
    excludePartyId?: string;
  }): DuplicatePartyCandidate[];
  createOwner(input: CreateOwnerInput, actor: OwnerActorContext): OwnerDetailResponse;
  updateOwner(
    ownerId: string,
    input: UpdateOwnerInput,
    actor: OwnerActorContext,
  ): OwnerDetailResponse;
  changeOwnerStatus(
    ownerId: string,
    input: ChangeOwnerStatusInput,
    actor: OwnerActorContext,
  ): OwnerDetailResponse;
  getOwnerProperties(
    ownerId: string,
    actor: OwnerActorContext,
  ): {
    meta: PersistenceMetadata;
    ownerId: string;
    ownerReference: string;
    currentProperties: OwnerPropertySummary[];
    ownershipHistory: OwnerPropertySummary[];
  };
  listPropertiesForAssociation(search?: string): PropertyLookupOption[];
  getPropertyOwners(
    propertyId: string,
    actor: OwnerActorContext,
  ): PropertyOwnerAssociationsResponse;
  createPropertyOwnerAssociation(
    propertyId: string,
    input: CreateOwnerPropertyAssociationInput,
    actor: OwnerActorContext,
  ): PropertyOwnerAssociationsResponse;
  updatePropertyOwnerAssociation(
    propertyId: string,
    associationId: string,
    input: UpdateOwnerPropertyAssociationInput,
    actor: OwnerActorContext,
  ): PropertyOwnerAssociationsResponse;
}
