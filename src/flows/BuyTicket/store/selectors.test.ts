import { useTicketChoices } from './selectors';
import { initialChoices, ticketChoicesStore } from './store';

afterEach(() => {
  ticketChoicesStore.set(initialChoices);
});

it('returns the choices and redraws when they change', () => {
  const { result } = renderHook(() => useTicketChoices());
  expect(result.current).toEqual(initialChoices);

  const cinema = { id: 'luna', name: 'Luna', address: '28 Main Street' };
  act(() => ticketChoicesStore.set({ cinema }));

  expect(result.current.cinema).toEqual(cinema);
});
