import type { Seat } from '@src/api/ticketTypes';

const WEEKDAYS = ['Sun', 'Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat'];
const MONTHS = ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun', 'Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec'];

/**
 * The day of a showtime as the cinema has it (`YYYY-MM-DD`, cinema time): "Mon, 7 Jan". Read as a calendar day,
 * not a moment, so the user's own time zone does not move it.
 */
export const formatShowtimeDay = (date: string) => {
  const [year, month, day] = date.split('-').map(Number);
  const weekday = WEEKDAYS[new Date(Date.UTC(year, month - 1, day)).getUTCDay()];
  const text = `${weekday}, ${day} ${MONTHS[month - 1]}`;

  return text;
};

/** The seat in words: "Row C, seat 4". */
export const formatSeat = (seat: Seat) => `Row ${seat.row}, seat ${seat.number}`;
