import { apiRequest } from './apiClient';
import type {
  OwnerLookupResponse,
  PropertyDetailResponse,
  PropertyFormPayload,
  PropertyImagesResponse,
  PropertyListResponse,
  PropertyStatus,
} from '../types/property';

export interface PropertyFilterParams {
  search?: string;
  status?: string;
  propertyType?: string;
  listingType?: string;
  locality?: string;
  minPrice?: string;
  maxPrice?: string;
  page?: number;
  pageSize?: number;
}

export function listProperties(
  token: string,
  filters: PropertyFilterParams,
): Promise<PropertyListResponse> {
  const params = new URLSearchParams();
  if (filters.search?.trim()) params.set('search', filters.search.trim());
  if (filters.status && filters.status !== 'ALL') params.set('status', filters.status);
  if (filters.propertyType && filters.propertyType !== 'ALL') {
    params.set('propertyType', filters.propertyType);
  }
  if (filters.listingType && filters.listingType !== 'ALL') {
    params.set('listingType', filters.listingType);
  }
  if (filters.locality && filters.locality !== 'ALL') params.set('locality', filters.locality);
  if (filters.minPrice?.trim()) params.set('minPrice', filters.minPrice.trim());
  if (filters.maxPrice?.trim()) params.set('maxPrice', filters.maxPrice.trim());
  params.set('page', String(filters.page ?? 1));
  params.set('pageSize', String(filters.pageSize ?? 10));

  return apiRequest<PropertyListResponse>(`/api/properties?${params.toString()}`, {
    token,
  });
}

export function getPropertyDetails(
  token: string,
  propertyId: string,
): Promise<PropertyDetailResponse> {
  return apiRequest<PropertyDetailResponse>(`/api/properties/${encodeURIComponent(propertyId)}`, {
    token,
  });
}

export function createProperty(
  token: string,
  payload: PropertyFormPayload,
): Promise<PropertyDetailResponse> {
  return apiRequest<PropertyDetailResponse>('/api/properties', {
    method: 'POST',
    token,
    body: payload,
  });
}

export function updateProperty(
  token: string,
  propertyId: string,
  payload: PropertyFormPayload,
): Promise<PropertyDetailResponse> {
  return apiRequest<PropertyDetailResponse>(`/api/properties/${encodeURIComponent(propertyId)}`, {
    method: 'PUT',
    token,
    body: payload,
  });
}

export function changePropertyStatus(
  token: string,
  propertyId: string,
  payload: { newStatus: PropertyStatus; reason: string | null; version: number },
): Promise<PropertyDetailResponse> {
  return apiRequest<PropertyDetailResponse>(
    `/api/properties/${encodeURIComponent(propertyId)}/status`,
    {
      method: 'PATCH',
      token,
      body: payload,
    },
  );
}

export function lookupOwners(
  token: string,
  options?: { search?: string; simulateEmpty?: boolean },
): Promise<OwnerLookupResponse> {
  const params = new URLSearchParams();
  if (options?.search?.trim()) params.set('search', options.search.trim());
  if (options?.simulateEmpty) params.set('ownerDirectory', 'empty');
  const query = params.toString();
  return apiRequest<OwnerLookupResponse>(
    `/api/properties/owners/lookup${query ? `?${query}` : ''}`,
    { token },
  );
}

export function listPropertyImages(
  token: string,
  propertyId: string,
): Promise<PropertyImagesResponse> {
  return apiRequest<PropertyImagesResponse>(
    `/api/properties/${encodeURIComponent(propertyId)}/images`,
    { token },
  );
}

export function uploadPropertyImage(
  token: string,
  propertyId: string,
  payload: {
    fileName: string;
    mimeType: 'image/jpeg' | 'image/png' | 'image/webp';
    fileSizeBytes: number;
    previewDataUrl: string | null;
    setAsPrimary?: boolean;
  },
): Promise<PropertyImagesResponse> {
  return apiRequest<PropertyImagesResponse>(
    `/api/properties/${encodeURIComponent(propertyId)}/images`,
    {
      method: 'POST',
      token,
      body: payload,
    },
  );
}

export function setPrimaryPropertyImage(
  token: string,
  propertyId: string,
  imageId: string,
): Promise<PropertyImagesResponse> {
  return apiRequest<PropertyImagesResponse>(
    `/api/properties/${encodeURIComponent(propertyId)}/images/${encodeURIComponent(imageId)}/primary`,
    {
      method: 'PATCH',
      token,
    },
  );
}

export function deletePropertyImage(
  token: string,
  propertyId: string,
  imageId: string,
): Promise<PropertyImagesResponse> {
  return apiRequest<PropertyImagesResponse>(
    `/api/properties/${encodeURIComponent(propertyId)}/images/${encodeURIComponent(imageId)}`,
    {
      method: 'DELETE',
      token,
    },
  );
}
