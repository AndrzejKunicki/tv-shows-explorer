import { usePresenter } from './usePresenter';

it('marks the steps before, at and after the current one', () => {
  const { result } = renderHook(() => usePresenter({ showId: 7, current: 'seat' }));

  expect(result.current.items).toEqual([
    { step: 'cinema', label: 'Cinema', state: 'done', path: '/buy-ticket/7/cinema' },
    { step: 'time', label: 'Showtime', state: 'done', path: '/buy-ticket/7/time' },
    { step: 'seat', label: 'Seat', state: 'current', path: null },
    { step: 'summary', label: 'Summary', state: 'next', path: null },
  ]);
});
