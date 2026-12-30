import { useLocation } from 'react-router';
import { makeSeatRow, testCinema, testSeat, testShowtime } from '@src/api/testTickets';
import { makeShow } from '@src/store/shows/testShows';
import { renderHookWithStore } from '@src/store/testStore';
import { trackEvent } from '@src/tasks/trackEvent';
import { initialChoices, ticketChoicesStore } from '@src/flows/BuyTicket/store/store';
import { loadSeats } from './tasks/loadSeats';
import { usePresenter } from './usePresenter';

vi.mock('./tasks/loadSeats', () => ({ loadSeats: vi.fn() }));
vi.mock('@src/tasks/trackEvent', () => ({ trackEvent: vi.fn() }));

const renderStep = () => renderHookWithStore(() => ({ step: usePresenter(), path: useLocation().pathname }));

beforeEach(() => {
  ticketChoicesStore.set({ ...initialChoices, show: makeShow(7, []), cinema: testCinema, showtime: testShowtime });
  vi.mocked(loadSeats).mockReset().mockResolvedValue({ data: [makeSeatRow('A', 2)] });
  vi.mocked(trackEvent).mockReset();
});

it('loads the hall plan of the chosen screening', async () => {
  const { result } = renderStep();

  await waitFor(() => expect(result.current.step.isLoading).toBe(false));

  expect(loadSeats).toHaveBeenCalledWith('luna', '2030-01-07T19:30');
  expect(result.current.step.rows).toEqual([makeSeatRow('A', 2)]);
  expect(result.current.step).toMatchObject({ chosenLabel: null, canContinue: false });
});

it('shows the error and loads again on retry', async () => {
  vi.mocked(loadSeats).mockResolvedValueOnce({ error: 'Server down' });
  const { result } = renderStep();
  await waitFor(() => expect(result.current.step.error).toBe('Server down'));

  await act(async () => result.current.step.handleRetry());

  await waitFor(() => expect(result.current.step.rows).toHaveLength(1));
});

it('does not continue without a seat', async () => {
  const { result } = renderStep();
  await waitFor(() => expect(result.current.step.isLoading).toBe(false));

  act(() => result.current.step.handleContinue());

  expect(trackEvent).not.toHaveBeenCalled();
  expect(result.current.path).toBe('/');
});

it('continues with the chosen seat to the summary', async () => {
  ticketChoicesStore.set({ seat: testSeat });
  const { result } = renderStep();
  await waitFor(() => expect(result.current.step.isLoading).toBe(false));
  expect(result.current.step).toMatchObject({ chosenLabel: 'Row C, seat 4', canContinue: true });

  act(() => result.current.step.handleContinue());

  expect(trackEvent).toHaveBeenCalledWith('ticket_step_completed', { showId: 7, step: 'seat', choice: 'C4' });
  expect(result.current.path).toBe('/buy-ticket/7/summary');
});
