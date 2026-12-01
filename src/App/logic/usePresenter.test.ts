import { renderHookWithStore } from '@src/store/testStore';
import { restoreSession } from './tasks/restoreSession';
import { usePresenter } from './usePresenter';

vi.mock('./tasks/restoreSession', () => ({ restoreSession: vi.fn() }));

describe('App usePresenter', () => {
  it('restores the session once on mount', () => {
    const { rerender } = renderHookWithStore(usePresenter);
    rerender();

    expect(restoreSession).toHaveBeenCalledTimes(1);
  });
});
