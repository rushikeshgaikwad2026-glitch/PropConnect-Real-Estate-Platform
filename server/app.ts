import express from 'express';
import { authRouter } from './routes/auth.ts';
import { dashboardRouter } from './routes/dashboard.ts';
import { healthRouter } from './routes/health.ts';
import { ownersRouter } from './routes/owners.ts';
import { propertiesRouter } from './routes/properties.ts';
import { apiNotFoundHandler, errorHandler } from './middleware/errorHandler.ts';

export function createApp() {
  const app = express();

  app.disable('x-powered-by');
  app.post('/api/properties/:id/images', express.json({ limit: '8mb' }));
  app.use(express.json({ limit: '1mb' }));

  app.use('/api', healthRouter);
  app.use('/api/auth', authRouter);
  app.use('/api', dashboardRouter);
  app.use('/api', propertiesRouter);
  app.use('/api', ownersRouter);

  app.use('/api', apiNotFoundHandler);
  app.use(errorHandler);

  return app;
}
