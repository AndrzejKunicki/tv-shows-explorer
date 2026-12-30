import { Router } from 'express';
import { buyTicket, type BuyTicketError } from '#src/tasks/buyTicket.ts';
import { listUpcomingTickets } from '#src/tasks/listUpcomingTickets.ts';
import { parseTicketOrder } from '#src/routes/utils/parseTicketOrder.ts';
import { requireUser } from './requireUser.ts';

export const ticketsRouter = Router();

// Tickets are personal: every route needs a live session (401 without one)
ticketsRouter.use(requireUser);

/** How each refusal is answered: a wrong choice is 400, a taken seat 409, an unknown show 404. */
const REFUSALS: Record<BuyTicketError, { status: number; error: string }> = {
  'unknown-cinema': { status: 400, error: 'The cinema was not found' },
  'unknown-showtime': { status: 400, error: 'The showtime was not found or has already started' },
  'unknown-seat': { status: 400, error: 'The seat was not found in this hall' },
  'seat-taken': { status: 409, error: 'The seat is already taken' },
  'show-not-found': { status: 404, error: 'The show was not found' },
};

/** GET /api/tickets: the user's tickets for screenings still to come, the soonest first. */
ticketsRouter.get('/', (_request, response) => {
  response.json(listUpcomingTickets(response.locals.email));
});

/** POST /api/tickets { showId, cinemaId, showtimeId, seatId }: buys the ticket and returns it (201). */
ticketsRouter.post('/', async (request, response) => {
  const order = parseTicketOrder(request.body);
  if (!order.ok) {
    response.status(400).json({ error: order.error });

    return;
  }

  const result = await buyTicket(response.locals.email, order.value);
  if (!result.ok) {
    const { status, error } = REFUSALS[result.error];
    response.status(status).json({ error });

    return;
  }

  response.status(201).json(result.ticket);
});
