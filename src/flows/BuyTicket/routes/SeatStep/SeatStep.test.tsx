import { makeSeatRow } from '@src/api/testTickets';
import { SeatStep } from './SeatStep';
import { usePresenter } from './logic/usePresenter';

vi.mock('./logic/usePresenter', () => ({ usePresenter: vi.fn() }));
vi.mock('./SeatMap/SeatMap', () => ({ SeatMap: () => <div>hall plan</div> }));

const presenter = {
  rows: [makeSeatRow('A', 2)],
  isLoading: false,
  error: null,
  chosenLabel: 'Row A, seat 2',
  canContinue: true,
  handleRetry: vi.fn(),
  handleContinue: vi.fn(),
};

it('shows the hall plan, the chosen seat and continues', () => {
  vi.mocked(usePresenter).mockReturnValue(presenter);
  const { container } = render(<SeatStep />);

  fireEvent.click(screen.getByRole('button', { name: 'Continue' }));

  expect(container.textContent).toContain('hall plan');
  expect(container.textContent).toContain('Row A, seat 2');
  expect(presenter.handleContinue).toHaveBeenCalled();
});

it('asks for a seat before continuing', () => {
  vi.mocked(usePresenter).mockReturnValue({ ...presenter, rows: [], chosenLabel: null, canContinue: false });
  const { container } = render(<SeatStep />);

  expect(container.textContent).toContain('No seat chosen yet');
  expect(container.textContent).not.toContain('hall plan');
  expect(screen.getByRole('button', { name: 'Continue' }).getAttribute('aria-disabled')).toBe('true');
});
