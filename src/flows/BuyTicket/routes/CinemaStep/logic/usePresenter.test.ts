import { useLocation } from 'react-router';
import { testCinema } from '@src/api/testTickets';
import { makeShow } from '@src/store/shows/testShows';
import { renderHookWithStore } from '@src/store/testStore';
import { trackEvent } from '@src/tasks/trackEvent';
import { initialChoices, ticketChoicesStore } from '@src/flows/BuyTicket/store/store';
import { chooseCinema } from './tasks/chooseCinema';
import { loadCinemas } from './tasks/loadCinemas';
import { usePresenter } from './usePresenter';

vi.mock('./tasks/loadCinemas', () => ({ loadCinemas: vi.fn() }));
vi.mock('./tasks/chooseCinema', () => ({ chooseCinema: vi.fn() }));
vi.mock('@src/tasks/trackEvent', () => ({ trackEvent: vi.fn() }));

const renderStep = () => renderHookWithStore(() => ({ step: usePresenter(), path: useLocation().pathname }));

beforeEach(() => {
  ticketChoicesStore.set({ ...initialChoices, show: makeShow(7, []) });
  vi.mocked(loadCinemas).mockReset().mockResolvedValue({ data: [testCinema] });
  vi.mocked(chooseCinema).mockReset();
  vi.mocked(trackEvent).mockReset();
});

it('loads the cinemas', async () => {
  const { result } = renderStep();
  expect(result.current.step.isLoading).toBe(true);

  await waitFor(() => expect(result.current.step.isLoading).toBe(false));

  expect(result.current.step.options).toEqual([{ id: 'luna', name: 'Luna', address: '28 Main Street', isSelected: false }]);
});

it('shows the error and loads again on retry', async () => {
  vi.mocked(loadCinemas).mockResolvedValueOnce({ error: 'Server down' });
  const { result } = renderStep();
  await waitFor(() => expect(result.current.step.error).toBe('Server down'));

  await act(async () => result.current.step.handleRetry());

  await waitFor(() => expect(result.current.step.options).toHaveLength(1));
  expect(result.current.step.error).toBeNull();
});

it('chooses the cinema, records the step and goes to the showtimes', async () => {
  const { result } = renderStep();
  await waitFor(() => expect(result.current.step.isLoading).toBe(false));

  act(() => result.current.step.handleChoose('luna'));

  expect(chooseCinema).toHaveBeenCalledWith(testCinema);
  expect(trackEvent).toHaveBeenCalledWith('ticket_step_completed', { showId: 7, step: 'cinema', choice: 'luna' });
  expect(result.current.path).toBe('/buy-ticket/7/time');
});

it('marks the cinema chosen earlier', async () => {
  ticketChoicesStore.set({ cinema: testCinema });
  const { result } = renderStep();

  await waitFor(() => expect(result.current.step.isLoading).toBe(false));

  expect(result.current.step.options[0].isSelected).toBe(true);
});

it('ignores a cinema it does not know', async () => {
  const { result } = renderStep();
  await waitFor(() => expect(result.current.step.isLoading).toBe(false));

  act(() => result.current.step.handleChoose('nowhere'));

  expect(chooseCinema).not.toHaveBeenCalled();
  expect(result.current.path).toBe('/');
});
