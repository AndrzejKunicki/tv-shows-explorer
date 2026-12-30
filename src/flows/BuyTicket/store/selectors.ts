import { useSyncExternalStore } from 'react';
import { ticketChoicesStore, type TicketChoices } from './store';

/** The choices of the purchase, for a presenter (it redraws when they change). */
export const useTicketChoices = (): TicketChoices =>
  useSyncExternalStore(ticketChoicesStore.subscribe, ticketChoicesStore.get);
