import { fetchSeats } from '@src/api/ticketsApi';
import type { SeatRow } from '@src/api/ticketTypes';
import type { TaskResult } from '@src/tasks/types';

/** The hall plan of the screening: rows of seats, free or taken. */
export const loadSeats = async (cinemaId: string, showtimeId: string): Promise<TaskResult<SeatRow[]>> => {
  try {
    const rows = await fetchSeats(cinemaId, showtimeId);

    return { data: rows };
  } catch (error) {
    const message = error instanceof Error ? error.message : 'Unknown error';

    return { error: message };
  }
};
