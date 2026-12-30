import { ApiError } from '@src/api/request';
import { orderTicket } from '@src/api/ticketsApi';
import { makeTicket, testCinema, testSeat, testShowtime } from '@src/api/testTickets';
import { makeShow } from '@src/store/shows/testShows';
import { endSession, SESSION_ENDED } from '@src/tasks/endSession';
import { initialChoices, ticketChoicesStore } from '@src/flows/BuyTicket/store/store';
import { buyTicket } from './buyTicket';

vi.mock('@src/api/ticketsApi', () => ({ orderTicket: vi.fn() }));
vi.mock('@src/tasks/endSession', async (importOriginal) => ({
  ...(await importOriginal<typeof import('@src/tasks/endSession')>()),
  endSession: vi.fn(),
}));

const TICKET_ID = '6d0f3c3e-2b0a-4d7c-a1f8-5e9b2c4d7a10';
const allChosen = { show: makeShow(7, []), cinema: testCinema, showtime: testShowtime, seat: testSeat };

beforeEach(() => {
  ticketChoicesStore.set(allChosen);
  vi.mocked(orderTicket).mockReset().mockResolvedValue(makeTicket(TICKET_ID));
  vi.mocked(endSession).mockReset();
});

it('orders the chosen ticket and returns it', async () => {
  const result = await buyTicket();

  expect(orderTicket).toHaveBeenCalledWith({ showId: 7, cinemaId: 'luna', showtimeId: '2030-01-07T19:30', seatId: 'C4' });
  expect(result).toEqual({ data: makeTicket(TICKET_ID) });
});

it('does not order without all the choices', async () => {
  ticketChoicesStore.set({ ...initialChoices, show: makeShow(7, []) });

  const result = await buyTicket();

  expect(orderTicket).not.toHaveBeenCalled();
  expect(result.error).toBe('Choose a cinema, a showtime and a seat first');
});

it("returns the server's reason for a refusal", async () => {
  vi.mocked(orderTicket).mockRejectedValue(new ApiError('The seat is already taken', 409));

  expect(await buyTicket()).toEqual({ error: 'The seat is already taken' });
  expect(endSession).not.toHaveBeenCalled();
});

it('ends the session when the server has none', async () => {
  vi.mocked(orderTicket).mockRejectedValue(new ApiError('Log in first', 401));

  expect(await buyTicket()).toEqual({ error: SESSION_ENDED });
  expect(endSession).toHaveBeenCalled();
});
