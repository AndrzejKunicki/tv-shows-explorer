import { MemoryRouter } from 'react-router';
import { makeTicket } from '@src/api/testTickets';
import { TicketsPage } from './TicketsPage';
import { usePresenter } from './logic/usePresenter';

vi.mock('./logic/usePresenter', () => ({ usePresenter: vi.fn() }));
vi.mock('@src/components/TicketDetails/TicketDetails', () => ({
  TicketDetails: ({ seat }: { seat: { id: string } }) => <div>ticket {seat.id}</div>,
}));

const FIRST_ID = '5a8c1e3f-2d4b-4f6a-9c7e-0b1d3f5a7c92';
const SECOND_ID = 'e4b2d6f8-1a3c-4e5b-8d7f-9c0a2e4b6d18';
const presenter = {
  items: [
    { id: FIRST_ID, details: makeTicket(FIRST_ID) },
    { id: SECOND_ID, details: makeTicket(SECOND_ID, { seat: { id: 'D1', row: 'D', number: 1 } }) },
  ],
  isLoading: false,
  error: null,
  isEmpty: false,
  handleRetry: vi.fn(),
};

const renderPage = () =>
  render(
    <MemoryRouter>
      <TicketsPage />
    </MemoryRouter>,
  );

it('lists the upcoming tickets in order', () => {
  vi.mocked(usePresenter).mockReturnValue(presenter);
  renderPage();

  expect(screen.getByRole('heading', { name: 'My tickets' })).toBeTruthy();
  expect(screen.getByRole('list', { name: 'Upcoming tickets' }).textContent).toBe('ticket C4ticket D1');
  expect(screen.getByRole('link', { name: '← Back to search' }).getAttribute('href')).toBe('/');
});

it('tells when there are no upcoming tickets', () => {
  vi.mocked(usePresenter).mockReturnValue({ ...presenter, items: [], isEmpty: true });
  const { container } = renderPage();

  expect(container.textContent).toContain('No upcoming tickets yet.');
});

it('shows the loading and the error with a retry', () => {
  vi.mocked(usePresenter).mockReturnValue({ ...presenter, items: [], isLoading: true });
  const { container, unmount } = renderPage();
  expect(container.textContent).toContain('Loading…');
  unmount();

  vi.mocked(usePresenter).mockReturnValue({ ...presenter, items: [], error: 'Server down' });
  renderPage();
  fireEvent.click(screen.getByRole('button', { name: 'Try again' }));

  expect(screen.getByRole('alert').textContent).toContain('Could not load your tickets: Server down');
  expect(presenter.handleRetry).toHaveBeenCalled();
});
