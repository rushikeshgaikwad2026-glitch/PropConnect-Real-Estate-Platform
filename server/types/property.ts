import type { RoleCode } from './auth.ts';

export const PROPERTY_TYPES = [
  'Apartment',
  'Flat',
  'Villa',
  'Independent House',
  'Row House',
  'Penthouse',
  'Plot',
] as const;

export type PropertyType = (typeof PROPERTY_TYPES)[number];

export const LISTING_TYPES = ['Sale', 'Rent'] as const;
export type ListingType = (typeof LISTING_TYPES)[number];

export const AREA_UNITS = ['sq.ft', 'sq.m', 'sq.yd'] as const;
export type AreaUnit = (typeof AREA_UNITS)[number];

export const FURNISHING_STATUSES = [
  'Unfurnished',
  'Semi-Furnished',
  'Fully Furnished',
] as const;
export type FurnishingStatus = (typeof FURNISHING_STATUSES)[number];

export const PROPERTY_STATUSES = [
  'Draft',
  'Available',
  'Reserved',
  'Under Offer',
  'Sold',
  'Rented',
  'Inactive',
  'Withdrawn',
] as const;
export type PropertyStatus = (typeof PROPERTY_STATUSES)[number];

export const OWNER_ASSOCIATION_TYPES = [
  'Primary Owner',
  'Co-Owner',
  'Authorized Representative',
] as const;
export type OwnerAssociationType = (typeof OWNER_ASSOCIATION_TYPES)[number];

export const ALLOWED_IMAGE_MIME_TYPES = [
  'image/jpeg',
  'image/png',
  'image/webp',
] as const;
export type AllowedImageMimeType = (typeof ALLOWED_IMAGE_MIME_TYPES)[number];

export const MAX_IMAGE_FILE_SIZE_BYTES = 5 * 1024 * 1024; // 5 MB

export interface OwnerSummaryRecord {
  ownerId: string;
  partyId: string;
  ownerReference: string;
  displayName: string;
  ownerType: 'Individual' | 'Joint' | 'Organization' | 'Representative';
  ownerStatus: 'Active' | 'Inactive' | 'Archived';
  primaryPhone: string | null;
  primaryEmail: string | null;
  city: string | null;
  isDemoRecord: boolean;
}

export interface OwnerPropertyRecord {
  ownerPropertyId: string;
  propertyId: string;
  ownerId: string;
  ownerReference: string;
  ownerDisplayName: string;
  ownerPhone: string | null;
  ownerEmail: string | null;
  associationType: OwnerAssociationType | 'Previous Owner';
  effectiveFrom: string;
  effectiveTo: string | null;
  ownershipShare: number | null;
  isPrimaryContact: boolean;
  associationStatus: 'Active' | 'Historical' | 'Inactive';
  associationNotes: string | null;
  createdAt: string;
  createdByName: string;
}

export interface PropertyImageRecord {
  propertyImageId: string;
  propertyId: string;
  fileName: string;
  mimeType: AllowedImageMimeType;
  fileSizeBytes: number;
  storageReference: string;
  previewDataUrl: string | null;
  displayOrder: number;
  isPrimary: boolean;
  uploadedAt: string;
  uploadedByUserId: string | null;
  uploadedByName: string;
  storageStatus: 'pending-object-storage';
}

export interface PropertyActivityEntry {
  id: string;
  kind: 'STATUS_CHANGE' | 'AUDIT_EVENT';
  eventType: string;
  actorName: string;
  actorRole: string;
  timestamp: string;
  summary: string;
  previousStatus?: PropertyStatus | null;
  newStatus?: PropertyStatus;
  reason?: string | null;
}

export interface PropertyRecord {
  propertyId: string;
  propertyReference: string;
  propertyTitle: string;
  propertyType: PropertyType;
  listingType: ListingType;
  description: string | null;

  addressLine1: string;
  addressLine2: string | null;
  locality: string;
  city: string;
  state: string;
  postalCode: string;
  country: string;
  landmark: string | null;

  builtUpArea: number | null;
  carpetArea: number | null;
  areaUnit: AreaUnit | null;
  bedroomCount: number | null;
  bathroomCount: number | null;
  balconyCount: number | null;
  floorNumber: number | null;
  totalFloors: number | null;
  furnishingStatus: FurnishingStatus | null;
  parkingDetails: string | null;
  amenities: string[];
  possessionStatus: string | null;
  facing: string | null;
  ageOfProperty: string | null;

  /** Provisional DBCR-005 resolution: explicit listing-specific pricing */
  salePrice: number | null;
  monthlyRent: number | null;
  securityDeposit: number | null;
  currencyCode: string;
  isPriceNegotiable: boolean;

  propertyStatus: PropertyStatus;
  sourceNotes: string | null;
  version: number;

  createdAt: string;
  createdByUserId: string | null;
  createdByName: string;
  updatedAt: string | null;
  updatedByUserId: string | null;
  updatedByName: string | null;
}

