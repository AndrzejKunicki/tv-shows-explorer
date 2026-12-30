import { Router } from 'express';
import { findShow } from '#src/tasks/findShow.ts';
import { findShowsPage } from '#src/tasks/findShowsPage.ts';
import { parseInteger, parseSearchParams } from '#src/routes/utils/queryParams.ts';

export const showsRouter = Router();

/** GET /api/shows/search?q=lost&genre=Drama&sort=rating&page=2: one page of filtered, sorted results. */
showsRouter.get('/search', async (request, response) => {
  const params = parseSearchParams(request.query);
  if (!params.ok) {
    response.status(400).json({ error: params.error });

    return;
  }

  const page = await findShowsPage(params.value);
  response.json(page);
});

/** GET /api/shows/42: one show (404 for a show TVmaze does not know, 400 for a wrong id). */
showsRouter.get('/:id', async (request, response) => {
  const id = parseInteger(request.params.id, 1, 0);
  if (!id) {
    response.status(400).json({ error: 'The show id must be a whole number from 1' });

    return;
  }

  const result = await findShow(id);
  if (!result.ok) {
    response.status(404).json({ error: 'Show not found' });

    return;
  }

  response.json(result.show);
});
