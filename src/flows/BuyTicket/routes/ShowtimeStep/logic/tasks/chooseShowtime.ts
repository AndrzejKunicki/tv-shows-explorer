import type { Showtime } from '@src/api/ticketTypes';
import { ticketChoicesStore } from '@src/flows/BuyTicket/store/store';

/** Chooses the showtime. Another showtime has other free seats, so the seat is forgotten; the same one keeps it. */
export const chooseShowtime = (showtime: Showtime) => {
  if (ticketChoicesStore.get().showtime?.id === showtime.id) {
    return;
  }

  ticketChoicesStore.set({ showtime, seat: null });
};
