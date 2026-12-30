import type { Show } from '@src/api/types';
import type { Cinema, Seat, Showtime } from '@src/api/ticketTypes';
import { formatSeat, formatShowtimeDay } from '@src/utils/ticket';
import { getPosterUrl } from '@src/utils/show';

export interface TicketDetailsProps {
  show: Show;
  cinema: Cinema;
  showtime: Showtime;
  seat: Seat;
}

/** What the `TicketDetails` view gets: ready texts. */
export interface TicketDetailsPresenter {
  name: string;
  imageUrl: string | null;
  cinemaName: string;
  address: string;
  day: string;
  time: string;
  seatLabel: string;
}

export const usePresenter = ({ show, cinema, showtime, seat }: TicketDetailsProps): TicketDetailsPresenter => {
  const { name } = show;
  const { name: cinemaName, address } = cinema;
  const { time } = showtime;
  const imageUrl = getPosterUrl(show);
  const day = formatShowtimeDay(showtime.date);
  const seatLabel = formatSeat(seat);

  return { name, imageUrl, cinemaName, address, day, time, seatLabel };
};
