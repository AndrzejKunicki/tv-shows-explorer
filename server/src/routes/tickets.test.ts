import { makeShow } from '#src/api/testShows.ts';
import type { Ticket } from '#src/api/types.ts';
import { tokenStorage } from '#src/storage/token.ts';
import { buyTicket } from '#src/tasks/buyTicket.ts';
import { listUpcomingTickets } from '#src/tasks/listUpcomingTickets.ts';
import { request as send } from '#src/testServer.ts';

vi.mock('#src/tasks/buyTicket.ts', () => ({ buyTicket: vi.fn() }));
vi.mock('#src/tasks/listUpcomingTickets.ts', () => ({ listUpcomingTickets: vi.fn() }));

const TOKEN = '9e948ea3-e7bc-47b8-9f69-ef6e53bc0c90';
const OLD_TOKEN = 'd798a87e-cc4e-4666-9526-db156bfb1e15';
const ticket: Ticket = {
  id: '562e2459-27bf-4396-8dce-6d9f294abea8',
  show: makeShow(7, []),
  cinema: { id: 'luna', name: 'Luna', address: '28 Main Street' },
  showtime: { id: '2030-01-01T19:30', date: '2030-01-01', time: '19:30', startsAt: 1 },
  seat: { id: 'C4', row: 'C', number: 4 },
  purchasedAt: 0,
};
const order = { showId: 7, cinemaId: 'luna', showtimeId: '2030-01-01T19:30', seatId: 'C4' };

/** Requests as the logged-in user ann@x.io (her session token is TOKEN). */
const request = (path: string, body?: unknown) =>
  send(path, {
    method: body === undefined ? 'GET' : 'POST',
    headers: { Authorization: `Bearer ${TOKEN}`, 'Content-Type': 'application/json' },
    body: body === undefined ? undefined : JSON.stringify(body),
  });

beforeEach(() => {
  tokenStorage.clear();
  tokenStorage.save(TOKEN, 'ann@x.io');
  vi.clearAllMocks();
});

it('GET /api/tickets returns the upcoming tickets of the logged-in user', async () => {
  vi.mocked(listUpcomingTickets).mockReturnValue([ticket]);

  const response = await request('/api/tickets');

  expect(response).toMatchObject({ status: 200, body: [ticket] });
  expect(listUpcomingTickets).toHaveBeenCalledWith('ann@x.io');
});

it('POST /api/tickets buys the ticket for the user and returns it with 201', async () => {
  vi.mocked(buyTicket).mockResolvedValue({ ok: true, ticket });

  const response = await request('/api/tickets', order);

  expect(response).toMatchObject({ status: 201, body: ticket });
  expect(buyTicket).toHaveBeenCalledWith('ann@x.io', order);
});

it('answers 400 for an incomplete order without buying', async () => {
  const response = await request('/api/tickets', { ...order, seatId: undefined });

  expect(response.status).toBe(400);
  expect(buyTicket).not.toHaveBeenCalled();
});

it('answers each refusal with its status', async () => {
  vi.mocked(buyTicket).mockResolvedValueOnce({ ok: false, error: 'seat-taken' });
  vi.mocked(buyTicket).mockResolvedValueOnce({ ok: false, error: 'show-not-found' });
  vi.mocked(buyTicket).mockResolvedValueOnce({ ok: false, error: 'unknown-showtime' });

  expect((await request('/api/tickets', order)).status).toBe(409);
  expect((await request('/api/tickets', order)).status).toBe(404);
  expect((await request('/api/tickets', order)).status).toBe(400);
});

it('answers 401 without a live session', async () => {
  const list = await send('/api/tickets');
  const buy = await send('/api/tickets', { method: 'POST', headers: { Authorization: `Bearer ${OLD_TOKEN}` } });

  expect(list.status).toBe(401);
  expect(buy.status).toBe(401);
  expect(buyTicket).not.toHaveBeenCalled();
});
