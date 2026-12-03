import path from 'node:path';
import { pathToFileURL } from 'node:url';
import express from 'express';
import { createApp } from './app.ts';

const PORT = Number(process.env.PORT) || 3000;
const HOST = '0.0.0.0';
const isProduction = process.env.NODE_ENV === 'production';

async function startServer() {
  const app = createApp();
  const clientRoot = path.resolve(import.meta.dirname, '../client');

  if (!isProduction) {
    const viteModuleUrl = pathToFileURL(
      path.join(clientRoot, 'node_modules/vite/dist/node/index.js'),
    ).href;
    const { createServer: createViteServer } = (await import(viteModuleUrl)) as {
      createServer: (opts: Record<string, unknown>) => Promise<{
        middlewares: express.RequestHandler;
      }>;
    };
    const vite = await createViteServer({
      root: clientRoot,
      configFile: path.join(clientRoot, 'vite.config.ts'),
      server: { middlewareMode: true },
      appType: 'spa',
    });
    app.use(vite.middlewares);
  } else {
    const distDir = path.join(clientRoot, 'dist');
    app.use(express.static(distDir));
    app.get('{*path}', (_req, res) => {
      res.sendFile(path.join(distDir, 'index.html'));
    });
  }

  app.listen(PORT, HOST, () => {
    console.log(
      `[PropConnect] Server listening on http://${HOST}:${PORT} (${isProduction ? 'production' : 'development'})`,
    );
  });
}

startServer().catch((err) => {
  console.error('[PropConnect] Failed to start server:', err);
  process.exit(1);
});
