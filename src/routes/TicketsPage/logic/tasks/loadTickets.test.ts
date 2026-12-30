import { ApiError } from '@src/api/request';
import { fetchTickets } from '@src/api/ticketsApi';
import { makeTicket } from '@src/api/testTickets';
import { endSession, SESSION_ENDED } from '@src/tasks/endSession';
import { loadTickets } from './loadTickets';

vi.mock('@src/api/ticketsApi', () => ({ fetchTickets: vi.fn() }));
vi.mock('@src/tasks/endSession', async (importOriginal) => ({
  ...(await importOriginal<typeof import('@src/tasks/endSession')>()),
  endSession: vi.fn(),
}));

const TICKET_ID = '0b7e4a2c-9f1d-4c3b-8e5a-7d2f6c1b9a03';

beforeEach(() => {
  vi.mocked(endSession).mockReset();
});

it('returns the upcoming tickets', async () => {
  vi.mocked(fetchTickets).mockResolvedValue([makeTicket(TICKET_ID)]);

  expect(await loadTickets()).toEqual({ data: [makeTicket(TICKET_ID)] });
});

it('returns the error of the request', async () => {
  vi.mocked(fetchTickets).mockRejectedValue(new Error('Server down'));

  expect(await loadTickets()).toEqual({ error: 'Server down' });
  expect(endSession).not.toHaveBeenCalled();
});

it('ends the session when the server has none', async () => {
  vi.mocked(fetchTickets).mockRejectedValue(new ApiError('Log in first', 401));

  expect(await loadTickets()).toEqual({ error: SESSION_ENDED });
  expect(endSession).toHaveBeenCalled();
});
