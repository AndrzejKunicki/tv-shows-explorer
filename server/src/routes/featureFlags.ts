import { Router } from 'express';
import { listFeatureFlags } from '#src/tasks/listFeatureFlags.ts';
import { setFeatureFlag } from '#src/tasks/setFeatureFlag.ts';

export const featureFlagsRouter = Router();

/** The current value is what counts: no browser or proxy may answer from a cache. */
featureFlagsRouter.use((_request, response, next) => {
  response.set('Cache-Control', 'no-store');
  next();
});

const readText = (value: unknown) => (typeof value === 'string' ? value : '');

/** GET /api/feature-flags: `{ flags: { 'card-design': 'classic', ... } }`. */
featureFlagsRouter.get('/', (_request, response) => {
  response.json({ flags: listFeatureFlags() });
});

/**
 * GET /api/feature-flags/set?name=card-design&value=poster&key=admin: changes a flag for everyone.
 * A GET (not PUT) on purpose, as the task asks: the flag is switched by typing the address in the browser.
 */
featureFlagsRouter.get('/set', (request, response) => {
  const name = readText(request.query.name);
  const result = setFeatureFlag(name, readText(request.query.value), readText(request.query.key));

  if (result.ok) {
    response.json({ name: result.name, value: result.value });

    return;
  }
  if (result.error === 'forbidden') {
    response.status(403).json({ error: 'Wrong admin key' });

    return;
  }
  if (result.error === 'unknown-flag') {
    response.status(404).json({ error: `Unknown feature flag: ${name}` });

    return;
  }

  const values = result.values.join(', ');
  response.status(400).json({ error: `The value must be one of: ${values}` });
});
