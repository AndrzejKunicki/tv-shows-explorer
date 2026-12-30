import type { Showtime } from '#src/api/types.ts';
import { cinemaStorage } from '#src/storage/cinema.ts';
import { buildShowtimes } from './utils/cinemaSchedule.ts';

export type ListShowtimesResult = { ok: true; showtimes: Showtime[] } | { ok: false; error: 'unknown-cinema' };

/** The upcoming showtimes of the cinema, the soonest first. */
export const listShowtimes = (cinemaId: string, now: number = Date.now()): ListShowtimesResult => {
  const cinema = cinemaStorage.find(cinemaId);
  if (!cinema) {
    return { ok: false, error: 'unknown-cinema' };
  }

  const showtimes = buildShowtimes(cinema, now).sort((a, b) => a.startsAt - b.startsAt);

  return { ok: true, showtimes };
};
