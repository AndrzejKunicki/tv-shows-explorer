import type { Show } from '@src/api/types';
import type { Cinema, Seat, Showtime } from '@src/api/ticketTypes';
import { createSmallStore } from '@src/store/createSmallStore';

/**
 * What the user has chosen so far, kept between the steps of the purchase (each step is its own address).
 * Only in memory: a reload starts the purchase again. A new choice clears the later ones.
 */
export interface TicketChoices {
  /** The show of the purchase; a purchase of another show starts with empty choices. */
  show: Show | null;
  cinema: Cinema | null;
  showtime: Showtime | null;
  seat: Seat | null;
}

export const initialChoices: TicketChoices = { show: null, cinema: null, showtime: null, seat: null };

/** The flow's own small store: its tasks read and write it, its presenters read it through `useTicketChoices`. */
export const ticketChoicesStore = createSmallStore(initialChoices);
