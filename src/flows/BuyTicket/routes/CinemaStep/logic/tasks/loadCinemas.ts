import { fetchCinemas } from '@src/api/ticketsApi';
import type { Cinema } from '@src/api/ticketTypes';
import type { TaskResult } from '@src/tasks/types';

/** The cinemas the user can choose from. */
export const loadCinemas = async (): Promise<TaskResult<Cinema[]>> => {
  try {
    const cinemas = await fetchCinemas();

    return { data: cinemas };
  } catch (error) {
    const message = error instanceof Error ? error.message : 'Unknown error';

    return { error: message };
  }
};
