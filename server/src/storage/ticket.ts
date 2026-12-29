import type { Ticket } from '#src/api/types.ts';

/** Bought tickets in server memory: a list per user (keyed by email), in the order they were bought. */
const ticket: Record<string, Ticket[]> = {};

/** Tickets as a small database: named reads and writes, no rules (see the ticket tasks). */
export const ticketStorage = {
  list: (email: string): Ticket[] => ticket[email] ?? [],
  save: (email: string, newTicket: Ticket) => {
    ticket[email] = [...(ticket[email] ?? []), newTicket];
  },
  clear: () => {
    for (const email of Object.keys(ticket)) {
      delete ticket[email];
    }
  },
};
