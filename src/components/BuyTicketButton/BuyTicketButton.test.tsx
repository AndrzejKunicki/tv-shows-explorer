import { MemoryRouter } from 'react-router';
import { makeShow } from '@src/store/shows/testShows';
import { BuyTicketButton } from './BuyTicketButton';
import { usePresenter } from './logic/usePresenter';

vi.mock('./logic/usePresenter', () => ({ usePresenter: vi.fn() }));
vi.mock('./TicketIcon/TicketIcon', () => ({ TicketIcon: () => <svg data-testid="ticket-icon" /> }));

const presenter = { isVisible: true, path: '/buy-ticket/7', label: 'Buy a ticket for Lost', handleClick: vi.fn() };

const renderButton = () =>
  render(
    <MemoryRouter>
      <BuyTicketButton show={makeShow(7, [])} place="results" />
    </MemoryRouter>,
  );

it('links to the purchase and reports the click', () => {
  vi.mocked(usePresenter).mockReturnValue(presenter);
  renderButton();

  const link = screen.getByRole('link', { name: 'Buy a ticket for Lost' });
  fireEvent.click(link);

  expect(link.getAttribute('href')).toBe('/buy-ticket/7');
  expect(link.textContent).toBe('Buy ticket');
  expect(screen.getByTestId('ticket-icon')).toBeTruthy();
  expect(presenter.handleClick).toHaveBeenCalled();
});

it('shows nothing when hidden', () => {
  vi.mocked(usePresenter).mockReturnValue({ ...presenter, isVisible: false });
  const { container } = renderButton();

  expect(container.innerHTML).toBe('');
});