export interface PropertyListItem {
  propertyId: string;
  propertyReference: string;
  propertyTitle: string;
  propertyType: PropertyType;
  listingType: ListingType;
  locality: string;
  city: string;
  bedroomCount: number | null;
  builtUpArea: number | null;
  carpetArea: number | null;
  areaUnit: AreaUnit | null;
  salePrice: number | null;
  monthlyRent: number | null;
  currencyCode: string;
  propertyStatus: PropertyStatus;
  primaryOwnerId: string | null;
  primaryOwnerName: string | null;
  primaryImageUrl: string | null;
  imageCount: number;
  version: number;
  createdAt: string;
  updatedAt: string | null;
}

export interface PersistenceMetadata {
  persistenceMode: 'preview-non-persistent' | 'postgresql';
  databaseConnected: boolean;
  objectStorageConfigured: boolean;
  notice: string;
}

export interface PropertyListQuery {
  search?: string;
  status?: string;
  propertyType?: string;
  listingType?: string;
  locality?: string;
  minPrice?: string;
  maxPrice?: string;
  page?: string;
  pageSize?: string;
}

export interface PropertyListResponse {
  meta: PersistenceMetadata;
  items: PropertyListItem[];
  pagination: {
    page: number;
    pageSize: number;
    totalItems: number;
    totalPages: number;
  };
  availableLocalities: string[];
}

export interface PropertyDetailResponse {
  meta: PersistenceMetadata;
  property: PropertyRecord;
  currentOwner: OwnerPropertyRecord | null;
  ownerHistory: OwnerPropertyRecord[];
  images: PropertyImageRecord[];
  activityHistory: PropertyActivityEntry[];
  allowedNextStatuses: Array<{
    status: PropertyStatus;
    requiresReason: boolean;
    requiresManagerRole: boolean;
    permittedForCurrentRole: boolean;
  }>;
  relatedModules: {
    enquiriesCount: number;
    negotiationsCount: number;
    transactionsCount: number;
    statusNote: string;
  };
}

export interface CreatePropertyInput {
  propertyReference?: string;
  propertyTitle: string;
  propertyType: PropertyType;
  listingType: ListingType;
  description?: string | null;
  addressLine1: string;
  addressLine2?: string | null;
  locality: string;
  city: string;
  state: string;
  postalCode: string;
  country?: string;
  landmark?: string | null;
  builtUpArea?: number | null;
  carpetArea?: number | null;
  areaUnit?: AreaUnit | null;
  bedroomCount?: number | null;
  bathroomCount?: number | null;
  balconyCount?: number | null;
  floorNumber?: number | null;
  totalFloors?: number | null;
  furnishingStatus?: FurnishingStatus | null;
  parkingDetails?: string | null;
  amenities?: string[];
  possessionStatus?: string | null;
  facing?: string | null;
  ageOfProperty?: string | null;
  salePrice?: number | null;
  monthlyRent?: number | null;
  securityDeposit?: number | null;
  currencyCode?: string;
  isPriceNegotiable?: boolean;
  propertyStatus?: 'Draft' | 'Available';
  ownerId: string;
  associationType?: OwnerAssociationType;
  ownershipShare?: number | null;
  associationNotes?: string | null;
  sourceNotes?: string | null;
}

export interface UpdatePropertyInput {
  propertyId?: string;
  propertyReference?: string;
  createdAt?: string;
  version: number;
  propertyTitle: string;
  propertyType: PropertyType;
  listingType: ListingType;
  description?: string | null;
  addressLine1: string;
  addressLine2?: string | null;
  locality: string;
  city: string;
  state: string;
  postalCode: string;
  country?: string;
  landmark?: string | null;
  builtUpArea?: number | null;
  carpetArea?: number | null;
  areaUnit?: AreaUnit | null;
  bedroomCount?: number | null;
  bathroomCount?: number | null;
  balconyCount?: number | null;
  floorNumber?: number | null;
  totalFloors?: number | null;
  furnishingStatus?: FurnishingStatus | null;
  parkingDetails?: string | null;
  amenities?: string[];
  possessionStatus?: string | null;
  facing?: string | null;
  ageOfProperty?: string | null;
  salePrice?: number | null;
  monthlyRent?: number | null;
  securityDeposit?: number | null;
  currencyCode?: string;
  isPriceNegotiable?: boolean;
  ownerId?: string;
  associationType?: OwnerAssociationType;
  ownershipShare?: number | null;
  associationNotes?: string | null;
  sourceNotes?: string | null;
}

export interface ChangePropertyStatusInput {
  newStatus: PropertyStatus;
  reason?: string | null;
  version: number;
}

export interface UploadPropertyImageInput {
  fileName: string;
  mimeType: AllowedImageMimeType;
  fileSizeBytes: number;
  previewDataUrl?: string | null;
  setAsPrimary?: boolean;
}

export interface ActorContext {
  userId: string;
  displayName: string;
  roleCode: RoleCode;
  roleName: string;
}
