import { trackEvent } from '@src/tasks/trackEvent';
import { wakeUpServer } from './tasks/wakeUpServer';
import { COLD_START_DELAY_MS, OPENING_MS, useServerWarmup } from './useServerWarmup';

vi.mock('./tasks/wakeUpServer', () => ({ wakeUpServer: vi.fn() }));
vi.mock('@src/tasks/trackEvent', () => ({ trackEvent: vi.fn() }));
const wakeMock = vi.mocked(wakeUpServer);

/** A wakeUpServer that answers only when `answer` is called. */
const pendingWake = () => {
  let answer = (_result: { error?: string }) => {};
  wakeMock.mockImplementation(() => new Promise((resolve) => (answer = resolve)));

  return (result: { error?: string }) => answer(result);
};

describe('useServerWarmup', () => {
  beforeEach(() => {
    vi.useFakeTimers();
    wakeMock.mockReset();
    vi.mocked(trackEvent).mockClear();
  });

  afterEach(() => vi.useRealTimers());

  it('stops waking the server when unmounted', () => {
    pendingWake();
    const { unmount } = renderHook(useServerWarmup);
    const isCancelled = wakeMock.mock.calls[0][0] as () => boolean;

    expect(isCancelled()).toBe(false);

    unmount();

    expect(isCancelled()).toBe(true);
  });

  it('shows nothing when the server is awake', async () => {
    wakeMock.mockResolvedValue({});
    const { result } = renderHook(useServerWarmup);

    await act(() => vi.advanceTimersByTimeAsync(COLD_START_DELAY_MS * 2));

    expect(result.current.state).toBe('ready');
    expect(trackEvent).not.toHaveBeenCalled();
  });

  it('shows the stand-by screen for a cold start, then the flash, then the app', async () => {
    const answer = pendingWake();
    const { result } = renderHook(useServerWarmup);

    expect(result.current.state).toBe('checking');

    await act(() => vi.advanceTimersByTimeAsync(COLD_START_DELAY_MS));

    expect(result.current.state).toBe('waking');

    await act(async () => answer({}));

    expect(result.current.state).toBe('opening');
    expect(trackEvent).toHaveBeenCalledWith('server_woke_up', { waitedSeconds: 2 });

    await act(() => vi.advanceTimersByTimeAsync(OPENING_MS));

    expect(result.current.state).toBe('ready');
  });

  it('tells when the server did not wake up and tries again on request', async () => {
    wakeMock.mockResolvedValueOnce({ error: 'The server did not wake up' });
    const { result } = renderHook(useServerWarmup);
    await act(() => vi.advanceTimersByTimeAsync(0));

    expect(result.current.state).toBe('failed');

    const answer = pendingWake();
    act(() => result.current.retry());

    expect(result.current.state).toBe('waking');
    expect(wakeMock).toHaveBeenCalledTimes(2);

    await act(async () => answer({}));
    await act(() => vi.advanceTimersByTimeAsync(OPENING_MS));

    expect(result.current.state).toBe('ready');
    expect(vi.mocked(trackEvent).mock.calls).toEqual([
      ['server_wake_failed', { waitedSeconds: 0 }],
      ['server_wake_retried', {}],
      ['server_woke_up', { waitedSeconds: 0 }],
    ]);
  });
});
