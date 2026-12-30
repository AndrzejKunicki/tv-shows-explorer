import type { Seat } from '@src/api/ticketTypes';
import { ticketChoicesStore } from '@src/flows/BuyTicket/store/store';

/** Chooses the seat (only its place: whether it is free is a matter of the hall plan and the server). */
export const chooseSeat = ({ id, row, number }: Seat) => {
  ticketChoicesStore.set({ seat: { id, row, number } });
};
