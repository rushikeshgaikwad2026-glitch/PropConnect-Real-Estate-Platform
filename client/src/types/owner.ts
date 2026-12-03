import type { StatusTone } from '../components/ui/StatusBadge';
import type {
  OwnerAssociationType,
  OwnerPropertyRecord,
  PersistenceMetadata,
} from './property';

export const PARTY_TYPES = ['Individual', 'Organization'] as const;
export type PartyType = (typeof PARTY_TYPES)[number];

export const OWNER_TYPES = [
  'Individual',
  'Joint',
  'Organization',
  'Representative',
] as const;
export type OwnerType = (typeof OWNER_TYPES)[number];

export const OWNER_STATUSES = ['Active', 'Inactive'] as const;
export type OwnerStatus = (typeof OWNER_STATUSES)[number];

export const PREFERRED_CONTACT_METHODS = ['Phone', 'Email', 'WhatsApp', 'Any'] as const;
export type PreferredContactMethod = (typeof PREFERRED_CONTACT_METHODS)[number];

export const OWNER_SOURCES = [
  'Direct Walk-in',
  'Existing Customer',
  'Referral',
  'Property Mandate Call',
  'Builder / Developer Desk',
  'Other',
] as const;
export type OwnerSource = (typeof OWNER_SOURCES)[number];

export interface PartyRecord {
  partyId: string;
  partyType: PartyType;
  displayName: string;
  firstName: string | null;
  middleName: string | null;
  lastName: string | null;
  organizationName: string | null;
  primaryEmail: string | null;
  alternateEmail: string | null;
  primaryPhone: string | null;
  alternatePhone: string | null;
  addressLine1: string | null;
  addressLine2: string | null;
  locality: string | null;
  city: string | null;
  state: string | null;
  postalCode: string | null;
  country: string;
  recordStatus: 'Active' | 'Inactive';
  createdAt: string;
  createdByUserId: string | null;
  createdByName: string;
  updatedAt: string | null;
  updatedByUserId: string | null;
  updatedByName: string | null;
  existingRoles?: string[];
}

export interface OwnerRoleRecord {
  ownerId: string;
  partyId: string;
  ownerReference: string;
  ownerType: OwnerType;
  ownerStatus: OwnerStatus;
  ownerSince: string | null;
  preferredContactMethod: PreferredContactMethod | null;
  preferredContactTime: string | null;
  communicationNotes: string | null;
  source: string | null;
  contactPersonName: string | null;
  notes: string | null;
  version: number;
  isDemoRecord: boolean;
  createdAt: string;
  createdByUserId: string | null;
  createdByName: string;
  updatedAt: string | null;
  updatedByUserId: string | null;
  updatedByName: string | null;
}

export interface OwnerActivityEntry {
  id: string;
  kind: 'STATUS_CHANGE' | 'AUDIT_EVENT' | 'ASSOCIATION_EVENT';
  eventType: string;
  actorName: string;
  actorRole: string;
  timestamp: string;
  summary: string;
  reason?: string | null;
}

export interface OwnerPropertySummary {
  ownerPropertyId: string;
  propertyId: string;
  propertyReference: string;
  propertyTitle: string;
  propertyType: string;
  listingType: string;
  locality: string;
  city: string;
  propertyStatus: string;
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

export interface DuplicatePartyCandidate {
  partyId: string;
  partyType: PartyType;
  displayName: string;
  primaryPhone: string | null;
  primaryEmail: string | null;
  city: string | null;
  locality: string | null;
  existingOwnerId: string | null;
  existingOwnerReference: string | null;
  existingRoles: string[];
  matchReasons: string[];
}

export interface OwnerListItem {
  ownerId: string;
  partyId: string;
  ownerReference: string;
  displayName: string;
  ownerType: OwnerType;
  partyType: PartyType;
  contactPersonName: string | null;
  primaryPhone: string | null;
  primaryEmail: string | null;
  contactMasked: boolean;
  locality: string | null;
  city: string | null;
  activePropertyCount: number;
  totalAssociationCount: number;
  ownerStatus: OwnerStatus;
  preferredContactMethod: PreferredContactMethod | null;
  isDemoRecord: boolean;
  canEdit: boolean;
  createdAt: string;
  updatedAt: string | null;
}

export interface OwnerListResponse {
  meta: PersistenceMetadata;
  items: OwnerListItem[];
  pagination: {
    page: number;
    pageSize: number;
    totalItems: number;
    totalPages: number;
  };
  availableLocations: string[];
  accessNotice: string | null;
}

export interface OwnerDetailResponse {
  meta: PersistenceMetadata;
  owner: OwnerRoleRecord;
  party: PartyRecord;
  contactMasked: boolean;
  canEdit: boolean;
  canChangeStatus: boolean;
  canManageAssociations: boolean;
  currentProperties: OwnerPropertySummary[];
  ownershipHistory: OwnerPropertySummary[];
  activityHistory: OwnerActivityEntry[];
  relatedModules: {
    enquiriesCount: number;
    negotiationsCount: number;
    transactionsCount: number;
    statusNote: string;
  };
}

export interface OwnerFormPayload {
  existingPartyId?: string;
  proceedWithNewParty?: boolean;
  version?: number;
  partyType: PartyType;
  ownerType: OwnerType;
  ownerStatus?: OwnerStatus;
  firstName?: string | null;
  middleName?: string | null;
  lastName?: string | null;
  organizationName?: string | null;
  displayName?: string | null;
  contactPersonName?: string | null;
  primaryPhone: string;
  alternatePhone?: string | null;
  primaryEmail?: string | null;
  alternateEmail?: string | null;
  addressLine1?: string | null;
  addressLine2?: string | null;
  locality?: string | null;
  city?: string | null;
  state?: string | null;
  postalCode?: string | null;
  country?: string;
  preferredContactMethod?: PreferredContactMethod | null;
  preferredContactTime?: string | null;
  communicationNotes?: string | null;
  source?: string | null;
  notes?: string | null;
  ownerSince?: string | null;
}

export interface PropertyLookupOption {
  propertyId: string;
  propertyReference: string;
  propertyTitle: string;
  propertyType: string;
  listingType: string;
  locality: string;
  city: string;
  propertyStatus: string;
  currentPrimaryOwnerName: string | null;
}

export interface PropertyOwnerAssociationsResponse {
  meta: PersistenceMetadata;
  propertyId: string;
  propertyReference: string;
  propertyTitle: string;
  currentOwners: OwnerPropertyRecord[];
  history: OwnerPropertyRecord[];
}

export function getOwnerStatusTone(status: OwnerStatus): StatusTone {
  return status === 'Active' ? 'success' : 'neutral';
}
