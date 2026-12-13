import { checkServerHealth } from './healthApi';
import { request } from './request';

vi.mock('./request', () => ({ request: vi.fn() }));
const requestMock = vi.mocked(request);

describe('checkServerHealth', () => {
  beforeEach(() => vi.useFakeTimers());
  afterEach(() => vi.useRealTimers());

  it('resolves when the server answers', async () => {
    requestMock.mockResolvedValue({ status: 'ok' });

    await expect(checkServerHealth(1000)).resolves.toBeUndefined();
    expect(requestMock).toHaveBeenCalledWith('/api/health', { signal: expect.any(AbortSignal) });
  });

  it('aborts the request after the timeout', async () => {
    let signal: AbortSignal | undefined;
    requestMock.mockImplementation((_path, options) => {
      signal = options?.signal;

      return new Promise((_resolve, reject) => signal?.addEventListener('abort', () => reject(new Error('aborted'))));
    });

    const check = checkServerHealth(1000);
    vi.advanceTimersByTime(1000);

    await expect(check).rejects.toThrow('aborted');
    expect(signal?.aborted).toBe(true);
  });
});
