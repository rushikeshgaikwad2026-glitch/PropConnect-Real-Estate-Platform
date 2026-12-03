import { AppError } from '../middleware/errorHandler.ts';
import {
  OWNER_STATUSES,
  OWNER_TYPES,
  PARTY_TYPES,
  PREFERRED_CONTACT_METHODS,
  type ChangeOwnerStatusInput,
  type CreateOwnerInput,
  type CreateOwnerPropertyAssociationInput,
  type OwnerRoleRecord,
  type OwnerStatus,
  type OwnerType,
  type PartyType,
  type PreferredContactMethod,
  type UpdateOwnerInput,
  type UpdateOwnerPropertyAssociationInput,
} from '../types/owner.ts';
import { OWNER_ASSOCIATION_TYPES, type OwnerAssociationType } from '../types/property.ts';

export type OwnerFieldValidationErrors = Record<string, string>;

const EMAIL_REGEX = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;
const DATE_REGEX = /^\d{4}-\d{2}-\d{2}$/;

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

export function normalizePhoneForMatch(phone: string | null | undefined): string {
  if (!phone) return '';
  const digits = phone.replace(/\D/g, '');
  return digits.length > 10 && digits.startsWith('91') ? digits.slice(-10) : digits;
}

export function isValidPhoneNumber(phone: string): boolean {
  if (!/^[+\d\s()-]{7,24}$/.test(phone)) return false;
  const digits = phone.replace(/\D/g, '');
  return digits.length >= 10 && digits.length <= 15;
}

export function maskPhoneNumber(phone: string | null): string | null {
  if (!phone) return null;
  const trimmed = phone.trim();
  if (trimmed.length <= 4) return '****';
  const visible = trimmed.slice(-4);
  return `+91 ••••• ${visible}`;
}

export function maskEmailAddress(email: string | null): string | null {
  if (!email) return null;
  const [local, domain] = email.split('@');
  if (!domain) return '***';
  const head = local.slice(0, 1) || '*';
  return `${head}***@${domain}`;
}

