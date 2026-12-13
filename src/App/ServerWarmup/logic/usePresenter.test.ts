import { wakeUpServer } from './tasks/wakeUpServer';
import { COLD_START_DELAY_MS, OPENING_MS, usePresenter } from './usePresenter';

vi.mock('./tasks/wakeUpServer', () => ({ wakeUpServer: vi.fn() }));
const wakeMock = vi.mocked(wakeUpServer);

/** A wakeUpServer that answers only when `answer` is called. */
const pendingWake = () => {
  let answer = (_result: { error?: string }) => {};
  wakeMock.mockImplementation(() => new Promise((resolve) => (answer = resolve)));

  return (result: { error?: string }) => answer(result);
};

describe('ServerWarmup usePresenter', () => {
  beforeEach(() => {
    vi.useFakeTimers();
    wakeMock.mockReset();
  });

  afterEach(() => vi.useRealTimers());

  it('shows nothing when the server is awake', async () => {
    wakeMock.mockResolvedValue({});
    const { result } = renderHook(usePresenter);

    await act(() => vi.advanceTimersByTimeAsync(COLD_START_DELAY_MS * 2));

    expect(result.current).toMatchObject({ isVisible: false, state: 'ready' });
  });

  it('shows the stand-by screen for a cold start, then the flash, then the app', async () => {
    const answer = pendingWake();
    const { result } = renderHook(usePresenter);

    expect(result.current.isVisible).toBe(false);

    await act(() => vi.advanceTimersByTimeAsync(COLD_START_DELAY_MS));

    expect(result.current).toMatchObject({ isVisible: true, state: 'waking', title: 'The projector is warming up' });

    await act(async () => answer({}));

    expect(result.current.state).toBe('opening');

    await act(() => vi.advanceTimersByTimeAsync(OPENING_MS));

    expect(result.current).toMatchObject({ isVisible: false, state: 'ready' });
  });

  it('tells when the server did not wake up and tries again on request', async () => {
    wakeMock.mockResolvedValueOnce({ error: 'The server did not wake up' });
    const { result } = renderHook(usePresenter);
    await act(() => vi.advanceTimersByTimeAsync(0));

    expect(result.current).toMatchObject({ isVisible: true, isFailed: true, title: 'The projector jammed' });

    const answer = pendingWake();
    act(() => result.current.handleRetry());

    expect(result.current.state).toBe('waking');
    expect(wakeMock).toHaveBeenCalledTimes(2);

    await act(async () => answer({}));
    await act(() => vi.advanceTimersByTimeAsync(OPENING_MS));

    expect(result.current.state).toBe('ready');
  });
});
