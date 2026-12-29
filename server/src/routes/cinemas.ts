import { Router } from 'express';
import { listCinemas } from '#src/tasks/listCinemas.ts';
import { listSeats } from '#src/tasks/listSeats.ts';
import { listShowtimes } from '#src/tasks/listShowtimes.ts';

/** The mock cinema catalog for buying a ticket: open to everybody, as the shows are. */
export const cinemasRouter = Router();

const NOT_FOUND = {
  'unknown-cinema': 'The cinema was not found',
  'unknown-showtime': 'The showtime was not found or has already started',
};

/** GET /api/cinemas: the cinemas to choose from. */
cinemasRouter.get('/', (_request, response) => {
  response.json(listCinemas());
});

/** GET /api/cinemas/:cinemaId/showtimes: the upcoming showtimes, the soonest first. */
cinemasRouter.get('/:cinemaId/showtimes', (request, response) => {
  const result = listShowtimes(request.params.cinemaId);
  if (!result.ok) {
    response.status(404).json({ error: NOT_FOUND[result.error] });

    return;
  }

  response.json(result.showtimes);
});

/** GET /api/cinemas/:cinemaId/showtimes/:showtimeId/seats: the hall, row by row, free and taken seats. */
cinemasRouter.get('/:cinemaId/showtimes/:showtimeId/seats', (request, response) => {
  const result = listSeats(request.params.cinemaId, request.params.showtimeId);
  if (!result.ok) {
    response.status(404).json({ error: NOT_FOUND[result.error] });

    return;
  }

  response.json(result.rows);
});