function validateOwnerPayloadCommon(
  raw: Record<string, unknown>,
  options: { isCreate: boolean },
): {
  errors: OwnerFieldValidationErrors;
  parsed: Omit<CreateOwnerInput, 'existingPartyId' | 'proceedWithNewParty'>;
} {
  const errors: OwnerFieldValidationErrors = {};

  const ownerType = trimString(raw.ownerType) as OwnerType;
  if (!OWNER_TYPES.includes(ownerType)) {
    errors.ownerType = `Owner type must be one of: ${OWNER_TYPES.join(', ')}.`;
  }

  let partyType = trimString(raw.partyType) as PartyType;
  if (!partyType && OWNER_TYPES.includes(ownerType)) {
    partyType = ownerType === 'Organization' ? 'Organization' : 'Individual';
  }
  if (!PARTY_TYPES.includes(partyType)) {
    errors.partyType = `Party type must be either Individual or Organization.`;
  } else if (ownerType === 'Organization' && partyType !== 'Organization') {
    errors.partyType = 'Organization owners must have Party Type set to Organization.';
  } else if (
    (ownerType === 'Individual' || ownerType === 'Joint') &&
    partyType !== 'Individual'
  ) {
    errors.partyType = `${ownerType} owners must reference an Individual Party identity.`;
  }

  const requestedStatus = optionalTrimmedString(raw.ownerStatus) ?? 'Active';
  const ownerStatus = requestedStatus as OwnerStatus;
  if (!OWNER_STATUSES.includes(ownerStatus)) {
    errors.ownerStatus = `Owner status must be one of: ${OWNER_STATUSES.join(', ')}.`;
  }

  const firstName = optionalTrimmedString(raw.firstName);
  const middleName = optionalTrimmedString(raw.middleName);
  const lastName = optionalTrimmedString(raw.lastName);
  const organizationName = optionalTrimmedString(raw.organizationName);
  const providedDisplayName = optionalTrimmedString(raw.displayName);

  if (partyType === 'Individual') {
    if (!firstName) {
      errors.firstName = 'First name is required for an Individual party.';
    } else if (firstName.length > 100) {
      errors.firstName = 'First name must not exceed 100 characters.';
    }
    if (!lastName) {
      errors.lastName = 'Last name is required for an Individual party.';
    } else if (lastName.length > 100) {
      errors.lastName = 'Last name must not exceed 100 characters.';
    }
  } else if (partyType === 'Organization') {
    if (!organizationName) {
      errors.organizationName = 'Organization name is required for an Organization owner.';
    } else if (organizationName.length > 200) {
      errors.organizationName = 'Organization name must not exceed 200 characters.';
    }
  }

  const derivedDisplayName =
    providedDisplayName ??
    (partyType === 'Organization'
      ? organizationName
      : [firstName, middleName, lastName].filter(Boolean).join(' ').trim()) ??
    '';

  if (!derivedDisplayName) {
    errors.displayName = 'Owner display name is required.';
  } else if (derivedDisplayName.length > 200) {
    errors.displayName = 'Display name must not exceed 200 characters.';
  }

  const contactPersonName = optionalTrimmedString(raw.contactPersonName);
  if (
    (ownerType === 'Organization' || ownerType === 'Representative') &&
    contactPersonName &&
    contactPersonName.length > 150
  ) {
    errors.contactPersonName = 'Contact person name must not exceed 150 characters.';
  }

  const primaryPhone = trimString(raw.primaryPhone);
  if (!primaryPhone) {
    errors.primaryPhone = 'Primary contact number is required.';
  } else if (!isValidPhoneNumber(primaryPhone)) {
    errors.primaryPhone =
      'Enter a valid contact number with 10 to 15 digits (e.g., +91 98230 00101).';
  }

  const alternatePhone = optionalTrimmedString(raw.alternatePhone);
  if (alternatePhone && !isValidPhoneNumber(alternatePhone)) {
    errors.alternatePhone =
      'Alternate contact number must contain 10 to 15 valid digits.';
  }

  const primaryEmail = optionalTrimmedString(raw.primaryEmail);
  if (primaryEmail && (!EMAIL_REGEX.test(primaryEmail) || primaryEmail.length > 254)) {
    errors.primaryEmail = 'Enter a valid primary email address.';
  }

  const alternateEmail = optionalTrimmedString(raw.alternateEmail);
  if (alternateEmail && (!EMAIL_REGEX.test(alternateEmail) || alternateEmail.length > 254)) {
    errors.alternateEmail = 'Enter a valid alternate email address.';
  }

  const postalCode = optionalTrimmedString(raw.postalCode);
  if (postalCode && !/^[A-Za-z0-9\-\s]{4,12}$/.test(postalCode)) {
    errors.postalCode = 'Enter a valid 4 to 12 character postal / PIN code.';
  }

  const preferredRaw = optionalTrimmedString(raw.preferredContactMethod);
  const preferredContactMethod = preferredRaw as PreferredContactMethod | null;
  if (preferredContactMethod && !PREFERRED_CONTACT_METHODS.includes(preferredContactMethod)) {
    errors.preferredContactMethod = `Preferred contact method must be one of: ${PREFERRED_CONTACT_METHODS.join(', ')}.`;
  }

  const ownerSince = optionalTrimmedString(raw.ownerSince);
  if (ownerSince && !DATE_REGEX.test(ownerSince)) {
    errors.ownerSince = 'Owner since date must follow YYYY-MM-DD format.';
  }

  const existingPartyId = optionalTrimmedString(raw.existingPartyId);
  if (!options.isCreate && existingPartyId) {
    // ignored in update common builder; protected separately
  }

  return {
    errors,
    parsed: {
      partyType,
      ownerType,
      ownerStatus,
      firstName: partyType === 'Individual' ? firstName : null,
      middleName: partyType === 'Individual' ? middleName : null,
      lastName: partyType === 'Individual' ? lastName : null,
      organizationName: partyType === 'Organization' ? organizationName : null,
      displayName: derivedDisplayName,
      contactPersonName,
      primaryPhone,
      alternatePhone,
      primaryEmail: primaryEmail ? primaryEmail.toLowerCase() : null,
      alternateEmail: alternateEmail ? alternateEmail.toLowerCase() : null,
      addressLine1: optionalTrimmedString(raw.addressLine1),
      addressLine2: optionalTrimmedString(raw.addressLine2),
      locality: optionalTrimmedString(raw.locality),
      city: optionalTrimmedString(raw.city),
      state: optionalTrimmedString(raw.state),
      postalCode,
      country: trimString(raw.country) || 'India',
      preferredContactMethod,
      preferredContactTime: optionalTrimmedString(raw.preferredContactTime),
      communicationNotes: optionalTrimmedString(raw.communicationNotes),
      source: optionalTrimmedString(raw.source),
      notes: optionalTrimmedString(raw.notes),
      ownerSince: ownerSince ?? new Date().toISOString().slice(0, 10),
    },
  };
}

