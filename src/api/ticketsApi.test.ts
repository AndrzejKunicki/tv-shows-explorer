import { makeShow } from '@src/store/shows/testShows';
import { request } from './request';
import { fetchCinemas, fetchSeats, fetchShowtimes, fetchTickets, orderTicket } from './ticketsApi';

vi.mock('./request', () => ({ request: vi.fn() }));
const requestMock = vi.mocked(request);

const TICKET_ID = '3f1b6a52-8c1e-4f2a-9a57-2f0c6d1e9b44';
const cinema = { id: 'luna', name: 'Luna', address: '28 Main Street' };
const showtime = { id: '2030-01-01T19:30', date: '2030-01-01', time: '19:30', startsAt: 1 };
const seat = { id: 'C4', row: 'C', number: 4 };
const ticket = { id: TICKET_ID, show: makeShow(7, []), cinema, showtime, seat, purchasedAt: 0 };

beforeEach(() => {
  requestMock.mockReset();
});

it('fetchCinemas requests the catalog', async () => {
  requestMock.mockResolvedValue([cinema]);

  expect(await fetchCinemas()).toEqual([cinema]);
  expect(requestMock).toHaveBeenCalledWith('/api/cinemas');
});

it('fetchShowtimes requests the showtimes of the cinema', async () => {
  requestMock.mockResolvedValue([showtime]);

  expect(await fetchShowtimes('luna')).toEqual([showtime]);
  expect(requestMock).toHaveBeenCalledWith('/api/cinemas/luna/showtimes');
});

it('fetchSeats requests the hall plan of the screening', async () => {
  const rows = [{ row: 'C', seats: [{ ...seat, isTaken: false }] }];
  requestMock.mockResolvedValue(rows);

  expect(await fetchSeats('luna', '2030-01-01T19:30')).toEqual(rows);
  expect(requestMock).toHaveBeenCalledWith('/api/cinemas/luna/showtimes/2030-01-01T19%3A30/seats');
});

it('fetchTickets requests the upcoming tickets', async () => {
  requestMock.mockResolvedValue([ticket]);

  expect(await fetchTickets()).toEqual([ticket]);
  expect(requestMock).toHaveBeenCalledWith('/api/tickets');
});

it('orderTicket sends POST with the order and returns the ticket', async () => {
  const order = { showId: 7, cinemaId: 'luna', showtimeId: '2030-01-01T19:30', seatId: 'C4' };
  requestMock.mockResolvedValue(ticket);

  expect(await orderTicket(order)).toEqual(ticket);
  expect(requestMock).toHaveBeenCalledWith('/api/tickets', { method: 'POST', body: order });
});
