import type { BuyTicketParams } from '#src/tasks/buyTicket.ts';

type Parsed = { ok: true; value: BuyTicketParams } | { ok: false; error: string };

const isText = (value: unknown): value is string => typeof value === 'string' && value.length > 0 && value.length <= 40;

/** Reads the body of a ticket order: a show id from 1 and the ids of the cinema, the showtime and the seat. */
export const parseTicketOrder = (body: unknown): Parsed => {
  const { showId, cinemaId, showtimeId, seatId } = (body ?? {}) as Record<string, unknown>;

  if (typeof showId !== 'number' || !Number.isInteger(showId) || showId < 1) {
    return { ok: false, error: 'The show id must be a whole number from 1' };
  }
  if (!isText(cinemaId) || !isText(showtimeId) || !isText(seatId)) {
    return { ok: false, error: 'Choose the cinema, the showtime and the seat' };
  }

  return { ok: true, value: { showId, cinemaId, showtimeId, seatId } };
};
