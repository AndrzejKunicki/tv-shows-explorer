// The cinema catalog and tickets (as `server/src/api/types.ts` sends them); kept apart from types.ts for its size.
import type { Show } from './types';

export interface Cinema {
  id: string;
  name: string;
  address: string;
}

/** One screening: the date and time in the cinema's own time zone, and the moment it starts (ms since epoch). */
export interface Showtime {
  /** `YYYY-MM-DDTHH:mm`, cinema time. */
  id: string;
  date: string;
  time: string;
  startsAt: number;
}

/** A seat in the hall: row letter and number. */
export interface Seat {
  /** `C7`. */
  id: string;
  row: string;
  number: number;
}

/** A seat on the hall plan of one screening: free or taken. */
export interface HallSeat extends Seat {
  isTaken: boolean;
}

export interface SeatRow {
  row: string;
  seats: HallSeat[];
}

/** A bought ticket: what, where, when and which seat. */
export interface Ticket {
  id: string;
  show: Show;
  cinema: Cinema;
  showtime: Showtime;
  seat: Seat;
  purchasedAt: number;
}

/** What the user buys: the server checks every id and takes the show and the hall from its own data. */
export interface TicketOrder {
  showId: number;
  cinemaId: string;
  showtimeId: string;
  seatId: string;
}
