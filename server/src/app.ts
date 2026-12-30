import cors from 'cors';
import express, { type NextFunction, type Request, type Response } from 'express';
import { analyticsRouter } from '#src/routes/analytics.ts';
import { authRouter } from '#src/routes/auth.ts';
import { cinemasRouter } from '#src/routes/cinemas.ts';
import { discoverRouter } from '#src/routes/discover.ts';
import { favoritesRouter } from '#src/routes/favorites.ts';
import { featureFlagsRouter } from '#src/routes/featureFlags.ts';
import { showsRouter } from '#src/routes/shows.ts';
import { ticketsRouter } from '#src/routes/tickets.ts';
import { parseCorsOrigin } from '#src/utils/parseCorsOrigin.ts';

/** A client error found by Express itself: a body that is not JSON (400) or too big (413). */
const getClientErrorStatus = (error: unknown) => {
  const status = (error as { status?: unknown } | null)?.status;
  const isClientError = typeof status === 'number' && status >= 400 && status < 500;

  return isClientError ? status : null;
};

/**
 * Turns a failed TVmaze request (or any other error) into a JSON 502 response. A bad request stays a 4xx with
 * a plain message: the parser's own text tells the client about the server's internals.
 */
const handleError = (error: unknown, _request: Request, response: Response, _next: NextFunction) => {
  const clientStatus = getClientErrorStatus(error);
  if (clientStatus !== null) {
    response.status(clientStatus).json({ error: 'The request body is not valid JSON or is too big' });

    return;
  }

  const message = error instanceof Error ? error.message : 'Unknown error';
  response.status(502).json({ error: message });
};

/** The HTTP app: middleware and routes. The port is chosen by `index.ts`. */
export const createApp = () => {
  const app = express();

  // In production only the client's site (and its previews on Netlify) may call the API; locally any origin
  app.use(cors({ origin: parseCorsOrigin(process.env.CORS_ORIGIN) }));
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
  app.use('/api/cinemas', cinemasRouter);
  app.use('/api/tickets', ticketsRouter);
  app.use(handleError);

  return app;
};
