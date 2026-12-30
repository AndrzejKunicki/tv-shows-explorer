import { ShowtimeStep } from './ShowtimeStep';
import { usePresenter } from './logic/usePresenter';

vi.mock('./logic/usePresenter', () => ({ usePresenter: vi.fn() }));

const presenter = {
  cinemaName: 'Luna',
  days: [
    {
      date: '2030-01-07',
      label: 'Mon, 7 Jan',
      times: [
        { id: '2030-01-07T19:30', time: '19:30', isSelected: false },
        { id: '2030-01-07T22:30', time: '22:30', isSelected: true },
      ],
    },
  ],
  isEmpty: false,
  isLoading: false,
  error: null,
  handleRetry: vi.fn(),
  handleChoose: vi.fn(),
};

it('shows the showtimes by day and marks the earlier choice', () => {
  vi.mocked(usePresenter).mockReturnValue(presenter);
  render(<ShowtimeStep />);

  expect(screen.getByRole('heading', { name: 'Choose a showtime at Luna' })).toBeTruthy();
  expect(screen.getByRole('heading', { name: 'Mon, 7 Jan' })).toBeTruthy();
  expect(screen.getByRole('button', { name: '19:30' }).getAttribute('aria-pressed')).toBe('false');
  expect(screen.getByRole('button', { name: '22:30' }).getAttribute('aria-pressed')).toBe('true');
});

it('chooses the clicked showtime', () => {
  vi.mocked(usePresenter).mockReturnValue(presenter);
  render(<ShowtimeStep />);

  fireEvent.click(screen.getByRole('button', { name: '19:30' }));

  expect(presenter.handleChoose).toHaveBeenCalledWith('2030-01-07T19:30');
});

it('tells when there are no showtimes', () => {
  vi.mocked(usePresenter).mockReturnValue({ ...presenter, days: [], isEmpty: true });
  const { container } = render(<ShowtimeStep />);

  expect(container.textContent).toContain('No showtimes in the next days.');
});
