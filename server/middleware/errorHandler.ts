import type { NextFunction, Request, Response } from 'express';

export type ErrorCode =
  | 'ERR-001' // Authentication Error
  | 'ERR-002' // Authorization Error
  | 'ERR-003' // Validation Error
  | 'ERR-004' // Duplicate Record Error
  | 'ERR-005' // Business Rule Error
  | 'ERR-006' // Record Not Found
  | 'ERR-007' // Data Conflict
  | 'ERR-008' // Integration Error
  | 'ERR-009' // System Error
  | 'ERR-010'; // File Processing Error

export class AppError extends Error {
  public readonly statusCode: number;
  public readonly errorCode: ErrorCode;
  public readonly details?: Record<string, unknown>;

  constructor(
    statusCode: number,
    errorCode: ErrorCode,
    message: string,
    details?: Record<string, unknown>,
  ) {
    super(message);
    this.name = 'AppError';
    this.statusCode = statusCode;
    this.errorCode = errorCode;
    this.details = details;
  }
}

export function apiNotFoundHandler(req: Request, res: Response): void {
  res.status(404).json({
    error: {
      code: 'ERR-006',
      message: `API endpoint not found: ${req.method} ${req.path}`,
    },
  });
}

export function errorHandler(
  err: unknown,
  _req: Request,
  res: Response,
  _next: NextFunction,
): void {
  if (err instanceof AppError) {
    res.status(err.statusCode).json({
      error: {
        code: err.errorCode,
        message: err.message,
        ...(err.details ? { details: err.details } : {}),
      },
    });
    return;
  }

  console.error('[PropConnect Server Error]', err);
  res.status(500).json({
    error: {
      code: 'ERR-009',
      message: 'An unexpected server error occurred. Please try again.',
    },
  });
}
