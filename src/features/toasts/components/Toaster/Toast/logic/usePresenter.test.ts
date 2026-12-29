import { hideToast } from '@src/features/toasts/store/actions';
import { ICON_PATHS, TOAST_DURATION_MS, usePresenter } from './usePresenter';

vi.mock('@src/features/toasts/store/actions', () => ({ hideToast: vi.fn() }));

const toast = { id: 't1', message: 'Saved', tone: 'error' as const };

describe('Toast usePresenter', () => {
  beforeEach(() => {
    vi.useFakeTimers();
    vi.mocked(hideToast).mockClear();
  });

  afterEach(() => {
    vi.useRealTimers();
  });

  it('returns the message and tone', () => {
    const { result } = renderHook(() => usePresenter({ toast }));

    expect(result.current).toMatchObject({ message: 'Saved', tone: 'error', iconPath: ICON_PATHS.error });
  });

  it('hides the toast after a while', () => {
    renderHook(() => usePresenter({ toast }));

    act(() => vi.advanceTimersByTime(TOAST_DURATION_MS - 1));

    expect(hideToast).not.toHaveBeenCalled();

    act(() => vi.advanceTimersByTime(1));

    expect(hideToast).toHaveBeenCalledWith('t1');
  });

  it('hides the toast at once when closed, and its timer no longer runs', () => {
    const { result, unmount } = renderHook(() => usePresenter({ toast }));

    act(() => result.current.handleClose());
    unmount();
    act(() => vi.advanceTimersByTime(TOAST_DURATION_MS));

    expect(hideToast).toHaveBeenCalledTimes(1);
  });
});
