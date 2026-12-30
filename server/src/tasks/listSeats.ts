import type { SeatRow } from '#src/api/types.ts';
import { buildSeatRows } from './utils/cinemaSchedule.ts';
import { findScreening, type FindScreeningResult } from './findScreening.ts';

export type ListSeatsResult = { ok: true; rows: SeatRow[] } | Extract<FindScreeningResult, { ok: false }>;

/** The hall for one screening: every seat, free or taken. */
export const listSeats = (cinemaId: string, showtimeId: string, now: number = Date.now()): ListSeatsResult => {
  const screening = findScreening(cinemaId, showtimeId, now);
  if (!screening.ok) {
    return screening;
  }

  const rows = buildSeatRows(screening.cinema, showtimeId);

  return { ok: true, rows };
};
