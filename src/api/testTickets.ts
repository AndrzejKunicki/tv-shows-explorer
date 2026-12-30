import { makeShow } from '@src/store/shows/testShows';
import type { Cinema, HallSeat, SeatRow, Showtime, Ticket } from './ticketTypes';

export const testCinema: Cinema = { id: 'luna', name: 'Luna', address: '28 Main Street' };

export const testShowtime: Showtime = { id: '2030-01-07T19:30', date: '2030-01-07', time: '19:30', startsAt: 1_894_041_000_000 };

export const testSeat = { id: 'C4', row: 'C', number: 4 };

/** A row of the hall plan: seats 1..count, the given numbers taken. */
export const makeSeatRow = (row: string, count: number, taken: number[] = []): SeatRow => {
  const seats = Array.from({ length: count }, (_, index): HallSeat => {
    const number = index + 1;

    return { id: `${row}${number}`, row, number, isTaken: taken.includes(number) };
  });

  return { row, seats };
};

/** A ticket of show 7 at Luna, seat C4; `id` is a UUID, as the server makes it. */
export const makeTicket = (id: string, overrides: Partial<Ticket> = {}): Ticket => ({
  id,
  show: makeShow(7, ['Drama']),
  cinema: testCinema,
  showtime: testShowtime,
  seat: testSeat,
  purchasedAt: 0,
  ...overrides,
});
