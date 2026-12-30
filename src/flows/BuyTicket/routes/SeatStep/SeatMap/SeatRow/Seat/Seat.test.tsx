import { Seat } from './Seat';
import { usePresenter } from './logic/usePresenter';

vi.mock('./logic/usePresenter', () => ({ usePresenter: vi.fn() }));

const seat = { id: 'C4', row: 'C', number: 4, isTaken: false };
const presenter = { number: 4, isTaken: false, isSelected: true, label: 'Row C, seat 4', handleClick: vi.fn() };

it('shows the number, names the seat and reports the click', () => {
  vi.mocked(usePresenter).mockReturnValue(presenter);
  render(<Seat seat={seat} />);

  const button = screen.getByRole('button', { name: 'Row C, seat 4' });
  fireEvent.click(button);

  expect(button.textContent).toBe('4');
  expect(button.getAttribute('aria-pressed')).toBe('true');
  expect(presenter.handleClick).toHaveBeenCalled();
});

it('marks a taken seat', () => {
  vi.mocked(usePresenter).mockReturnValue({ ...presenter, isTaken: true, isSelected: false, label: 'Row C, seat 4, taken' });
  render(<Seat seat={seat} />);

  const button = screen.getByRole('button', { name: 'Row C, seat 4, taken' });

  expect(button.getAttribute('aria-disabled')).toBe('true');
  expect(button.dataset.taken).toBe('true');
});
