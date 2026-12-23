import { usePresenter } from './usePresenter';

const session = {
  visitorId: 'g1',
  startedAt: 0,
  endedAt: 0,
  events: [{ name: 'logged_out', at: 0, props: {}, flags: {}, visitorId: 'g1' }],
};

describe('SessionTimeline usePresenter', () => {
  it('shows the visits once they are loaded', () => {
    const { result } = renderHook(() => usePresenter({ sessions: [session], status: 'ready', error: null, isGuests: true }));

    expect(result.current.message).toBeNull();
    expect(result.current.visits[0].events[0].text).toBe('Logged out');
  });

  it('hides old visits while another subject loads, and shows the error', () => {
    const loading = renderHook(() => usePresenter({ sessions: [session], status: 'loading', error: null, isGuests: false }));
    const failed = renderHook(() => usePresenter({ sessions: null, status: 'failed', error: 'offline', isGuests: false }));

    expect(loading.result.current.visits).toEqual([]);
    expect(failed.result.current).toEqual({ message: 'Could not load the history: offline', isError: true, visits: [] });
  });
});
