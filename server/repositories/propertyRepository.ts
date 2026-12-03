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
import type { Awaitable } from './types.ts';

/**
 * Persistence boundary for Stage 2 Property Management.
 * Supports both synchronous preview stores and asynchronous PostgreSQL adapters
 * without changing route/UI contracts.
 */
export interface PropertyRepository {
  getPersistenceMeta(): PersistenceMetadata;
  listOwners(options?: { search?: string; simulateEmpty?: boolean }): Awaitable<OwnerSummaryRecord[]>;
  getOwnerById(
    ownerId: string,
    options?: { simulateEmpty?: boolean },
  ): Awaitable<OwnerSummaryRecord | null>;
  listProperties(query: PropertyListQuery): Awaitable<PropertyListResponse>;
  getPropertyDetails(propertyId: string, actor: ActorContext): Awaitable<PropertyDetailResponse>;
  createProperty(
    input: CreatePropertyInput,
    actor: ActorContext,
    options?: { simulateEmptyOwners?: boolean },
  ): Awaitable<PropertyDetailResponse>;
  updateProperty(
    propertyId: string,
    input: UpdatePropertyInput,
    actor: ActorContext,
  ): Awaitable<PropertyDetailResponse>;
  changePropertyStatus(
    propertyId: string,
    input: ChangePropertyStatusInput,
    actor: ActorContext,
  ): Awaitable<PropertyDetailResponse>;
  listPropertyImages(propertyId: string): Awaitable<PropertyImageRecord[]>;
  addPropertyImage(
    propertyId: string,
    input: UploadPropertyImageInput,
    actor: ActorContext,
  ): Awaitable<PropertyImageRecord[]>;
  setPrimaryPropertyImage(
    propertyId: string,
    imageId: string,
    actor: ActorContext,
  ): Awaitable<PropertyImageRecord[]>;
  deletePropertyImage(
    propertyId: string,
    imageId: string,
    actor: ActorContext,
  ): Awaitable<PropertyImageRecord[]>;
}
