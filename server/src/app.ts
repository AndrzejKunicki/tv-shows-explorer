import cors from 'cors';
import express, { type NextFunction, type Request, type Response } from 'express';
import { analyticsRouter } from '#src/routes/analytics.ts';
import { authRouter } from '#src/routes/auth.ts';
import { discoverRouter } from '#src/routes/discover.ts';
import { favoritesRouter } from '#src/routes/favorites.ts';
import { featureFlagsRouter } from '#src/routes/featureFlags.ts';
import { showsRouter } from '#src/routes/shows.ts';

/** Turns a failed TVmaze request (or any other error) into a JSON 502 response. */
const handleError = (error: unknown, _request: Request, response: Response, _next: NextFunction) => {
  const message = error instanceof Error ? error.message : 'Unknown error';

  response.status(502).json({ error: message });
};

/** The HTTP app: middleware and routes. The port is chosen by `index.ts`. */
export const createApp = () => {
  const app = express();

  // In production only the client domain (GitHub Pages) may call the API; locally any origin
  app.use(cors({ origin: process.env.CORS_ORIGIN ?? true }));
  app.use(express.json());

  app.get('/api/health', (_request, response) => {
    response.json({ status: 'ok' });
  });
  app.use('/api/shows', showsRouter);
  app.use('/api/discover', discoverRouter);
  app.use('/api/auth', authRouter);
  app.use('/api/favorites', favoritesRouter);
  app.use('/api/feature-flags', featureFlagsRouter);
  app.use('/api/analytics', analyticsRouter);
  app.use(handleError);

  return app;
};
