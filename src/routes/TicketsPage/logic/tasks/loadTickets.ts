import { isUnauthorized } from '@src/api/request';
import { fetchTickets } from '@src/api/ticketsApi';
import type { Ticket } from '@src/api/ticketTypes';
import { endSession, SESSION_ENDED } from '@src/tasks/endSession';
import type { TaskResult } from '@src/tasks/types';

/** The user's upcoming tickets, the soonest first. No live session: the session ends. */
export const loadTickets = async (): Promise<TaskResult<Ticket[]>> => {
  try {
    const tickets = await fetchTickets();

    return { data: tickets };
  } catch (error) {
    if (isUnauthorized(error)) {
      endSession();

      return { error: SESSION_ENDED };
    }

    const message = error instanceof Error ? error.message : 'Unknown error';

    return { error: message };
  }
};
