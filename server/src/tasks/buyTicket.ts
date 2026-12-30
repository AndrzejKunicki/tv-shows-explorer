import { randomUUID } from 'node:crypto';
import type { Ticket } from '#src/api/types.ts';
import { ticketStorage } from '#src/storage/ticket.ts';
import { buildSeatRows } from './utils/cinemaSchedule.ts';
import { findScreening } from './findScreening.ts';
import { findShow } from './findShow.ts';

export interface BuyTicketParams {
  showId: number;
  cinemaId: string;
  showtimeId: string;
  seatId: string;
}

export type BuyTicketError = 'unknown-cinema' | 'unknown-showtime' | 'unknown-seat' | 'seat-taken' | 'show-not-found';
export type BuyTicketResult = { ok: true; ticket: Ticket } | { ok: false; error: BuyTicketError };

/**
 * Buys a ticket for the user: the cinema, an upcoming showtime and a free seat from the mock catalog, the show
 * data from TVmaze (through the cache), so the client cannot store made-up data. No payment: the task does not
 * ask for one.
 */
export const buyTicket = async (
  email: string,
  { showId, cinemaId, showtimeId, seatId }: BuyTicketParams,
  now: () => number = Date.now,
): Promise<BuyTicketResult> => {
  const screening = findScreening(cinemaId, showtimeId, now());
  if (!screening.ok) {
    return screening;
  }

  const { cinema, showtime } = screening;
  const seat = buildSeatRows(cinema, showtimeId)
    .flatMap((row) => row.seats)
    .find((candidate) => candidate.id === seatId);
  if (!seat) {
    return { ok: false, error: 'unknown-seat' };
  }
  if (seat.isTaken) {
    return { ok: false, error: 'seat-taken' };
  }

  const found = await findShow(showId);
  if (!found.ok) {
    return { ok: false, error: 'show-not-found' };
  }

  const ticket: Ticket = {
    id: randomUUID(),
    show: found.show,
    cinema: { id: cinema.id, name: cinema.name, address: cinema.address },
    showtime,
    seat: { id: seat.id, row: seat.row, number: seat.number },
    purchasedAt: now(),
  };
  ticketStorage.save(email, ticket);

  return { ok: true, ticket };
};
