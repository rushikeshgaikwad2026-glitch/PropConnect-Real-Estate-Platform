import { AppError } from '../middleware/errorHandler.ts';
import type { RoleCode } from '../types/auth.ts';
import {
  ALLOWED_IMAGE_MIME_TYPES,
  AREA_UNITS,
  FURNISHING_STATUSES,
  LISTING_TYPES,
  MAX_IMAGE_FILE_SIZE_BYTES,
  OWNER_ASSOCIATION_TYPES,
  PROPERTY_STATUSES,
  PROPERTY_TYPES,
  type AllowedImageMimeType,
  type AreaUnit,
  type ChangePropertyStatusInput,
  type CreatePropertyInput,
  type FurnishingStatus,
  type ListingType,
  type OwnerAssociationType,
  type PropertyStatus,
  type PropertyType,
  type UpdatePropertyInput,
  type UploadPropertyImageInput,
} from '../types/property.ts';

export type FieldValidationErrors = Record<string, string>;

export const ALLOWED_PROPERTY_STATUS_TRANSITIONS: Record<PropertyStatus, PropertyStatus[]> = {
  Draft: ['Available', 'Inactive', 'Withdrawn'],
  Available: ['Reserved', 'Under Offer', 'Sold', 'Rented', 'Inactive', 'Withdrawn'],
  Reserved: ['Available', 'Under Offer', 'Sold', 'Rented', 'Inactive', 'Withdrawn'],
  'Under Offer': ['Available', 'Reserved', 'Sold', 'Rented', 'Inactive', 'Withdrawn'],
  Sold: [], // Terminal closure — cannot revert through ordinary status transitions
  Rented: ['Available', 'Inactive'],
  Inactive: ['Available', 'Draft', 'Withdrawn'],
  Withdrawn: ['Draft', 'Available'],
};

const REASONS_REQUIRED_FOR_TARGET = new Set<PropertyStatus>([
  'Reserved',
  'Inactive',
  'Withdrawn',
  'Sold',
  'Rented',
]);

const MANAGER_ONLY_TARGET_STATUSES = new Set<PropertyStatus>(['Sold', 'Rented']);

function trimString(value: unknown): string {
  return typeof value === 'string' ? value.trim() : '';
}

function optionalTrimmedString(value: unknown): string | null {
  if (value === undefined || value === null) return null;
  const trimmed = String(value).trim();
  return trimmed.length > 0 ? trimmed : null;
}

function parseOptionalNumber(value: unknown): number | null | 'INVALID' {
  if (value === undefined || value === null || value === '') return null;
  const num = typeof value === 'number' ? value : Number(value);
  if (!Number.isFinite(num)) return 'INVALID';
  return num;
}

