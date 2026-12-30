import { request } from './request';
import type { Cinema, SeatRow, Showtime, Ticket, TicketOrder } from './ticketTypes';

/** All cinemas of the catalog. */
export const fetchCinemas = async (): Promise<Cinema[]> => {
  const cinemas = await request<Cinema[]>('/api/cinemas');

  return cinemas;
};

/** The upcoming showtimes of the cinema, the soonest first. */
export const fetchShowtimes = async (cinemaId: string): Promise<Showtime[]> => {
  const showtimes = await request<Showtime[]>(`/api/cinemas/${encodeURIComponent(cinemaId)}/showtimes`);

  return showtimes;
};

/** The hall plan of one screening: rows of seats, free or taken. */
export const fetchSeats = async (cinemaId: string, showtimeId: string): Promise<SeatRow[]> => {
  const path = `/api/cinemas/${encodeURIComponent(cinemaId)}/showtimes/${encodeURIComponent(showtimeId)}/seats`;
  const rows = await request<SeatRow[]>(path);

  return rows;
};

/** The user's upcoming tickets, the soonest first. */
export const fetchTickets = async (): Promise<Ticket[]> => {
  const tickets = await request<Ticket[]>('/api/tickets');

  return tickets;
};

/** Buys the ticket on the server and returns it. */
export const orderTicket = async (order: TicketOrder): Promise<Ticket> => {
  const ticket = await request<Ticket>('/api/tickets', { method: 'POST', body: order });

  return ticket;
};
