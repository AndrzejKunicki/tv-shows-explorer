import { testCinema, testSeat, testShowtime } from '@src/api/testTickets';
import { makeShow } from '@src/store/shows/testShows';
import { TicketDetails } from './TicketDetails';
import { usePresenter } from './logic/usePresenter';

vi.mock('./logic/usePresenter', () => ({ usePresenter: vi.fn() }));

const presenter = {
  name: 'Lost',
  imageUrl: 'lost.jpg',
  cinemaName: 'Luna',
  address: '28 Main Street',
  day: 'Mon, 7 Jan',
  time: '19:30',
  seatLabel: 'Row C, seat 4',
};
const props = { show: makeShow(7, []), cinema: testCinema, showtime: testShowtime, seat: testSeat };

it('shows the show, the cinema, the time and the seat', () => {
  vi.mocked(usePresenter).mockReturnValue(presenter);
  const { container } = render(<TicketDetails {...props} />);

  expect(screen.getByRole('heading', { name: 'Lost' })).toBeTruthy();
  expect(container.textContent).toContain('Luna28 Main Street');
  expect(container.textContent).toContain('Mon, 7 Jan, 19:30');
  expect(container.textContent).toContain('Row C, seat 4');
  expect(container.querySelector('img')?.getAttribute('src')).toBe('lost.jpg');
});

it('keeps the place of the poster when the show has none', () => {
  vi.mocked(usePresenter).mockReturnValue({ ...presenter, imageUrl: null });
  const { container } = render(<TicketDetails {...props} />);

  expect(container.querySelector('img')).toBeNull();
});
