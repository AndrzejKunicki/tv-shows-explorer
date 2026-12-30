import { CinemaStep } from './CinemaStep';
import { usePresenter } from './logic/usePresenter';

vi.mock('./logic/usePresenter', () => ({ usePresenter: vi.fn() }));

const presenter = {
  options: [
    { id: 'luna', name: 'Luna', address: '28 Main Street', isSelected: false },
    { id: 'riverside', name: 'Riverside', address: '5 River Street', isSelected: true },
  ],
  isLoading: false,
  error: null,
  handleRetry: vi.fn(),
  handleChoose: vi.fn(),
};

it('lists the cinemas and marks the earlier choice', () => {
  vi.mocked(usePresenter).mockReturnValue(presenter);
  render(<CinemaStep />);

  expect(screen.getByRole('heading', { name: 'Choose a cinema' })).toBeTruthy();
  expect(screen.getByRole('button', { name: /^Luna/ }).getAttribute('aria-pressed')).toBe('false');
  expect(screen.getByRole('button', { name: /^Riverside/ }).getAttribute('aria-pressed')).toBe('true');
});

it('chooses the clicked cinema', () => {
  vi.mocked(usePresenter).mockReturnValue(presenter);
  render(<CinemaStep />);

  fireEvent.click(screen.getByRole('button', { name: /^Luna/ }));

  expect(presenter.handleChoose).toHaveBeenCalledWith('luna');
});

it('shows the error with a retry', () => {
  vi.mocked(usePresenter).mockReturnValue({ ...presenter, options: [], error: 'Server down' });
  render(<CinemaStep />);

  fireEvent.click(screen.getByRole('button', { name: 'Try again' }));

  expect(presenter.handleRetry).toHaveBeenCalled();
});
