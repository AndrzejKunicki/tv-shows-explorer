import { testCinema, testSeat, testShowtime } from '@src/api/testTickets';
import { makeShow } from '@src/store/shows/testShows';
import { SummaryStep } from './SummaryStep';
import { usePresenter } from './logic/usePresenter';

vi.mock('./logic/usePresenter', () => ({ usePresenter: vi.fn() }));
vi.mock('@src/components/TicketDetails/TicketDetails', () => ({
  TicketDetails: ({ seat }: { seat: { id: string } }) => <div>ticket {seat.id}</div>,
}));

const details = { show: makeShow(7, []), cinema: testCinema, showtime: testShowtime, seat: testSeat };
const presenter = { details, isPending: false, error: null, handleBuy: vi.fn() };

it('shows the ticket and buys it', () => {
  vi.mocked(usePresenter).mockReturnValue(presenter);
  const { container } = render(<SummaryStep />);

  fireEvent.click(screen.getByRole('button', { name: 'Buy ticket' }));

  expect(container.textContent).toContain('ticket C4');
  expect(presenter.handleBuy).toHaveBeenCalled();
});

it('shows the purchase in progress and its error', () => {
  vi.mocked(usePresenter).mockReturnValue({ ...presenter, isPending: true, error: 'The seat is already taken' });
  render(<SummaryStep />);

  expect(screen.getByRole('button', { name: 'Buying…' }).getAttribute('aria-disabled')).toBe('true');
  expect(screen.getByRole('alert').textContent).toBe('Could not buy the ticket: The seat is already taken');
});

it('shows nothing without the choices', () => {
  vi.mocked(usePresenter).mockReturnValue({ ...presenter, details: null });
  const { container } = render(<SummaryStep />);

  expect(container.innerHTML).toBe('');
});
