import { fetchShowtimes } from '@src/api/ticketsApi';
import type { Showtime } from '@src/api/ticketTypes';
import type { TaskResult } from '@src/tasks/types';

/** The upcoming showtimes of the cinema, the soonest first. */
export const loadShowtimes = async (cinemaId: string): Promise<TaskResult<Showtime[]>> => {
  try {
    const showtimes = await fetchShowtimes(cinemaId);

    return { data: showtimes };
  } catch (error) {
    const message = error instanceof Error ? error.message : 'Unknown error';

    return { error: message };
  }
};
