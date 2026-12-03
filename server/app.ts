import express from 'express';
import { apiNotFoundHandler, errorHandler } from './middleware/errorHandler.ts';
import type { OwnerRepository } from './repositories/ownerRepository.ts';
import type { PropertyRepository } from './repositories/propertyRepository.ts';
import { authRouter } from './routes/auth.ts';
import { dashboardRouter } from './routes/dashboard.ts';
import { createHealthRouter } from './routes/health.ts';
import { createOwnersRouter } from './routes/owners.ts';
import { createPropertiesRouter } from './routes/properties.ts';
import { consultancyPreviewStore } from './services/consultancyPreviewStore.ts';
import { propertyPreviewStore } from './services/propertyPreviewStore.ts';
import type { RuntimePersistenceMode } from './services/runtimePersistence.ts';

export interface CreateAppOptions {
  mode?: RuntimePersistenceMode;
  propertyRepository?: PropertyRepository;
  ownerRepository?: OwnerRepository;
  checkDatabaseHealth?: () => Promise<boolean>;
}

export function createApp(options?: CreateAppOptions) {
  const app = express();
  const mode: RuntimePersistenceMode = options?.mode ?? 'preview';
  const propertyRepository = options?.propertyRepository ?? propertyPreviewStore;
  const ownerRepository = options?.ownerRepository ?? consultancyPreviewStore;

  app.disable('x-powered-by');
  app.post('/api/properties/:id/images', express.json({ limit: '8mb' }));
  app.use(express.json({ limit: '1mb' }));

  app.use(
    '/api',
    createHealthRouter({
      persistenceMode: mode,
      checkDatabaseHealth: options?.checkDatabaseHealth,
    }),
  );
  app.use('/api/auth', authRouter);
  app.use('/api', dashboardRouter);
  app.use('/api', createPropertiesRouter(propertyRepository));
  app.use('/api', createOwnersRouter(ownerRepository));

  app.use('/api', apiNotFoundHandler);
  app.use(errorHandler);

  return app;
}
