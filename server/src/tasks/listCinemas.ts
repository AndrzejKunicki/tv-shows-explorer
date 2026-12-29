import type { Cinema } from '#src/api/types.ts';
import { cinemaStorage } from '#src/storage/cinema.ts';

/** The cinemas to choose from: name and address only, the hall and the time zone stay on the server. */
export const listCinemas = (): Cinema[] => {
  const cinemas = cinemaStorage.list().map(({ id, name, address }) => ({ id, name, address }));

  return cinemas;
};
