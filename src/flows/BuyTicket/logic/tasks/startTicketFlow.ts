import { fetchShow } from '@src/api/showsApi';
import type { Show } from '@src/api/types';
import { initialChoices, ticketChoicesStore } from '@src/flows/BuyTicket/store/store';
import type { TaskResult } from '@src/tasks/types';

/**
 * Starts the purchase of a ticket for the show: forgets the choices of an earlier purchase and loads the show
 * (the same show is not loaded again).
 */
export const startTicketFlow = async (showId: number): Promise<TaskResult<Show>> => {
  const { show } = ticketChoicesStore.get();
  const sameShow = show?.id === showId ? show : null;
  ticketChoicesStore.set({ ...initialChoices, show: sameShow });
  if (sameShow) {
    return { data: sameShow };
  }

  try {
    const loaded = await fetchShow(showId);
    ticketChoicesStore.set({ show: loaded });

    return { data: loaded };
  } catch (error) {
    const message = error instanceof Error ? error.message : 'Unknown error';

    return { error: message };
  }
};
