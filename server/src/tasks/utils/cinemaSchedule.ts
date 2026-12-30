import type { SeatRow, Showtime } from '#src/api/types.ts';
import { SHOWTIME_DAYS, type CinemaEntry } from '#src/storage/cinema.ts';
import { addDays, getZonedDate, toUtcTime } from './zonedTime.ts';

/** Share of the seats shown as taken: mock data, the same for the same screening every time. */
const TAKEN_SHARE = 0.3;

/** The showtimes of the cinema from now on: its daily times for the next days, without the ones already started. */
export const buildShowtimes = (cinema: CinemaEntry, now: number): Showtime[] => {
  const today = getZonedDate(now, cinema.timeZone);
  const days = Array.from({ length: SHOWTIME_DAYS }, (_, index) => addDays(today, index));
  const showtimes = days.flatMap((date) =>
    cinema.times.map((time) => ({ id: `${date}T${time}`, date, time, startsAt: toUtcTime(date, time, cinema.timeZone) })),
  );
  const upcoming = showtimes.filter((showtime) => showtime.startsAt > now);

  return upcoming;
};

/** A stable number 0..1 for a text (FNV-1a hash with a final mix): the same seat of the same screening is always taken or free. */
const hashToShare = (text: string) => {
  let hash = 2166136261;
  for (const char of text) {
    hash = Math.imul(hash ^ char.charCodeAt(0), 16777619);
  }
  // Final mix (as in MurmurHash3): similar texts like `A1` and `A2` get unrelated numbers
  hash = Math.imul(hash ^ (hash >>> 16), 0x85ebca6b);
  hash = Math.imul(hash ^ (hash >>> 13), 0xc2b2ae35);
  const share = ((hash ^ (hash >>> 16)) >>> 0) / 4294967296;

  return share;
};

/** Whether the seat is taken: mock data, not real bookings (the task does not ask to check availability). */
export const isSeatTaken = (cinemaId: string, showtimeId: string, seatId: string) => {
  const isTaken = hashToShare(`${cinemaId}|${showtimeId}|${seatId}`) < TAKEN_SHARE;

  return isTaken;
};

/** The hall of the cinema for one screening: rows A, B, … with numbered seats, some of them taken. */
export const buildSeatRows = (cinema: CinemaEntry, showtimeId: string): SeatRow[] => {
  const rows = Array.from({ length: cinema.rowCount }, (_, rowIndex) => {
    const row = String.fromCharCode(65 + rowIndex);
    const seats = Array.from({ length: cinema.seatsPerRow }, (_, seatIndex) => {
      const number = seatIndex + 1;
      const id = `${row}${number}`;

      return { id, row, number, isTaken: isSeatTaken(cinema.id, showtimeId, id) };
    });

    return { row, seats };
  });

  return rows;
};
