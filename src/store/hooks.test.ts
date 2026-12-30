import { useAppSelector } from './hooks';
import { renderHookWithStore } from './testStore';

it('useAppSelector reads from the store', () => {
  const { result } = renderHookWithStore(() => useAppSelector((state) => state.shows.status));

  expect(result.current).toBe('idle');
});