function validateCommonPropertyPayload(
  raw: Record<string, unknown>,
  options: { requireOwner: boolean },
): {
  errors: FieldValidationErrors;
  parsed: Omit<CreatePropertyInput, 'ownerId'> & { ownerId?: string };
} {
  const errors: FieldValidationErrors = {};

  const propertyTitle = trimString(raw.propertyTitle);
  if (!propertyTitle) {
    errors.propertyTitle = 'Property title is required.';
  } else if (propertyTitle.length < 4 || propertyTitle.length > 200) {
    errors.propertyTitle = 'Property title must be between 4 and 200 characters.';
  }

  const propertyType = trimString(raw.propertyType) as PropertyType;
  if (!PROPERTY_TYPES.includes(propertyType)) {
    errors.propertyType = `Property type must be one of: ${PROPERTY_TYPES.join(', ')}.`;
  }

  const listingType = trimString(raw.listingType) as ListingType;
  if (!LISTING_TYPES.includes(listingType)) {
    errors.listingType = 'Listing type must be either Sale or Rent.';
  }

  const addressLine1 = trimString(raw.addressLine1);
  if (!addressLine1) {
    errors.addressLine1 = 'Address Line 1 is required.';
  } else if (addressLine1.length > 200) {
    errors.addressLine1 = 'Address Line 1 must not exceed 200 characters.';
  }

  const locality = trimString(raw.locality);
  if (!locality) {
    errors.locality = 'Locality is required.';
  }

  const city = trimString(raw.city);
  if (!city) {
    errors.city = 'City is required.';
  }

  const state = trimString(raw.state);
  if (!state) {
    errors.state = 'State is required.';
  }

  const postalCode = trimString(raw.postalCode);
  if (!postalCode) {
    errors.postalCode = 'Postal / PIN code is required.';
  } else if (!/^[A-Za-z0-9\-\s]{4,12}$/.test(postalCode)) {
    errors.postalCode = 'Enter a valid 4 to 12 character postal / PIN code.';
  }

  const country = trimString(raw.country) || 'India';

  // Pricing conditional validation (DBCR-005 Provisional Resolution)
  const rawSalePrice = parseOptionalNumber(raw.salePrice);
  const rawMonthlyRent = parseOptionalNumber(raw.monthlyRent);
  const rawSecurityDeposit = parseOptionalNumber(raw.securityDeposit);

  if (rawSalePrice === 'INVALID') {
    errors.salePrice = 'Asking sale price must be a valid number.';
  }
  if (rawMonthlyRent === 'INVALID') {
    errors.monthlyRent = 'Monthly rent must be a valid number.';
  }
  if (rawSecurityDeposit === 'INVALID') {
    errors.securityDeposit = 'Security deposit must be a valid number.';
  }

  let salePrice: number | null = rawSalePrice === 'INVALID' ? null : rawSalePrice;
  let monthlyRent: number | null = rawMonthlyRent === 'INVALID' ? null : rawMonthlyRent;
  let securityDeposit: number | null =
    rawSecurityDeposit === 'INVALID' ? null : rawSecurityDeposit;

  if (listingType === 'Sale') {
    if (salePrice === null) {
      errors.salePrice = 'Asking sale price is required for Sale listings.';
    } else if (salePrice < 0) {
      errors.salePrice = 'Asking sale price cannot be negative.';
    }
    if (monthlyRent !== null) {
      errors.monthlyRent = 'Monthly rent must be empty for Sale listings.';
    }
    if (securityDeposit !== null) {
      errors.securityDeposit = 'Security deposit applies only to Rent listings.';
    }
    monthlyRent = null;
    securityDeposit = null;
  } else if (listingType === 'Rent') {
    if (monthlyRent === null) {
      errors.monthlyRent = 'Monthly rent is required for Rent listings.';
    } else if (monthlyRent < 0) {
      errors.monthlyRent = 'Monthly rent cannot be negative.';
    }
    if (salePrice !== null) {
      errors.salePrice = 'Sale asking price must be empty for Rent listings.';
    }
    if (securityDeposit !== null && securityDeposit < 0) {
      errors.securityDeposit = 'Security deposit cannot be negative.';
    }
    salePrice = null;
  }

  const currencyCode = (trimString(raw.currencyCode) || 'INR').toUpperCase();
  if (!/^[A-Z]{3}$/.test(currencyCode)) {
    errors.currencyCode = 'Currency code must be a 3-letter ISO code (e.g., INR).';
  }

  // Area & specifications validation
  const builtUpArea = parseOptionalNumber(raw.builtUpArea);
  const carpetArea = parseOptionalNumber(raw.carpetArea);
  const areaUnitRaw = optionalTrimmedString(raw.areaUnit);
  const areaUnit = areaUnitRaw as AreaUnit | null;

  if (builtUpArea === 'INVALID' || (builtUpArea !== null && builtUpArea <= 0)) {
    errors.builtUpArea = 'Built-up area must be greater than zero.';
  }
  if (carpetArea === 'INVALID' || (carpetArea !== null && carpetArea <= 0)) {
    errors.carpetArea = 'Carpet area must be greater than zero.';
  }
  if (
    typeof builtUpArea === 'number' &&
    typeof carpetArea === 'number' &&
    carpetArea > builtUpArea
  ) {
    errors.carpetArea = 'Carpet area cannot exceed built-up area.';
  }
  if ((builtUpArea !== null || carpetArea !== null) && !areaUnit) {
    errors.areaUnit = 'Area unit is required when built-up or carpet area is provided.';
  } else if (areaUnit && !AREA_UNITS.includes(areaUnit)) {
    errors.areaUnit = `Area unit must be one of: ${AREA_UNITS.join(', ')}.`;
  }

  const bedroomCount = parseOptionalNumber(raw.bedroomCount);
  if (
    bedroomCount === 'INVALID' ||
    (bedroomCount !== null && (!Number.isInteger(bedroomCount) || bedroomCount < 0))
  ) {
    errors.bedroomCount = 'Bedrooms must be a non-negative whole number.';
  }

  const bathroomCount = parseOptionalNumber(raw.bathroomCount);
  if (
    bathroomCount === 'INVALID' ||
    (bathroomCount !== null && (!Number.isInteger(bathroomCount) || bathroomCount < 0))
  ) {
    errors.bathroomCount = 'Bathrooms must be a non-negative whole number.';
  }

  const balconyCount = parseOptionalNumber(raw.balconyCount);
  if (
    balconyCount === 'INVALID' ||
    (balconyCount !== null && (!Number.isInteger(balconyCount) || balconyCount < 0))
  ) {
    errors.balconyCount = 'Balconies must be a non-negative whole number.';
  }

  const totalFloors = parseOptionalNumber(raw.totalFloors);
  if (
    totalFloors === 'INVALID' ||
    (totalFloors !== null && (!Number.isInteger(totalFloors) || totalFloors <= 0))
  ) {
    errors.totalFloors = 'Total floors must be a positive whole number.';
  }

  const floorNumber = parseOptionalNumber(raw.floorNumber);
  if (
    floorNumber === 'INVALID' ||
    (floorNumber !== null && (!Number.isInteger(floorNumber) || floorNumber < 0))
  ) {
    errors.floorNumber = 'Floor number must be 0 (Ground) or a positive whole number.';
  } else if (
    typeof floorNumber === 'number' &&
    typeof totalFloors === 'number' &&
    floorNumber > totalFloors
  ) {
    errors.floorNumber = 'Floor number cannot exceed total floors in the building.';
  }

  const furnishingRaw = optionalTrimmedString(raw.furnishingStatus);
  const furnishingStatus = furnishingRaw as FurnishingStatus | null;
  if (furnishingStatus && !FURNISHING_STATUSES.includes(furnishingStatus)) {
    errors.furnishingStatus = `Furnishing status must be one of: ${FURNISHING_STATUSES.join(', ')}.`;
  }

  const amenitiesRaw = Array.isArray(raw.amenities)
    ? raw.amenities.map((item) => trimString(item)).filter(Boolean)
    : [];

  const ownerId = optionalTrimmedString(raw.ownerId) ?? undefined;
  if (options.requireOwner && !ownerId) {
    errors.ownerId = 'An associated property owner must be selected.';
  }

  const associationTypeRaw = optionalTrimmedString(raw.associationType);
  const associationType = (associationTypeRaw ?? 'Primary Owner') as OwnerAssociationType;
  if (!OWNER_ASSOCIATION_TYPES.includes(associationType)) {
    errors.associationType = `Association type must be one of: ${OWNER_ASSOCIATION_TYPES.join(', ')}.`;
  }

  const ownershipShare = parseOptionalNumber(raw.ownershipShare);
  if (
    ownershipShare === 'INVALID' ||
    (ownershipShare !== null && (ownershipShare <= 0 || ownershipShare > 100))
  ) {
    errors.ownershipShare = 'Ownership share must be greater than 0 and at most 100%.';
  }

  return {
    errors,
    parsed: {
      propertyTitle,
      propertyType,
      listingType,
      description: optionalTrimmedString(raw.description),
      addressLine1,
      addressLine2: optionalTrimmedString(raw.addressLine2),
      locality,
      city,
      state,
      postalCode,
      country,
      landmark: optionalTrimmedString(raw.landmark),
      builtUpArea: typeof builtUpArea === 'number' ? builtUpArea : null,
      carpetArea: typeof carpetArea === 'number' ? carpetArea : null,
      areaUnit: areaUnit ?? null,
      bedroomCount: typeof bedroomCount === 'number' ? bedroomCount : null,
      bathroomCount: typeof bathroomCount === 'number' ? bathroomCount : null,
      balconyCount: typeof balconyCount === 'number' ? balconyCount : null,
      floorNumber: typeof floorNumber === 'number' ? floorNumber : null,
      totalFloors: typeof totalFloors === 'number' ? totalFloors : null,
      furnishingStatus: furnishingStatus ?? null,
      parkingDetails: optionalTrimmedString(raw.parkingDetails),
      amenities: Array.from(new Set(amenitiesRaw)),
      possessionStatus: optionalTrimmedString(raw.possessionStatus),
      facing: optionalTrimmedString(raw.facing),
      ageOfProperty: optionalTrimmedString(raw.ageOfProperty),
      salePrice,
      monthlyRent,
      securityDeposit,
      currencyCode,
      isPriceNegotiable: Boolean(raw.isPriceNegotiable),
      ownerId,
      associationType,
      ownershipShare: typeof ownershipShare === 'number' ? ownershipShare : null,
      associationNotes: optionalTrimmedString(raw.associationNotes),
      sourceNotes: optionalTrimmedString(raw.sourceNotes),
    },
  };
}

