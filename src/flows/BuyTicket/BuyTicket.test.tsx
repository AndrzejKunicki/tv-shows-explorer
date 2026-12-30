import { MemoryRouter, useLocation } from 'react-router';
import { makeShow } from '@src/store/shows/testShows';
import { BuyTicket } from './BuyTicket';
import { usePresenter } from './logic/usePresenter';

vi.mock('./logic/usePresenter', () => ({ usePresenter: vi.fn() }));
vi.mock('./ShowHeader/ShowHeader', () => ({ ShowHeader: () => <div>show header</div> }));
vi.mock('./StepBar/StepBar', () => ({ StepBar: () => <div>step bar</div> }));
vi.mock('./routes/CinemaStep/CinemaStep', () => ({ CinemaStep: () => <div>cinema step</div> }));
vi.mock('./routes/ShowtimeStep/ShowtimeStep', () => ({ ShowtimeStep: () => <div>time step</div> }));
vi.mock('./routes/SeatStep/SeatStep', () => ({ SeatStep: () => <div>seat step</div> }));
vi.mock('./routes/SummaryStep/SummaryStep', () => ({ SummaryStep: () => <div>summary step</div> }));

const ready = { redirectTo: null, isLoading: false, error: null, show: makeShow(7, []), step: 'seat' as const };

const Path = () => <p>at {useLocation().pathname}</p>;

/** The flow is mounted at /buy-ticket/:showId/* in Routes.tsx; here its steps are under the test address. */
const renderAt = (path: string) =>
  render(
    <MemoryRouter initialEntries={[path]}>
      <BuyTicket />
      <Path />
    </MemoryRouter>,
  );

it('shows the show, the steps and the step of the address', () => {
  vi.mocked(usePresenter).mockReturnValue(ready);
  const { container } = renderAt('/seat');

  expect(container.textContent).toContain('show header');
  expect(container.textContent).toContain('step bar');
  expect(container.textContent).toContain('seat step');
  expect(container.textContent).not.toContain('cinema step');
  expect(screen.getByRole('link', { name: '← Back to search' }).getAttribute('href')).toBe('/');
});

it('goes where the presenter sends it', () => {
  vi.mocked(usePresenter).mockReturnValue({ ...ready, redirectTo: '/buy-ticket/7/cinema' });
  const { container } = renderAt('/summary');

  expect(container.textContent).toBe('at /buy-ticket/7/cinema');
});

it('shows the loading and the error instead of the steps', () => {
  vi.mocked(usePresenter).mockReturnValue({ ...ready, isLoading: true, show: null });
  const { container, rerender } = renderAt('/cinema');
  expect(container.textContent).toContain('Loading…');
  expect(container.textContent).not.toContain('step bar');

  vi.mocked(usePresenter).mockReturnValue({ ...ready, error: 'Show not found', show: null });
  rerender(
    <MemoryRouter>
      <BuyTicket />
    </MemoryRouter>,
  );

  expect(screen.getByRole('alert').textContent).toBe('Could not open the ticket purchase: Show not found');
});
