import { renderHookWithStore } from '@src/store/testStore';
import { restoreSession } from './tasks/restoreSession';
import { useServerWarmup, type WarmupState } from './useServerWarmup';
import { usePresenter } from './usePresenter';

vi.mock('./tasks/restoreSession', () => ({ restoreSession: vi.fn() }));
vi.mock('./useServerWarmup', () => ({ useServerWarmup: vi.fn() }));

const renderWith = (state: WarmupState) => {
  vi.mocked(useServerWarmup).mockReturnValue({ state, retry: vi.fn() });

  return renderHookWithStore(usePresenter);
};

describe('App usePresenter', () => {
  it('restores the session once on mount', () => {
    const { rerender } = renderWith('ready');
    rerender();

    expect(restoreSession).toHaveBeenCalledTimes(1);
  });

  it.each([
    ['checking', false],
    ['waking', true],
    ['opening', true],
    ['failed', true],
    ['ready', false],
  ] as const)('with the server %s the app is blocked: %s', (state, isAppBlocked) => {
    const { result } = renderWith(state);

    expect(result.current).toMatchObject({ isAppBlocked, warmupState: state });
  });
});