export function validateCreateProperty(body: unknown): CreatePropertyInput {
  if (!body || typeof body !== 'object') {
    throw new AppError(400, 'ERR-003', 'Request body must be a JSON object.');
  }
  const raw = body as Record<string, unknown>;
  const { errors, parsed } = validateCommonPropertyPayload(raw, { requireOwner: true });

  const requestedStatus = optionalTrimmedString(raw.propertyStatus) ?? 'Available';
  if (requestedStatus !== 'Draft' && requestedStatus !== 'Available') {
    errors.propertyStatus =
      'Initial property status on creation must be either Draft or Available.';
  }

  const customRef = optionalTrimmedString(raw.propertyReference);
  if (customRef && !/^[A-Za-z0-9\-_]{4,50}$/.test(customRef)) {
    errors.propertyReference =
      'Property reference may only contain letters, numbers, hyphens, or underscores (4–50 chars).';
  }

  if (Object.keys(errors).length > 0) {
    throw new AppError(400, 'ERR-003', 'Please review the highlighted property fields.', {
      fieldErrors: errors,
    });
  }

  return {
    ...parsed,
    ownerId: parsed.ownerId!,
    propertyReference: customRef ?? undefined,
    propertyStatus: requestedStatus as 'Draft' | 'Available',
  };
}

