import { apiRequest } from './apiClient';
import type {
  DuplicatePartyCandidate,
  OwnerDetailResponse,
  OwnerFormPayload,
  OwnerListResponse,
  OwnerPropertySummary,
  OwnerStatus,
  PropertyLookupOption,
  PropertyOwnerAssociationsResponse,
} from '../types/owner';
import type { OwnerAssociationType, PersistenceMetadata } from '../types/property';

export interface OwnerFilterParams {
  search?: string;
  status?: string;
  ownerType?: string;
  location?: string;
  propertyAssociation?: string;
  page?: number;
  pageSize?: number;
}

export function listOwners(
  token: string,
  filters: OwnerFilterParams,
): Promise<OwnerListResponse> {
  const params = new URLSearchParams();
  if (filters.search?.trim()) params.set('search', filters.search.trim());
  if (filters.status && filters.status !== 'ALL') params.set('status', filters.status);
  if (filters.ownerType && filters.ownerType !== 'ALL') {
    params.set('ownerType', filters.ownerType);
  }
  if (filters.location && filters.location !== 'ALL') params.set('location', filters.location);
  if (filters.propertyAssociation && filters.propertyAssociation !== 'ALL') {
    params.set('propertyAssociation', filters.propertyAssociation);
  }
  params.set('page', String(filters.page ?? 1));
  params.set('pageSize', String(filters.pageSize ?? 8));

  return apiRequest<OwnerListResponse>(`/api/owners?${params.toString()}`, { token });
}

export function getOwnerDetails(
  token: string,
  ownerId: string,
): Promise<OwnerDetailResponse> {
  return apiRequest<OwnerDetailResponse>(`/api/owners/${encodeURIComponent(ownerId)}`, {
    token,
  });
}

export function checkDuplicateParties(
  token: string,
  params: {
    displayName?: string;
    firstName?: string;
    lastName?: string;
    organizationName?: string;
    primaryPhone?: string;
    primaryEmail?: string;
    excludePartyId?: string;
  },
): Promise<{ meta: PersistenceMetadata; candidates: DuplicatePartyCandidate[] }> {
  const query = new URLSearchParams();
  if (params.displayName?.trim()) query.set('displayName', params.displayName.trim());
  if (params.firstName?.trim()) query.set('firstName', params.firstName.trim());
  if (params.lastName?.trim()) query.set('lastName', params.lastName.trim());
  if (params.organizationName?.trim()) {
    query.set('organizationName', params.organizationName.trim());
  }
  if (params.primaryPhone?.trim()) query.set('primaryPhone', params.primaryPhone.trim());
  if (params.primaryEmail?.trim()) query.set('primaryEmail', params.primaryEmail.trim());
  if (params.excludePartyId?.trim()) query.set('excludePartyId', params.excludePartyId.trim());

  return apiRequest<{ meta: PersistenceMetadata; candidates: DuplicatePartyCandidate[] }>(
    `/api/owners/duplicates/check?${query.toString()}`,
    { token },
  );
}

export function createOwner(
  token: string,
  payload: OwnerFormPayload,
): Promise<OwnerDetailResponse> {
  return apiRequest<OwnerDetailResponse>('/api/owners', {
    method: 'POST',
    token,
    body: payload,
  });
}

export function updateOwner(
  token: string,
  ownerId: string,
  payload: OwnerFormPayload,
): Promise<OwnerDetailResponse> {
  return apiRequest<OwnerDetailResponse>(`/api/owners/${encodeURIComponent(ownerId)}`, {
    method: 'PATCH',
    token,
    body: payload,
  });
}

export function changeOwnerStatus(
  token: string,
  ownerId: string,
  payload: { newStatus: OwnerStatus; reason: string | null; version: number },
): Promise<OwnerDetailResponse> {
  return apiRequest<OwnerDetailResponse>(`/api/owners/${encodeURIComponent(ownerId)}/status`, {
    method: 'PATCH',
    token,
    body: payload,
  });
}

export function getOwnerOwnershipHistory(
  token: string,
  ownerId: string,
): Promise<{
  meta: PersistenceMetadata;
  ownerId: string;
  ownerReference: string;
  currentProperties: OwnerPropertySummary[];
  ownershipHistory: OwnerPropertySummary[];
}> {
  return apiRequest(`/api/owners/${encodeURIComponent(ownerId)}/ownership-history`, { token });
}

export function lookupPropertiesForAssociation(
  token: string,
  search?: string,
): Promise<{ meta: PersistenceMetadata; properties: PropertyLookupOption[] }> {
  const query = search?.trim() ? `?search=${encodeURIComponent(search.trim())}` : '';
  return apiRequest(`/api/owners/properties/lookup${query}`, { token });
}

export function getPropertyOwners(
  token: string,
  propertyId: string,
): Promise<PropertyOwnerAssociationsResponse> {
  return apiRequest<PropertyOwnerAssociationsResponse>(
    `/api/properties/${encodeURIComponent(propertyId)}/owners`,
    { token },
  );
}

export function createPropertyOwnerAssociation(
  token: string,
  propertyId: string,
  payload: {
    ownerId: string;
    associationType: OwnerAssociationType;
    effectiveFrom: string;
    ownershipShare?: number | null;
    isPrimaryContact?: boolean;
    replaceCurrentPrimary?: boolean;
    associationNotes?: string | null;
  },
): Promise<PropertyOwnerAssociationsResponse> {
  return apiRequest<PropertyOwnerAssociationsResponse>(
    `/api/properties/${encodeURIComponent(propertyId)}/owners`,
    {
      method: 'POST',
      token,
      body: payload,
    },
  );
}

export function updatePropertyOwnerAssociation(
  token: string,
  propertyId: string,
  associationId: string,
  payload: {
    action: 'end' | 'update';
    effectiveTo?: string | null;
    associationType?: OwnerAssociationType;
    ownershipShare?: number | null;
    isPrimaryContact?: boolean;
    associationNotes?: string | null;
  },
): Promise<PropertyOwnerAssociationsResponse> {
  return apiRequest<PropertyOwnerAssociationsResponse>(
    `/api/properties/${encodeURIComponent(propertyId)}/owners/${encodeURIComponent(associationId)}`,
    {
      method: 'PATCH',
      token,
      body: payload,
    },
  );
}