export function validateCreateOwner(body: unknown): CreateOwnerInput {
  if (!body || typeof body !== 'object') {
    throw new AppError(400, 'ERR-003', 'Request body must be a JSON object.');
  }
  const raw = body as Record<string, unknown>;
  const { errors, parsed } = validateOwnerPayloadCommon(raw, { isCreate: true });

  if (Object.keys(errors).length > 0) {
    throw new AppError(400, 'ERR-003', 'Please review the highlighted owner fields.', {
      fieldErrors: errors,
    });
  }

  return {
    ...parsed,
    existingPartyId: optionalTrimmedString(raw.existingPartyId) ?? undefined,
    proceedWithNewParty: Boolean(raw.proceedWithNewParty),
  };
}

export function validateUpdateOwner(
  body: unknown,
  existing: OwnerRoleRecord,
): UpdateOwnerInput {
  if (!body || typeof body !== 'object') {
    throw new AppError(400, 'ERR-003', 'Request body must be a JSON object.');
  }
  const raw = body as Record<string, unknown>;

  // Protect immutable business and identity keys
  if (
    raw.ownerReference !== undefined &&
    trimString(raw.ownerReference) !== existing.ownerReference
  ) {
    throw new AppError(
      400,
      'ERR-005',
      `Owner reference "${existing.ownerReference}" is immutable after creation and cannot be modified.`,
      { fieldErrors: { ownerReference: 'Owner reference is immutable.' } },
    );
  }
  if (raw.ownerId !== undefined && trimString(raw.ownerId) !== existing.ownerId) {
    throw new AppError(400, 'ERR-005', 'Owner UUID is immutable and cannot be modified.');
  }
  if (raw.partyId !== undefined && trimString(raw.partyId) !== existing.partyId) {
    throw new AppError(
      400,
      'ERR-005',
      'Linked Party UUID cannot be reassigned during an owner edit.',
    );
  }

  const versionNum = parseOptionalNumber(raw.version);
  if (
    versionNum === 'INVALID' ||
    versionNum === null ||
    !Number.isInteger(versionNum) ||
    versionNum < 1
  ) {
    throw new AppError(
      400,
      'ERR-003',
      'A valid integer record version is required for concurrency protection.',
      { fieldErrors: { version: 'Record version is required.' } },
    );
  }

  const { errors, parsed } = validateOwnerPayloadCommon(raw, { isCreate: false });
  if (Object.keys(errors).length > 0) {
    throw new AppError(400, 'ERR-003', 'Please review the highlighted owner fields.', {
      fieldErrors: errors,
    });
  }

  return {
    ...parsed,
    version: versionNum,
  };
}

export function validateChangeOwnerStatus(
  body: unknown,
  existing: OwnerRoleRecord,
): ChangeOwnerStatusInput {
  if (!body || typeof body !== 'object') {
    throw new AppError(400, 'ERR-003', 'Status transition payload must be a JSON object.');
  }
  const raw = body as Record<string, unknown>;
  const newStatus = trimString(raw.newStatus) as OwnerStatus;
  const reason = optionalTrimmedString(raw.reason);
  const versionNum = parseOptionalNumber(raw.version);

  if (!OWNER_STATUSES.includes(newStatus)) {
    throw new AppError(400, 'ERR-003', `Invalid owner status "${String(raw.newStatus ?? '')}".`, {
      fieldErrors: { newStatus: 'Select Active or Inactive.' },
    });
  }

  if (
    versionNum === 'INVALID' ||
    versionNum === null ||
    !Number.isInteger(versionNum) ||
    versionNum < 1
  ) {
    throw new AppError(400, 'ERR-003', 'A valid record version is required for status updates.');
  }

  if (newStatus === existing.ownerStatus) {
    throw new AppError(400, 'ERR-005', `Owner is already in "${existing.ownerStatus}" status.`);
  }

  if (newStatus === 'Inactive' && (!reason || reason.length < 3)) {
    throw new AppError(
      400,
      'ERR-003',
      'Provide a brief operational reason (at least 3 characters) when deactivating an owner.',
      { fieldErrors: { reason: 'Provide a deactivation reason.' } },
    );
  }

  return {
    newStatus,
    reason,
    version: versionNum,
  };
}

