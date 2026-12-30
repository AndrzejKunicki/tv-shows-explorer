import type { Showtime } from '@src/api/ticketTypes';
import { formatShowtimeDay } from '@src/utils/ticket';

export interface ShowtimeDay {
  date: string;
  /** "Mon, 7 Jan". */
  label: string;
  showtimes: Showtime[];
}

/** The showtimes by day, in the order they come (the soonest first). */
export const groupShowtimesByDay = (showtimes: Showtime[]): ShowtimeDay[] => {
  const days: ShowtimeDay[] = [];
  for (const showtime of showtimes) {
    const last = days.at(-1);
    if (last && last.date === showtime.date) {
      last.showtimes.push(showtime);
      continue;
    }
    days.push({ date: showtime.date, label: formatShowtimeDay(showtime.date), showtimes: [showtime] });
  }

  return days;
};
