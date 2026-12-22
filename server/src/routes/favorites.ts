import { Router, type Response } from 'express';
import { addFavorite } from '#src/tasks/addFavorite.ts';
import { listFavorites } from '#src/tasks/listFavorites.ts';
import { removeFavorite } from '#src/tasks/removeFavorite.ts';
import { parseInteger } from '#src/routes/utils/queryParams.ts';
import { requireUser } from './requireUser.ts';

export const favoritesRouter = Router();

// Favorites are personal: every route needs a live session (401 without one)
favoritesRouter.use(requireUser);

/** A show id is a whole number from 1; otherwise answers 400 and returns null. */
const readId = (value: string, response: Response) => {
  const id = parseInteger(value, 1, 0);
  if (!id) {
    response.status(400).json({ error: 'The show id must be a whole number from 1' });

    return null;
  }

  return id;
};

/** GET /api/favorites: all favorite shows of the user, the most recently added first. */
favoritesRouter.get('/', (_request, response) => {
  response.json(listFavorites(response.locals.email));
});

/** PUT /api/favorites/:id: adds the show and returns it (repeating it changes nothing). */
favoritesRouter.put('/:id', async (request, response) => {
  const id = readId(request.params.id, response);
  if (id === null) {
    return;
  }

  const result = await addFavorite(response.locals.email, id);
  if (!result.ok) {
    response.status(404).json({ error: `Show ${id} was not found` });

    return;
  }

  response.json(result.show);
});

/** DELETE /api/favorites/:id: removes the show (repeating it changes nothing). */
favoritesRouter.delete('/:id', (request, response) => {
  const id = readId(request.params.id, response);
  if (id === null) {
    return;
  }

  removeFavorite(response.locals.email, id);
  response.status(204).end();
});
