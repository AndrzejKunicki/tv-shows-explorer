import { isUnauthorized } from '@src/api/request';
import { orderTicket } from '@src/api/ticketsApi';
import type { Ticket } from '@src/api/ticketTypes';
import { endSession, SESSION_ENDED } from '@src/tasks/endSession';
import type { TaskResult } from '@src/tasks/types';
import { ticketChoicesStore } from '@src/flows/BuyTicket/store/store';

/**
 * Buys the ticket the user has chosen. The server checks every choice again (the showtime may have started,
 * the seat may be taken) and answers with its reason. No live session: the session ends.
 */
export const buyTicket = async (): Promise<TaskResult<Ticket>> => {
  const { show, cinema, showtime, seat } = ticketChoicesStore.get();
  if (!show || !cinema || !showtime || !seat) {
    return { error: 'Choose a cinema, a showtime and a seat first' };
  }

  try {
    const order = { showId: show.id, cinemaId: cinema.id, showtimeId: showtime.id, seatId: seat.id };
    const ticket = await orderTicket(order);

    return { data: ticket };
  } catch (error) {
    if (isUnauthorized(error)) {
      endSession();

      return { error: SESSION_ENDED };
    }

    const message = error instanceof Error ? error.message : 'Unknown error';

    return { error: message };
  }
};