export function validateCreateOwnerPropertyAssociation(
  body: unknown,
): CreateOwnerPropertyAssociationInput {
  if (!body || typeof body !== 'object') {
    throw new AppError(400, 'ERR-003', 'Association payload must be a JSON object.');
  }
  const raw = body as Record<string, unknown>;
  const errors: OwnerFieldValidationErrors = {};

  const ownerId = trimString(raw.ownerId);
  if (!ownerId) {
    errors.ownerId = 'Select an active owner to associate.';
  }

  const associationType = (optionalTrimmedString(raw.associationType) ??
    'Primary Owner') as OwnerAssociationType;
  if (!OWNER_ASSOCIATION_TYPES.includes(associationType)) {
    errors.associationType = `Association type must be one of: ${OWNER_ASSOCIATION_TYPES.join(', ')}.`;
  }

  const effectiveFrom =
    optionalTrimmedString(raw.effectiveFrom) ?? new Date().toISOString().slice(0, 10);
  if (!DATE_REGEX.test(effectiveFrom)) {
    errors.effectiveFrom = 'Effective start date must follow YYYY-MM-DD format.';
  }

  const ownershipShare = parseOptionalNumber(raw.ownershipShare);
  if (
    ownershipShare === 'INVALID' ||
    (ownershipShare !== null && (ownershipShare <= 0 || ownershipShare > 100))
  ) {
    errors.ownershipShare = 'Recorded ownership share must be greater than 0 and at most 100%.';
  }

  if (Object.keys(errors).length > 0) {
    throw new AppError(400, 'ERR-003', 'Please review the association fields.', {
      fieldErrors: errors,
    });
  }

  return {
    ownerId,
    associationType,
    effectiveFrom,
    ownershipShare: typeof ownershipShare === 'number' ? ownershipShare : null,
    isPrimaryContact:
      raw.isPrimaryContact !== undefined
        ? Boolean(raw.isPrimaryContact)
        : associationType === 'Primary Owner',
    replaceCurrentPrimary: Boolean(raw.replaceCurrentPrimary),
    associationNotes: optionalTrimmedString(raw.associationNotes),
  };
}

export function validateUpdateOwnerPropertyAssociation(
  body: unknown,
  existingEffectiveFrom: string,
): UpdateOwnerPropertyAssociationInput {
  if (!body || typeof body !== 'object') {
    throw new AppError(400, 'ERR-003', 'Association update payload must be a JSON object.');
  }
  const raw = body as Record<string, unknown>;
  const action = trimString(raw.action);
  const errors: OwnerFieldValidationErrors = {};

  if (action !== 'end' && action !== 'update') {
    errors.action = 'Association action must be either "end" or "update".';
  }

  const effectiveTo = optionalTrimmedString(raw.effectiveTo);
  if (effectiveTo) {
    if (!DATE_REGEX.test(effectiveTo)) {
      errors.effectiveTo = 'Effective end date must follow YYYY-MM-DD format.';
    } else if (effectiveTo < existingEffectiveFrom) {
      errors.effectiveTo = `Effective end date (${effectiveTo}) cannot precede start date (${existingEffectiveFrom}).`;
    }
  }

  const associationTypeRaw = optionalTrimmedString(raw.associationType);
  const associationType = associationTypeRaw as OwnerAssociationType | undefined;
  if (associationType && !OWNER_ASSOCIATION_TYPES.includes(associationType)) {
    errors.associationType = `Association type must be one of: ${OWNER_ASSOCIATION_TYPES.join(', ')}.`;
  }

  const ownershipShare = parseOptionalNumber(raw.ownershipShare);
  if (
    ownershipShare === 'INVALID' ||
    (ownershipShare !== null && (ownershipShare <= 0 || ownershipShare > 100))
  ) {
    errors.ownershipShare = 'Recorded ownership share must be greater than 0 and at most 100%.';
  }

  if (Object.keys(errors).length > 0) {
    throw new AppError(400, 'ERR-003', Object.values(errors)[0], {
      fieldErrors: errors,
    });
  }

  return {
    action: action as 'end' | 'update',
    effectiveTo:
      action === 'end' ? (effectiveTo ?? new Date().toISOString().slice(0, 10)) : effectiveTo,
    associationType,
    ownershipShare:
      ownershipShare === 'INVALID' ? undefined : (ownershipShare ?? undefined),
    isPrimaryContact:
      raw.isPrimaryContact !== undefined ? Boolean(raw.isPrimaryContact) : undefined,
    associationNotes:
      raw.associationNotes !== undefined ? optionalTrimmedString(raw.associationNotes) : undefined,
  };
}
