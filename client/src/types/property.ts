import type { StatusTone } from '../components/ui/StatusBadge';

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

export const COMMON_AMENITIES = [
  'Lift',
  '24x7 Security',
  'Clubhouse',
  'Gymnasium',
  'Swimming Pool',
  'Power Backup',
  'Covered Parking',
  'Children Play Area',
  'Rainwater Harvesting',
  'Modular Kitchen',
] as const;

export interface PersistenceMetadata {
  persistenceMode: 'preview-non-persistent' | 'postgresql';
  databaseConnected: boolean;
  objectStorageConfigured: boolean;
  notice: string;
}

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
  mimeType: 'image/jpeg' | 'image/png' | 'image/webp';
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

export interface AllowedStatusTransition {
  status: PropertyStatus;
  requiresReason: boolean;
  requiresManagerRole: boolean;
  permittedForCurrentRole: boolean;
}

export interface PropertyDetailResponse {
  meta: PersistenceMetadata;
  property: PropertyRecord;
  currentOwner: OwnerPropertyRecord | null;
  ownerHistory: OwnerPropertyRecord[];
  images: PropertyImageRecord[];
  activityHistory: PropertyActivityEntry[];
  allowedNextStatuses: AllowedStatusTransition[];
  relatedModules: {
    enquiriesCount: number;
    negotiationsCount: number;
    transactionsCount: number;
    statusNote: string;
  };
}

export interface OwnerLookupResponse {
  meta: PersistenceMetadata;
  owners: OwnerSummaryRecord[];
  emptyGuidance: string | null;
}

export interface PropertyImagesResponse {
  meta: PersistenceMetadata;
  images: PropertyImageRecord[];
}

export interface PropertyFormPayload {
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
  salePrice: number | null;
  monthlyRent: number | null;
  securityDeposit: number | null;
  currencyCode: string;
  isPriceNegotiable: boolean;
  propertyStatus?: 'Draft' | 'Available';
  ownerId: string;
  associationType: OwnerAssociationType;
  ownershipShare: number | null;
  associationNotes: string | null;
  sourceNotes: string | null;
  version?: number;
}

export function getPropertyStatusTone(status: PropertyStatus): StatusTone {
  switch (status) {
    case 'Available':
      return 'success';
    case 'Reserved':
      return 'warning';
    case 'Under Offer':
      return 'info';
    case 'Sold':
    case 'Rented':
    case 'Draft':
    case 'Inactive':
      return 'neutral';
    case 'Withdrawn':
      return 'danger';
  }
}

export function formatInrAmount(amount: number | null, currencyCode = 'INR'): string {
  if (amount === null || !Number.isFinite(amount)) return '—';
  if (currencyCode === 'INR') {
    if (amount >= 10000000) {
      return `₹${(amount / 10000000).toFixed(2)} Cr`;
    }
    if (amount >= 100000) {
      return `₹${(amount / 100000).toFixed(2)} L`;
    }
    return `₹${amount.toLocaleString('en-IN')}`;
  }
  return `${currencyCode} ${amount.toLocaleString('en-US')}`;
}

export function formatFullCurrency(amount: number | null, currencyCode = 'INR'): string {
  if (amount === null || !Number.isFinite(amount)) return '—';
  if (currencyCode === 'INR') {
    return `₹${amount.toLocaleString('en-IN')}`;
  }
  return `${currencyCode} ${amount.toLocaleString('en-US')}`;
}