export function validateUpdateProperty(
  body: unknown,
  existing: { propertyId: string; propertyReference: string; propertyStatus: PropertyStatus },
): UpdatePropertyInput {
  if (!body || typeof body !== 'object') {
    throw new AppError(400, 'ERR-003', 'Request body must be a JSON object.');
  }
  const raw = body as Record<string, unknown>;

  // Protect immutable system identifiers
  if (
    raw.propertyReference !== undefined &&
    trimString(raw.propertyReference) !== existing.propertyReference
  ) {
    throw new AppError(
      400,
      'ERR-005',
      `Property reference "${existing.propertyReference}" is immutable after creation and cannot be modified.`,
      { fieldErrors: { propertyReference: 'Property reference is immutable.' } },
    );
  }
  if (raw.propertyId !== undefined && trimString(raw.propertyId) !== existing.propertyId) {
    throw new AppError(400, 'ERR-005', 'Property UUID is immutable and cannot be modified.');
  }

  if (existing.propertyStatus === 'Sold') {
    throw new AppError(
      400,
      'ERR-005',
      'Sold properties are in a terminal state and cannot be modified through ordinary editing.',
    );
  }

  const versionNum = parseOptionalNumber(raw.version);
  if (versionNum === 'INVALID' || versionNum === null || !Number.isInteger(versionNum) || versionNum < 1) {
    throw new AppError(
      400,
      'ERR-003',
      'A valid integer record version is required for concurrency protection.',
      { fieldErrors: { version: 'Record version is required.' } },
    );
  }

  const { errors, parsed } = validateCommonPropertyPayload(raw, { requireOwner: false });

  if (Object.keys(errors).length > 0) {
    throw new AppError(400, 'ERR-003', 'Please review the highlighted property fields.', {
      fieldErrors: errors,
    });
  }

  return {
    ...parsed,
    version: versionNum,
  };
}

