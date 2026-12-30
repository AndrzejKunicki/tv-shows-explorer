import type { Cinema } from '@src/api/ticketTypes';
import { ticketChoicesStore } from '@src/flows/BuyTicket/store/store';

/**
 * Chooses the cinema. Another cinema has other showtimes and seats, so their choices are forgotten;
 * the same cinema again keeps them.
 */
export const chooseCinema = (cinema: Cinema) => {
  if (ticketChoicesStore.get().cinema?.id === cinema.id) {
    return;
  }

  ticketChoicesStore.set({ cinema, showtime: null, seat: null });
};
