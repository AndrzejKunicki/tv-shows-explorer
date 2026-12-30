import { fetchShow } from '@src/api/showsApi';
import { makeShow } from '@src/store/shows/testShows';
import { initialChoices, ticketChoicesStore } from '@src/flows/BuyTicket/store/store';
import { startTicketFlow } from './startTicketFlow';

vi.mock('@src/api/showsApi', () => ({ fetchShow: vi.fn() }));
const fetchShowMock = vi.mocked(fetchShow);
const cinema = { id: 'luna', name: 'Luna', address: '28 Main Street' };

beforeEach(() => {
  ticketChoicesStore.set(initialChoices);
  fetchShowMock.mockReset().mockResolvedValue(makeShow(7, []));
});

it('loads the show and starts with no choices', async () => {
  ticketChoicesStore.set({ show: makeShow(3, []), cinema });

  const result = await startTicketFlow(7);

  expect(fetchShowMock).toHaveBeenCalledWith(7);
  expect(result).toEqual({ data: makeShow(7, []) });
  expect(ticketChoicesStore.get()).toEqual({ ...initialChoices, show: makeShow(7, []) });
});

it('keeps the same show but forgets the earlier choices', async () => {
  ticketChoicesStore.set({ show: makeShow(7, []), cinema });

  const result = await startTicketFlow(7);

  expect(fetchShowMock).not.toHaveBeenCalled();
  expect(result).toEqual({ data: makeShow(7, []) });
  expect(ticketChoicesStore.get().cinema).toBeNull();
});

it('returns the error when the show cannot be loaded', async () => {
  fetchShowMock.mockRejectedValue(new Error('Show not found'));

  const result = await startTicketFlow(99);

  expect(result).toEqual({ error: 'Show not found' });
  expect(ticketChoicesStore.get().show).toBeNull();
});