export function getAllowedStatusTransitionsForProperty(
  currentStatus: PropertyStatus,
  listingType: ListingType,
  roleCode: RoleCode,
): Array<{
  status: PropertyStatus;
  requiresReason: boolean;
  requiresManagerRole: boolean;
  permittedForCurrentRole: boolean;
}> {
  const candidates = ALLOWED_PROPERTY_STATUS_TRANSITIONS[currentStatus] ?? [];
  return candidates
    .filter((target) => {
      if (target === 'Sold' && listingType !== 'Sale') return false;
      if (target === 'Rented' && listingType !== 'Rent') return false;
      return true;
    })
    .map((target) => {
      const requiresManagerRole =
        MANAGER_ONLY_TARGET_STATUSES.has(target) ||
        (currentStatus === 'Under Offer' && target === 'Available') ||
        (currentStatus === 'Withdrawn' && target === 'Available') ||
        (currentStatus === 'Rented' && target === 'Available');

      return {
        status: target,
        requiresReason:
          REASONS_REQUIRED_FOR_TARGET.has(target) ||
          (currentStatus === 'Under Offer' && target === 'Available') ||
          (currentStatus === 'Withdrawn' && target === 'Available') ||
          (currentStatus === 'Rented' && target === 'Available'),
        requiresManagerRole,
        permittedForCurrentRole: requiresManagerRole
          ? roleCode === 'SALES_MANAGER'
          : roleCode === 'SALES_MANAGER' || roleCode === 'OPERATIONS_COORDINATOR',
      };
    });
}

