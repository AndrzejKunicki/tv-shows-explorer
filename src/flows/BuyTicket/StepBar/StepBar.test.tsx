import { MemoryRouter } from 'react-router';
import { StepBar } from './StepBar';
import { usePresenter } from './logic/usePresenter';

vi.mock('./logic/usePresenter', () => ({ usePresenter: vi.fn() }));

it('links back to the done steps and marks the current one', () => {
  vi.mocked(usePresenter).mockReturnValue({
    items: [
      { step: 'cinema', label: 'Cinema', state: 'done', path: '/buy-ticket/7/cinema' },
      { step: 'time', label: 'Showtime', state: 'current', path: null },
      { step: 'seat', label: 'Seat', state: 'next', path: null },
    ],
  });
  render(
    <MemoryRouter>
      <StepBar showId={7} current="time" />
    </MemoryRouter>,
  );

  expect(screen.getByRole('link', { name: 'Cinema' }).getAttribute('href')).toBe('/buy-ticket/7/cinema');
  expect(screen.queryByRole('link', { name: 'Seat' })).toBeNull();
  expect(screen.getByText('Showtime').closest('li')?.getAttribute('aria-current')).toBe('step');
  expect(screen.getByRole('navigation', { name: 'Purchase steps' }).textContent).toBe('1Cinema2Showtime3Seat');
});
