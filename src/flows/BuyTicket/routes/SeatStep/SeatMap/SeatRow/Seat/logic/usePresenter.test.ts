import { initialChoices, ticketChoicesStore } from '@src/flows/BuyTicket/store/store';
import { chooseSeat } from './tasks/chooseSeat';
import { usePresenter } from './usePresenter';

vi.mock('./tasks/chooseSeat', () => ({ chooseSeat: vi.fn() }));

const free = { id: 'C4', row: 'C', number: 4, isTaken: false };
const taken = { id: 'C5', row: 'C', number: 5, isTaken: true };

beforeEach(() => {
  ticketChoicesStore.set(initialChoices);
  vi.mocked(chooseSeat).mockReset();
});

it('chooses a free seat', () => {
  const { result } = renderHook(() => usePresenter({ seat: free }));

  act(() => result.current.handleClick());

  expect(chooseSeat).toHaveBeenCalledWith(free);
  expect(result.current).toMatchObject({ number: 4, isTaken: false, isSelected: false, label: 'Row C, seat 4' });
});

it('does not choose a taken seat and says it is taken', () => {
  const { result } = renderHook(() => usePresenter({ seat: taken }));

  act(() => result.current.handleClick());

  expect(chooseSeat).not.toHaveBeenCalled();
  expect(result.current.label).toBe('Row C, seat 5, taken');
});

it('marks the chosen seat', () => {
  ticketChoicesStore.set({ seat: { id: 'C4', row: 'C', number: 4 } });
  const { result } = renderHook(() => usePresenter({ seat: free }));

  expect(result.current.isSelected).toBe(true);
});
