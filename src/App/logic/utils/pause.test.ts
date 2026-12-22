import { pause } from './pause';

describe('pause', () => {
  it('resolves after the given time', async () => {
    vi.useFakeTimers();
    const done = vi.fn();
    pause(2000).then(done);

    await vi.advanceTimersByTimeAsync(1999);

    expect(done).not.toHaveBeenCalled();

    await vi.advanceTimersByTimeAsync(1);

    expect(done).toHaveBeenCalledTimes(1);
    vi.useRealTimers();
  });
});
