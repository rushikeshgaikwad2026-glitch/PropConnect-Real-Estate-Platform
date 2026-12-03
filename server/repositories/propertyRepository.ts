import type {
  ActorContext,
  ChangePropertyStatusInput,
  CreatePropertyInput,
  OwnerSummaryRecord,
  PersistenceMetadata,
  PropertyDetailResponse,
  PropertyImageRecord,
  PropertyListQuery,
  PropertyListResponse,
  UpdatePropertyInput,
  UploadPropertyImageInput,
} from '../types/property.ts';

/**
 * Persistence boundary for Stage 2 Property Management.
 * Once PostgreSQL (Cloud SQL) is provisioned and schema decisions are finalized,
 * a PostgreSQL implementation using server/db/migrations/0001_stage2_property_management_proposal.sql
 * replaces the Stage 2 non-persistent preview store without changing route/UI contracts.
 */
export interface PropertyRepository {
  getPersistenceMeta(): PersistenceMetadata;
  listOwners(options?: { search?: string; simulateEmpty?: boolean }): OwnerSummaryRecord[];
  getOwnerById(ownerId: string, options?: { simulateEmpty?: boolean }): OwnerSummaryRecord | null;
  listProperties(query: PropertyListQuery): PropertyListResponse;
  getPropertyDetails(propertyId: string, actor: ActorContext): PropertyDetailResponse;
  createProperty(
    input: CreatePropertyInput,
    actor: ActorContext,
    options?: { simulateEmptyOwners?: boolean },
  ): PropertyDetailResponse;
  updateProperty(
    propertyId: string,
    input: UpdatePropertyInput,
    actor: ActorContext,
  ): PropertyDetailResponse;
  changePropertyStatus(
    propertyId: string,
    input: ChangePropertyStatusInput,
    actor: ActorContext,
  ): PropertyDetailResponse;
  listPropertyImages(propertyId: string): PropertyImageRecord[];
  addPropertyImage(
    propertyId: string,
    input: UploadPropertyImageInput,
    actor: ActorContext,
  ): PropertyImageRecord[];
  setPrimaryPropertyImage(
    propertyId: string,
    imageId: string,
    actor: ActorContext,
  ): PropertyImageRecord[];
  deletePropertyImage(
    propertyId: string,
    imageId: string,
    actor: ActorContext,
  ): PropertyImageRecord[];
}
