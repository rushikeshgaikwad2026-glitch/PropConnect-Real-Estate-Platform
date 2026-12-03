import { AppError } from '../middleware/errorHandler.ts';

interface PgLikeError {
  code?: string;
  constraint?: string;
  detail?: string;
  column?: string;
  message?: string;
}

const CONNECTION_ERROR_CODES = new Set([
  'ECONNREFUSED',
  'ENOTFOUND',
  'ETIMEDOUT',
  '08000',
  '08001',
  '08003',
  '08004',
  '08006',
  '57P01',
  '57P02',
  '57P03',
]);

export function mapPgErrorToAppError(error: unknown, context = 'database operation'): AppError {
  if (error instanceof AppError) {
    return error;
  }

  const pgErr = (typeof error === 'object' && error !== null ? error : {}) as PgLikeError;
  const code = pgErr.code ?? '';
  const constraint = pgErr.constraint ?? '';

  if (code === '23505') {
    if (constraint === 'property_property_reference_key') {
      return new AppError(
        409,
        'ERR-004',
        'Property reference already exists. Property codes must be unique.',
        { fieldErrors: { propertyReference: 'Property reference already exists.' } },
      );
    }
    if (constraint === 'owner_party_id_key') {
      return new AppError(
        409,
        'ERR-004',
        'This Party identity already holds an Owner role (DMD-BR-005). Open or edit the existing owner record instead.',
      );
    }
    if (constraint === 'owner_owner_reference_key') {
      return new AppError(
        409,
        'ERR-004',
        'Owner reference already exists. Owner references must be unique.',
      );
    }
    if (constraint === 'uq_owner_property_active_link') {
      return new AppError(
        409,
        'ERR-004',
        'This owner already has an active association with the selected property.',
      );
    }
    if (constraint === 'uq_owner_property_primary_contact') {
      return new AppError(
        409,
        'ERR-004',
        'This property already has an active primary contact. Choose a non-primary role or confirm replacing the primary contact.',
      );
    }
    if (constraint === 'uq_property_image_primary') {
      return new AppError(
        409,
        'ERR-007',
        'Primary image update conflicted with a concurrent update. Reload images and try again.',
      );
    }
    return new AppError(409, 'ERR-004', `Duplicate record conflict during ${context}.`);
  }

  if (code === '23503') {
    if (pgErr.message?.toLowerCase().includes('delete') || pgErr.detail?.toLowerCase().includes('still referenced')) {
      return new AppError(
        400,
        'ERR-005',
        'Record cannot be deleted because dependent historical records reference it.',
      );
    }
    return new AppError(
      400,
      'ERR-003',
      `Referenced record does not exist for ${context}.`,
    );
  }

  if (code === '23514') {
    return new AppError(
      400,
      'ERR-003',
      `Submitted data violated a database validation rule${constraint ? ` (${constraint})` : ''}.`,
    );
  }

  if (code === '23502') {
    return new AppError(
      400,
      'ERR-003',
      `A required field is missing${pgErr.column ? ` (${pgErr.column})` : ''}.`,
    );
  }

  if (code === '22P02') {
    return new AppError(400, 'ERR-003', `Invalid identifier or data format for ${context}.`);
  }

  if (code === '22001') {
    return new AppError(
      400,
      'ERR-003',
      'One or more submitted text values exceed the maximum allowed column length.',
    );
  }

  if (code === '40001' || code === '40P01') {
    return new AppError(
      409,
      'ERR-007',
      'Concurrent database update conflict detected. Please reload the record and try again.',
    );
  }

  if (CONNECTION_ERROR_CODES.has(code)) {
    return new AppError(
      503,
      'ERR-008',
      'PostgreSQL database connection is temporarily unavailable.',
    );
  }

  return new AppError(
    500,
    'ERR-009',
    `Unexpected database error during ${context}.`,
  );
}
