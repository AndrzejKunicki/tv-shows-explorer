import type { Ticket } from '#src/api/types.ts';
import { ticketStorage } from '#src/storage/ticket.ts';

/** The user's tickets for screenings that have not started yet, the soonest first. */
export const listUpcomingTickets = (email: string, now: number = Date.now()): Ticket[] => {
  const upcoming = ticketStorage
    .list(email)
    .filter((ticket) => ticket.showtime.startsAt > now)
    .sort((a, b) => a.showtime.startsAt - b.showtime.startsAt);

  return upcoming;
};
