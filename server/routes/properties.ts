import express, { Router } from 'express';
import {
  createRequireAuth,
  requirePermission,
  type AuthenticatedRequest,
} from '../middleware/auth.ts';
import { AppError } from '../middleware/errorHandler.ts';
import type { PropertyRepository } from '../repositories/propertyRepository.ts';
import { findPreviewUserById } from '../services/previewAuthService.ts';
import { propertyPreviewStore } from '../services/propertyPreviewStore.ts';
import {
  validateCreateProperty,
  validateImageUpload,
  validateStatusTransition,
  validateUpdateProperty,
} from '../services/propertyValidation.ts';
import type { ActorContext, PropertyListQuery } from '../types/property.ts';

function extractActor(req: AuthenticatedRequest): ActorContext {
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

export function createPropertiesRouter(
  repository: PropertyRepository = propertyPreviewStore,
): Router {
  const router = Router();
  const requireAuth = createRequireAuth(findPreviewUserById);

  // Minimal owner lookup dependency for SCR-012 / SCR-014 (full Owner module is Stage 2b/3)
  router.get(
    '/properties/owners/lookup',
    requireAuth,
    requirePermission('property.read'),
    async (req: AuthenticatedRequest, res, next) => {
      try {
        const search = typeof req.query.search === 'string' ? req.query.search : undefined;
        const simulateEmpty = req.query.ownerDirectory === 'empty';
        const owners = await repository.listOwners({ search, simulateEmpty });

        res.json({
          meta: repository.getPersistenceMeta(),
          owners,
          emptyGuidance:
            owners.length === 0
              ? 'No registered property owners exist. An owner profile must be registered before creating or associating a property (no owner is fabricated).'
              : null,
        });
      } catch (err) {
        next(err);
      }
    },
  );

  // SCR-011: Property List with search, combined filters, pagination
  router.get(
    '/properties',
    requireAuth,
    requirePermission('property.read'),
    async (req: AuthenticatedRequest, res, next) => {
      try {
        const query: PropertyListQuery = {
          search: typeof req.query.search === 'string' ? req.query.search : undefined,
          status: typeof req.query.status === 'string' ? req.query.status : undefined,
          propertyType:
            typeof req.query.propertyType === 'string' ? req.query.propertyType : undefined,
          listingType:
            typeof req.query.listingType === 'string' ? req.query.listingType : undefined,
          locality: typeof req.query.locality === 'string' ? req.query.locality : undefined,
          minPrice: typeof req.query.minPrice === 'string' ? req.query.minPrice : undefined,
          maxPrice: typeof req.query.maxPrice === 'string' ? req.query.maxPrice : undefined,
          page: typeof req.query.page === 'string' ? req.query.page : undefined,
          pageSize: typeof req.query.pageSize === 'string' ? req.query.pageSize : undefined,
        };
        const result = await repository.listProperties(query);
        res.json(result);
      } catch (err) {
        next(err);
      }
    },
  );

  // SCR-013: Property Details
  router.get(
    '/properties/:id',
    requireAuth,
    requirePermission('property.read'),
    async (req: AuthenticatedRequest, res, next) => {
      try {
        const actor = extractActor(req);
        const details = await repository.getPropertyDetails(String(req.params.id), actor);
        res.json(details);
      } catch (err) {
        next(err);
      }
    },
  );

  // SCR-012: Create Property
  router.post(
    '/properties',
    requireAuth,
    requirePermission('property.create'),
    async (req: AuthenticatedRequest, res, next) => {
      try {
        const actor = extractActor(req);
        const validated = validateCreateProperty(req.body);
        const simulateEmptyOwners = req.query.ownerDirectory === 'empty';
        const created = await repository.createProperty(validated, actor, {
          simulateEmptyOwners,
        });
        res.status(201).json(created);
      } catch (err) {
        next(err);
      }
    },
  );

  // SCR-014: Edit Property (protects immutable identifiers, checks optimistic concurrency version, preserves OwnerProperty history)
  router.put(
    '/properties/:id',
    requireAuth,
    requirePermission('property.update'),
    async (req: AuthenticatedRequest, res, next) => {
      try {
        const actor = extractActor(req);
        const propertyId = String(req.params.id);
        const existing = await repository.getPropertyDetails(propertyId, actor);
        const validated = validateUpdateProperty(req.body, existing.property);
        const updated = await repository.updateProperty(propertyId, validated, actor);
        res.json(updated);
      } catch (err) {
        next(err);
      }
    },
  );

  // Controlled Property Status Lifecycle Transition
  router.patch(
    '/properties/:id/status',
    requireAuth,
    requirePermission('property.status.change'),
    async (req: AuthenticatedRequest, res, next) => {
      try {
        const actor = extractActor(req);
        const propertyId = String(req.params.id);
        const existing = await repository.getPropertyDetails(propertyId, actor);
        const validated = validateStatusTransition(req.body, existing.property, actor.roleCode);
        const updated = await repository.changePropertyStatus(propertyId, validated, actor);
        res.json(updated);
      } catch (err) {
        next(err);
      }
    },
  );

  // SCR-015: Property Image Management (metadata + validated preview only; pending cloud object storage)
  router.get(
    '/properties/:id/images',
    requireAuth,
    requirePermission('property.read'),
    async (req: AuthenticatedRequest, res, next) => {
      try {
        const propertyId = String(req.params.id);
        const images = await repository.listPropertyImages(propertyId);
        res.json({
          meta: repository.getPersistenceMeta(),
          images,
        });
      } catch (err) {
        next(err);
      }
    },
  );

  router.post(
    '/properties/:id/images',
    express.json({ limit: '8mb' }),
    requireAuth,
    requirePermission('property.image.manage'),
    async (req: AuthenticatedRequest, res, next) => {
      try {
        const actor = extractActor(req);
        const propertyId = String(req.params.id);
        const validated = validateImageUpload(req.body);
        const images = await repository.addPropertyImage(propertyId, validated, actor);
        res.status(201).json({
          meta: repository.getPersistenceMeta(),
          images,
        });
      } catch (err) {
        next(err);
      }
    },
  );

  router.patch(
    '/properties/:id/images/:imageId/primary',
    requireAuth,
    requirePermission('property.image.manage'),
    async (req: AuthenticatedRequest, res, next) => {
      try {
        const actor = extractActor(req);
        const propertyId = String(req.params.id);
        const imageId = String(req.params.imageId);
        const images = await repository.setPrimaryPropertyImage(propertyId, imageId, actor);
        res.json({
          meta: repository.getPersistenceMeta(),
          images,
        });
      } catch (err) {
        next(err);
      }
    },
  );

  router.delete(
    '/properties/:id/images/:imageId',
    requireAuth,
    requirePermission('property.image.manage'),
    async (req: AuthenticatedRequest, res, next) => {
      try {
        const actor = extractActor(req);
        const propertyId = String(req.params.id);
        const imageId = String(req.params.imageId);
        const images = await repository.deletePropertyImage(propertyId, imageId, actor);
        res.json({
          meta: repository.getPersistenceMeta(),
          images,
        });
      } catch (err) {
        next(err);
      }
    },
  );

  return router;
}

export const propertiesRouter = createPropertiesRouter();
