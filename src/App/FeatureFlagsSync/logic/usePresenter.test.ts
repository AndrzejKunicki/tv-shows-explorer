import { act, renderHook } from '@testing-library/react';
import { usePageVisibility } from '@src/lib/page-visibility';
import { loadFeatureFlags } from './tasks/loadFeatureFlags';
import { POLL_INTERVAL_MS, usePresenter } from './usePresenter';

vi.mock('@src/lib/page-visibility', () => ({ usePageVisibility: vi.fn() }));
vi.mock('./tasks/loadFeatureFlags', () => ({ loadFeatureFlags: vi.fn() }));
const isVisibleMock = vi.mocked(usePageVisibility);

describe('FeatureFlagsSync usePresenter', () => {
  beforeEach(() => {
    vi.useFakeTimers();
    vi.mocked(loadFeatureFlags).mockReset().mockResolvedValue({});
    isVisibleMock.mockReturnValue(true);
  });

  afterEach(() => vi.useRealTimers());

  it('loads the flags at once and then every interval while the page is visible', async () => {
    renderHook(usePresenter);
    await act(() => vi.advanceTimersByTimeAsync(0));

    expect(loadFeatureFlags).toHaveBeenCalledTimes(1);

    await act(() => vi.advanceTimersByTimeAsync(POLL_INTERVAL_MS * 2));

    expect(loadFeatureFlags).toHaveBeenCalledTimes(3);
  });

  it('stops polling while the page is hidden and asks again at once when it is shown', async () => {
    const { rerender } = renderHook(usePresenter);
    await act(() => vi.advanceTimersByTimeAsync(0));
    isVisibleMock.mockReturnValue(false);
    rerender();
    await act(() => vi.advanceTimersByTimeAsync(POLL_INTERVAL_MS * 3));

    expect(loadFeatureFlags).toHaveBeenCalledTimes(1);

    isVisibleMock.mockReturnValue(true);
    rerender();
    await act(() => vi.advanceTimersByTimeAsync(0));

    expect(loadFeatureFlags).toHaveBeenCalledTimes(2);
  });

  it('stops polling on unmount', async () => {
    const { unmount } = renderHook(usePresenter);
    await act(() => vi.advanceTimersByTimeAsync(0));
    unmount();
    await act(() => vi.advanceTimersByTimeAsync(POLL_INTERVAL_MS * 3));

    expect(loadFeatureFlags).toHaveBeenCalledTimes(1);
  });
});
