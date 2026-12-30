import { useLocation } from 'react-router';
import { makeTicket, testCinema, testSeat, testShowtime } from '@src/api/testTickets';
import { showToast } from '@src/features/toasts';
import { makeShow } from '@src/store/shows/testShows';
import { renderHookWithStore } from '@src/store/testStore';
import { SESSION_ENDED } from '@src/tasks/endSession';
import { trackEvent } from '@src/tasks/trackEvent';
import { initialChoices, ticketChoicesStore } from '@src/flows/BuyTicket/store/store';
import { buyTicket } from './tasks/buyTicket';
import { usePresenter } from './usePresenter';

vi.mock('./tasks/buyTicket', () => ({ buyTicket: vi.fn() }));
vi.mock('@src/tasks/trackEvent', () => ({ trackEvent: vi.fn() }));
vi.mock('@src/features/toasts', () => ({ showToast: vi.fn() }));

const TICKET_ID = 'c2a9f4d1-7b3e-4e8a-9d6c-1f0b5a3e8c27';
const allChosen = { show: makeShow(7, []), cinema: testCinema, showtime: testShowtime, seat: testSeat };
const renderStep = () => renderHookWithStore(() => ({ step: usePresenter(), path: useLocation().pathname }));

beforeEach(() => {
  ticketChoicesStore.set(allChosen);
  vi.mocked(buyTicket).mockReset().mockResolvedValue({ data: makeTicket(TICKET_ID) });
  vi.mocked(trackEvent).mockReset();
  vi.mocked(showToast).mockReset();
});

it('shows the chosen ticket', () => {
  const { result } = renderStep();

  expect(result.current.step.details).toEqual(allChosen);
});

it('buys the ticket, tells about it and goes to the tickets', async () => {
  const { result } = renderStep();

  await act(() => result.current.step.handleBuy());

  expect(showToast).toHaveBeenCalledWith('Ticket bought: "Show 7", Mon, 7 Jan, 19:30, Row C, seat 4', 'success');
  expect(trackEvent).toHaveBeenCalledWith('ticket_purchased', {
    showId: 7,
    showName: 'Show 7',
    cinemaId: 'luna',
    showtimeId: '2030-01-07T19:30',
    seatId: 'C4',
  });
  expect(result.current.path).toBe('/tickets');
});

it('shows the reason of a refusal and stays', async () => {
  vi.mocked(buyTicket).mockResolvedValue({ error: 'The seat is already taken' });
  const { result } = renderStep();

  await act(() => result.current.step.handleBuy());

  expect(result.current.step.error).toBe('The seat is already taken');
  expect(result.current.step.isPending).toBe(false);
  expect(trackEvent).toHaveBeenCalledWith('ticket_purchase_failed', { showId: 7, error: 'The seat is already taken' });
  expect(result.current.path).toBe('/');
});

it('only tells about an ended session (the flow sends the user to log in)', async () => {
  vi.mocked(buyTicket).mockResolvedValue({ error: SESSION_ENDED });
  const { result } = renderStep();

  await act(() => result.current.step.handleBuy());

  expect(showToast).toHaveBeenCalledWith('Your session has ended: log in again to buy the ticket', 'error');
  expect(result.current.step.error).toBeNull();
  expect(trackEvent).not.toHaveBeenCalled();
});

it('does nothing without the choices', async () => {
  ticketChoicesStore.set(initialChoices);
  const { result } = renderStep();

  await act(() => result.current.step.handleBuy());

  expect(result.current.step.details).toBeNull();
  expect(buyTicket).not.toHaveBeenCalled();
});
