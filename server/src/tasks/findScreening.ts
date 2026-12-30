import type { Showtime } from '#src/api/types.ts';
import { cinemaStorage, type CinemaEntry } from '#src/storage/cinema.ts';
import { buildShowtimes } from './utils/cinemaSchedule.ts';

export type FindScreeningResult =
  | { ok: true; cinema: CinemaEntry; showtime: Showtime }
  | { ok: false; error: 'unknown-cinema' | 'unknown-showtime' };

/** The cinema and one of its upcoming showtimes; a showtime already started (or never planned) is unknown. */
export const findScreening = (cinemaId: string, showtimeId: string, now: number = Date.now()): FindScreeningResult => {
  const cinema = cinemaStorage.find(cinemaId);
  if (!cinema) {
    return { ok: false, error: 'unknown-cinema' };
  }

  const showtime = buildShowtimes(cinema, now).find((upcoming) => upcoming.id === showtimeId);
  if (!showtime) {
    return { ok: false, error: 'unknown-showtime' };
  }

  return { ok: true, cinema, showtime };
};
