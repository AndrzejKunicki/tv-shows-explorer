import { useLocation } from 'react-router';
import { testCinema, testShowtime } from '@src/api/testTickets';
import { makeShow } from '@src/store/shows/testShows';
import { renderHookWithStore } from '@src/store/testStore';
import { trackEvent } from '@src/tasks/trackEvent';
import { initialChoices, ticketChoicesStore } from '@src/flows/BuyTicket/store/store';
import { chooseShowtime } from './tasks/chooseShowtime';
import { loadShowtimes } from './tasks/loadShowtimes';
import { usePresenter } from './usePresenter';

vi.mock('./tasks/loadShowtimes', () => ({ loadShowtimes: vi.fn() }));
vi.mock('./tasks/chooseShowtime', () => ({ chooseShowtime: vi.fn() }));
vi.mock('@src/tasks/trackEvent', () => ({ trackEvent: vi.fn() }));

const renderStep = () => renderHookWithStore(() => ({ step: usePresenter(), path: useLocation().pathname }));

beforeEach(() => {
  ticketChoicesStore.set({ ...initialChoices, show: makeShow(7, []), cinema: testCinema });
  vi.mocked(loadShowtimes).mockReset().mockResolvedValue({ data: [testShowtime] });
  vi.mocked(chooseShowtime).mockReset();
  vi.mocked(trackEvent).mockReset();
});

it('loads the showtimes of the chosen cinema by day', async () => {
  const { result } = renderStep();

  await waitFor(() => expect(result.current.step.isLoading).toBe(false));

  expect(loadShowtimes).toHaveBeenCalledWith('luna');
  expect(result.current.step.cinemaName).toBe('Luna');
  expect(result.current.step.days).toEqual([
    { date: '2030-01-07', label: 'Mon, 7 Jan', times: [{ id: '2030-01-07T19:30', time: '19:30', isSelected: false }] },
  ]);
  expect(result.current.step.isEmpty).toBe(false);
});

it('tells when the cinema has no showtimes', async () => {
  vi.mocked(loadShowtimes).mockResolvedValue({ data: [] });
  const { result } = renderStep();

  await waitFor(() => expect(result.current.step.isEmpty).toBe(true));
});

it('shows the error and loads again on retry', async () => {
  vi.mocked(loadShowtimes).mockResolvedValueOnce({ error: 'Server down' });
  const { result } = renderStep();
  await waitFor(() => expect(result.current.step.error).toBe('Server down'));
  expect(result.current.step.isEmpty).toBe(false);

  await act(async () => result.current.step.handleRetry());

  await waitFor(() => expect(result.current.step.days).toHaveLength(1));
});

it('chooses the showtime, records the step and goes to the seats', async () => {
  const { result } = renderStep();
  await waitFor(() => expect(result.current.step.isLoading).toBe(false));

  act(() => result.current.step.handleChoose('2030-01-07T19:30'));

  expect(chooseShowtime).toHaveBeenCalledWith(testShowtime);
  expect(trackEvent).toHaveBeenCalledWith('ticket_step_completed', {
    showId: 7,
    step: 'time',
    choice: '2030-01-07T19:30',
  });
  expect(result.current.path).toBe('/buy-ticket/7/seat');
});

it('marks the showtime chosen earlier and ignores one it does not know', async () => {
  ticketChoicesStore.set({ showtime: testShowtime });
  const { result } = renderStep();
  await waitFor(() => expect(result.current.step.isLoading).toBe(false));
  expect(result.current.step.days[0].times[0].isSelected).toBe(true);

  act(() => result.current.step.handleChoose('2030-01-07T23:59'));

  expect(chooseShowtime).not.toHaveBeenCalled();
});
