import { Router } from 'express';
import {
  createRequireAuth,
  requireAnyPermission,
  requirePermission,
  type AuthenticatedRequest,
} from '../middleware/auth.ts';
import { AppError } from '../middleware/errorHandler.ts';
import type { OwnerRepository } from '../repositories/ownerRepository.ts';
import { consultancyPreviewStore } from '../services/consultancyPreviewStore.ts';
import {
  validateChangeOwnerStatus,
  validateCreateOwner,
  validateCreateOwnerPropertyAssociation,
  validateUpdateOwner,
  validateUpdateOwnerPropertyAssociation,
} from '../services/ownerValidation.ts';
import { findPreviewUserById } from '../services/previewAuthService.ts';
import type { OwnerActorContext, OwnerListQuery } from '../types/owner.ts';

function extractActor(req: AuthenticatedRequest): OwnerActorContext {
  if (!req.authUser) {
    throw new AppError(401, 'ERR-001', 'Authentication required.');
  }
  return {
    userId: req.authUser.userId,
    displayName: req.authUser.displayName,
    roleCode: req.authUser.roleCode,
    roleName: req.authUser.roleName,
  };
}

export function createOwnersRouter(
  repository: OwnerRepository = consultancyPreviewStore,
): Router {
  const router = Router();
  const requireAuth = createRequireAuth(findPreviewUserById);

  // SCR-016: Owner List with search, combined filters, pagination, and Admin contact masking
  router.get(
    '/owners',
    requireAuth,
    requirePermission('owner.read'),
    async (req: AuthenticatedRequest, res, next) => {
      try {
        const actor = extractActor(req);
        const query: OwnerListQuery = {
          search: typeof req.query.search === 'string' ? req.query.search : undefined,
          status: typeof req.query.status === 'string' ? req.query.status : undefined,
          ownerType: typeof req.query.ownerType === 'string' ? req.query.ownerType : undefined,
          location: typeof req.query.location === 'string' ? req.query.location : undefined,
          propertyAssociation:
            typeof req.query.propertyAssociation === 'string'
              ? req.query.propertyAssociation
              : undefined,
          page: typeof req.query.page === 'string' ? req.query.page : undefined,
          pageSize: typeof req.query.pageSize === 'string' ? req.query.pageSize : undefined,
        };
        const result = await repository.listOwnersDetailed(query, actor);
        res.json(result);
      } catch (err) {
        next(err);
      }
    },
  );

  // Live Duplicate Party Review (DMD-001 / UXD-037)
  router.get(
    '/owners/duplicates/check',
    requireAuth,
    requireAnyPermission('owner.create', 'owner.update'),
    async (req: AuthenticatedRequest, res, next) => {
      try {
        const candidates = await repository.checkDuplicateParties({
          displayName:
            typeof req.query.displayName === 'string' ? req.query.displayName : undefined,
          firstName: typeof req.query.firstName === 'string' ? req.query.firstName : undefined,
          lastName: typeof req.query.lastName === 'string' ? req.query.lastName : undefined,
          organizationName:
            typeof req.query.organizationName === 'string'
              ? req.query.organizationName
              : undefined,
          primaryPhone:
            typeof req.query.primaryPhone === 'string' ? req.query.primaryPhone : undefined,
          primaryEmail:
            typeof req.query.primaryEmail === 'string' ? req.query.primaryEmail : undefined,
          excludePartyId:
            typeof req.query.excludePartyId === 'string' ? req.query.excludePartyId : undefined,
        });
        res.json({
          meta: repository.getPersistenceMeta(),
          candidates,
        });
      } catch (err) {
        next(err);
      }
    },
  );

  // Eligible properties lookup for Owner-to-Property association modal on SCR-018
  router.get(
    '/owners/properties/lookup',
    requireAuth,
    requirePermission('owner.association.manage'),
    async (req: AuthenticatedRequest, res, next) => {
      try {
        const search = typeof req.query.search === 'string' ? req.query.search : undefined;
        const properties = await repository.listPropertiesForAssociation(search);
        res.json({
          meta: repository.getPersistenceMeta(),
          properties,
        });
      } catch (err) {
        next(err);
      }
    },
  );

  // SCR-018: Owner Details
  router.get(
    '/owners/:id',
    requireAuth,
    requirePermission('owner.read'),
    async (req: AuthenticatedRequest, res, next) => {
      try {
        const actor = extractActor(req);
        const detail = await repository.getOwnerDetails(String(req.params.id), actor);
        res.json(detail);
      } catch (err) {
        next(err);
      }
    },
  );

  // SCR-017: Create Owner (supports Party reuse via existingPartyId or new Party creation)
  router.post(
    '/owners',
    requireAuth,
    requirePermission('owner.create'),
    async (req: AuthenticatedRequest, res, next) => {
      try {
        const actor = extractActor(req);
        const validated = validateCreateOwner(req.body);
        const created = await repository.createOwner(validated, actor);
        res.status(201).json(created);
      } catch (err) {
        next(err);
      }
    },
  );

  // SCR-019: Edit Owner & Shared Party Profile
  router.patch(
    '/owners/:id',
    requireAuth,
    requirePermission('owner.update'),
    async (req: AuthenticatedRequest, res, next) => {
      try {
        const actor = extractActor(req);
        const ownerId = String(req.params.id);
        const existing = await repository.getOwnerDetails(ownerId, actor);
        const validated = validateUpdateOwner(req.body, existing.owner);
        const updated = await repository.updateOwner(ownerId, validated, actor);
        res.json(updated);
      } catch (err) {
        next(err);
      }
    },
  );

  // Controlled Owner Status Transition (Active <-> Inactive)
  router.patch(
    '/owners/:id/status',
    requireAuth,
    requirePermission('owner.status.change'),
    async (req: AuthenticatedRequest, res, next) => {
      try {
        const actor = extractActor(req);
        const ownerId = String(req.params.id);
        const existing = await repository.getOwnerDetails(ownerId, actor);
        const validated = validateChangeOwnerStatus(req.body, existing.owner);
        const updated = await repository.changeOwnerStatus(ownerId, validated, actor);
        res.json(updated);
      } catch (err) {
        next(err);
      }
    },
  );

  // Associated Properties & Ownership History for an Owner
  router.get(
    '/owners/:id/properties',
    requireAuth,
    requirePermission('owner.read'),
    async (req: AuthenticatedRequest, res, next) => {
      try {
        const actor = extractActor(req);
        const result = await repository.getOwnerProperties(String(req.params.id), actor);
        res.json(result);
      } catch (err) {
        next(err);
      }
    },
  );

  router.get(
    '/owners/:id/ownership-history',
    requireAuth,
    requirePermission('owner.read'),
    async (req: AuthenticatedRequest, res, next) => {
      try {
        const actor = extractActor(req);
        const result = await repository.getOwnerProperties(String(req.params.id), actor);
        res.json(result);
      } catch (err) {
        next(err);
      }
    },
  );

  // Property <-> Owner Associations (integrated with Stage 2 Property Details)
  router.get(
    '/properties/:id/owners',
    requireAuth,
    requireAnyPermission('property.read', 'owner.read'),
    async (req: AuthenticatedRequest, res, next) => {
      try {
        const actor = extractActor(req);
        const result = await repository.getPropertyOwners(String(req.params.id), actor);
        res.json(result);
      } catch (err) {
        next(err);
      }
    },
  );

  router.post(
    '/properties/:id/owners',
    requireAuth,
    requirePermission('owner.association.manage'),
    async (req: AuthenticatedRequest, res, next) => {
      try {
        const actor = extractActor(req);
        const propertyId = String(req.params.id);
        const validated = validateCreateOwnerPropertyAssociation(req.body);
        const result = await repository.createPropertyOwnerAssociation(
          propertyId,
          validated,
          actor,
        );
        res.status(201).json(result);
      } catch (err) {
        next(err);
      }
    },
  );

  router.patch(
    '/properties/:id/owners/:associationId',
    requireAuth,
    requirePermission('owner.association.manage'),
    async (req: AuthenticatedRequest, res, next) => {
      try {
        const actor = extractActor(req);
        const propertyId = String(req.params.id);
        const associationId = String(req.params.associationId);
        const current = await repository.getPropertyOwners(propertyId, actor);
        const existingRow = current.history.find((h) => h.ownerPropertyId === associationId);
        if (!existingRow) {
          throw new AppError(
            404,
            'ERR-006',
            `Ownership association "${associationId}" was not found on this property.`,
          );
        }
        const validated = validateUpdateOwnerPropertyAssociation(req.body, existingRow.effectiveFrom);
        const result = await repository.updatePropertyOwnerAssociation(
          propertyId,
          associationId,
          validated,
          actor,
        );
        res.json(result);
      } catch (err) {
        next(err);
      }
    },
  );

  return router;
}

export const ownersRouter = createOwnersRouter();
