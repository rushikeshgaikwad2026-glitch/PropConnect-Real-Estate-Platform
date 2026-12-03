import { Router } from 'express';
import type { RuntimePersistenceMode } from '../services/runtimePersistence.ts';

export interface HealthRouterOptions {
  persistenceMode?: RuntimePersistenceMode;
  checkDatabaseHealth?: () => Promise<boolean>;
}

export function createHealthRouter(options?: HealthRouterOptions): Router {
  const router = Router();
  const mode: RuntimePersistenceMode = options?.persistenceMode ?? 'preview';

  router.get('/health', async (_req, res) => {
    if (mode === 'postgresql') {
      let connected = false;
      try {
        connected = options?.checkDatabaseHealth ? await options.checkDatabaseHealth() : false;
      } catch {
        connected = false;
      }

      res.status(connected ? 200 : 503).json({
        status: connected ? 'ok' : 'degraded',
        application: 'PropConnect',
        stage: 'Stage 4 — Property & Owner Management (PostgreSQL)',
        persistenceMode: 'postgresql',
        timestamp: new Date().toISOString(),
        database: {
          connected,
          engine: 'PostgreSQL',
          status: connected ? 'connected' : 'disconnected',
        },
      });
      return;
    }

    res.json({
      status: 'ok',
      application: 'PropConnect',
      stage: 'Stage 4 — Foundation, Property & Owner Management (Preview)',
      persistenceMode: 'preview-non-persistent',
      timestamp: new Date().toISOString(),
      database: {
        connected: false,
        targetEngine: 'PostgreSQL (Local)',
        status: 'preview-mode',
      },
    });
  });

  return router;
}

export const healthRouter = createHealthRouter();
