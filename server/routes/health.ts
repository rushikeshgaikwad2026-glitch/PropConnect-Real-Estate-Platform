import { Router } from 'express';

export const healthRouter = Router();

healthRouter.get('/health', (_req, res) => {
  res.json({
    status: 'ok',
    application: 'PropConnect',
    stage: 'Stage 3 — Foundation, Property & Owner Management (Preview)',
    timestamp: new Date().toISOString(),
    database: {
      connected: false,
      targetEngine: 'PostgreSQL (Google Cloud SQL)',
      status: 'pending-provisioning',
    },
  });
});
