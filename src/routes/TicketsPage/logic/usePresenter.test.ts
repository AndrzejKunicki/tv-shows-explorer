import { makeTicket } from '@src/api/testTickets';
import { showToast } from '@src/features/toasts';
import { SESSION_ENDED } from '@src/tasks/endSession';
import { trackEvent } from '@src/tasks/trackEvent';
import { loadTickets } from './tasks/loadTickets';
import { usePresenter } from './usePresenter';

vi.mock('./tasks/loadTickets', () => ({ loadTickets: vi.fn() }));
vi.mock('@src/tasks/trackEvent', () => ({ trackEvent: vi.fn() }));
vi.mock('@src/features/toasts', () => ({ showToast: vi.fn() }));

const TICKET_ID = '9d3b5f7a-1c2e-4a6b-8f0d-3e5a7c9b1d24';

beforeEach(() => {
  vi.mocked(loadTickets).mockReset().mockResolvedValue({ data: [makeTicket(TICKET_ID)] });
  vi.mocked(trackEvent).mockReset();
  vi.mocked(showToast).mockReset();
});

it('records the visit and loads the tickets', async () => {
  const { result } = renderHook(() => usePresenter());
  expect(result.current.isLoading).toBe(true);

  await waitFor(() => expect(result.current.isLoading).toBe(false));

  expect(trackEvent).toHaveBeenCalledWith('page_viewed', { page: 'tickets' });
  const { show, cinema, showtime, seat } = makeTicket(TICKET_ID);
  expect(result.current.items).toEqual([{ id: TICKET_ID, details: { show, cinema, showtime, seat } }]);
  expect(result.current).toMatchObject({ error: null, isEmpty: false });
});

it('tells when there are no tickets', async () => {
  vi.mocked(loadTickets).mockResolvedValue({ data: [] });
  const { result } = renderHook(() => usePresenter());

  await waitFor(() => expect(result.current.isEmpty).toBe(true));
});

it('shows the error and loads again on retry', async () => {
  vi.mocked(loadTickets).mockResolvedValueOnce({ error: 'Server down' });
  const { result } = renderHook(() => usePresenter());
  await waitFor(() => expect(result.current.error).toBe('Server down'));
  expect(result.current.isEmpty).toBe(false);

  await act(async () => result.current.handleRetry());

  await waitFor(() => expect(result.current.items).toHaveLength(1));
});

it('only tells about an ended session (the page sends the user to log in)', async () => {
  vi.mocked(loadTickets).mockResolvedValue({ error: SESSION_ENDED });
  const { result } = renderHook(() => usePresenter());

  await waitFor(() => expect(result.current.isLoading).toBe(false));

  expect(showToast).toHaveBeenCalledWith('Your session has ended: log in again to see your tickets', 'error');
  expect(result.current.error).toBeNull();
});