export function validateStatusTransition(
  body: unknown,
  existing: { propertyStatus: PropertyStatus; listingType: ListingType },
  roleCode: RoleCode,
): ChangePropertyStatusInput {
  if (!body || typeof body !== 'object') {
    throw new AppError(400, 'ERR-003', 'Status transition payload must be a JSON object.');
  }
  const raw = body as Record<string, unknown>;
  const newStatus = trimString(raw.newStatus) as PropertyStatus;
  const reason = optionalTrimmedString(raw.reason);
  const versionNum = parseOptionalNumber(raw.version);

  if (!PROPERTY_STATUSES.includes(newStatus)) {
    throw new AppError(400, 'ERR-003', `Invalid target status "${String(raw.newStatus ?? '')}".`, {
      fieldErrors: { newStatus: 'Select a valid property lifecycle status.' },
    });
  }

  if (versionNum === 'INVALID' || versionNum === null || !Number.isInteger(versionNum) || versionNum < 1) {
    throw new AppError(400, 'ERR-003', 'A valid record version is required for status updates.');
  }

  if (newStatus === existing.propertyStatus) {
    throw new AppError(
      400,
      'ERR-005',
      `Property is already in "${existing.propertyStatus}" status.`,
    );
  }

  if (newStatus === 'Sold' && existing.listingType !== 'Sale') {
    throw new AppError(
      400,
      'ERR-005',
      'Cannot mark a Rent listing as Sold. Use Rented for rental closures.',
    );
  }

  if (newStatus === 'Rented' && existing.listingType !== 'Rent') {
    throw new AppError(
      400,
      'ERR-005',
      'Cannot mark a Sale listing as Rented. Use Sold for sale closures.',
    );
  }

  const allowedTargets = getAllowedStatusTransitionsForProperty(
    existing.propertyStatus,
    existing.listingType,
    roleCode,
  );

  const matched = allowedTargets.find((item) => item.status === newStatus);
  if (!matched) {
    const validLabels = allowedTargets.map((item) => item.status);
    throw new AppError(
      400,
      'ERR-005',
      validLabels.length > 0
        ? `Transition from "${existing.propertyStatus}" to "${newStatus}" is not permitted. Allowed transitions: ${validLabels.join(', ')}.`
        : `Property status "${existing.propertyStatus}" is terminal and cannot transition to "${newStatus}".`,
    );
  }

  if (!matched.permittedForCurrentRole) {
    throw new AppError(
      403,
      'ERR-002',
      `Only a Sales Manager is authorized to transition a property from "${existing.propertyStatus}" to "${newStatus}".`,
    );
  }

  if (matched.requiresReason && (!reason || reason.length < 3)) {
    throw new AppError(
      400,
      'ERR-003',
      `A brief business reason (at least 3 characters) is required when changing status to "${newStatus}".`,
      { fieldErrors: { reason: 'Provide a reason for this status change.' } },
    );
  }

  return {
    newStatus,
    reason,
    version: versionNum,
  };
}

export function validateImageUpload(body: unknown): UploadPropertyImageInput {
  if (!body || typeof body !== 'object') {
    throw new AppError(400, 'ERR-010', 'Image upload payload must be a JSON object.');
  }
  const raw = body as Record<string, unknown>;
  const fileName = trimString(raw.fileName);
  const mimeType = trimString(raw.mimeType) as AllowedImageMimeType;
  const fileSizeBytes = parseOptionalNumber(raw.fileSizeBytes);
  const previewDataUrl = optionalTrimmedString(raw.previewDataUrl);

  const errors: FieldValidationErrors = {};

  if (!fileName || fileName.length > 255) {
    errors.fileName = 'A valid image file name (1–255 characters) is required.';
  }

  if (!ALLOWED_IMAGE_MIME_TYPES.includes(mimeType)) {
    errors.mimeType = `Unsupported image format. Allowed formats: JPG (image/jpeg), PNG (image/png), WebP (image/webp).`;
  }

  if (
    fileSizeBytes === 'INVALID' ||
    fileSizeBytes === null ||
    !Number.isInteger(fileSizeBytes) ||
    fileSizeBytes <= 0
  ) {
    errors.fileSizeBytes = 'Image file size must be a positive byte count.';
  } else if (fileSizeBytes > MAX_IMAGE_FILE_SIZE_BYTES) {
    errors.fileSizeBytes = 'Image size exceeds the 5 MB maximum limit.';
  }

  if (previewDataUrl) {
    const validPrefix = /^data:image\/(jpeg|png|webp);base64,[A-Za-z0-9+/=]+$/.test(previewDataUrl);
    if (!validPrefix) {
      errors.previewDataUrl = 'Preview data URL must be a valid base64 JPG, PNG, or WebP image.';
    }
  }

  if (Object.keys(errors).length > 0) {
    throw new AppError(400, 'ERR-010', Object.values(errors)[0], {
      fieldErrors: errors,
    });
  }

  return {
    fileName,
    mimeType,
    fileSizeBytes: fileSizeBytes as number,
    previewDataUrl,
    setAsPrimary: Boolean(raw.setAsPrimary),
  };
}
