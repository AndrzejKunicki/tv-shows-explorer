import { checkServerHealth } from '@src/api/healthApi';
import { HEALTH_TIMEOUT_MS, RETRY_DELAY_MS, WAKE_DEADLINE_MS, wakeUpServer } from './wakeUpServer';

vi.mock('@src/api/healthApi', () => ({ checkServerHealth: vi.fn() }));
const checkMock = vi.mocked(checkServerHealth);

describe('wakeUpServer', () => {
  beforeEach(() => {
    vi.useFakeTimers();
    checkMock.mockReset();
  });

  afterEach(() => vi.useRealTimers());

  it('is done as soon as the server answers', async () => {
    checkMock.mockResolvedValue(undefined);

    expect(await wakeUpServer()).toEqual({});
    expect(checkMock).toHaveBeenCalledWith(HEALTH_TIMEOUT_MS);
  });

  it('asks again after a failed request until the server answers', async () => {
    checkMock.mockRejectedValueOnce(new Error('aborted')).mockRejectedValueOnce(new Error('502')).mockResolvedValue(undefined);

    const wake = wakeUpServer();
    await vi.advanceTimersByTimeAsync(RETRY_DELAY_MS * 2);

    expect(await wake).toEqual({});
    expect(checkMock).toHaveBeenCalledTimes(3);
  });

  it('gives up after the deadline', async () => {
    checkMock.mockRejectedValue(new Error('offline'));

    const wake = wakeUpServer();
    await vi.advanceTimersByTimeAsync(WAKE_DEADLINE_MS + RETRY_DELAY_MS);

    expect(await wake).toEqual({ error: 'The server did not wake up' });
  });
});
