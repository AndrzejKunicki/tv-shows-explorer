import { usePresenter } from './usePresenter';

describe('ServerWarmup usePresenter', () => {
  it.each([
    ['checking', false],
    ['ready', false],
    ['waking', true],
    ['opening', true],
  ] as const)('with the server %s the screen shows: %s', (state, isVisible) => {
    const { result } = renderHook(() => usePresenter({ state, onRetry: vi.fn() }));

    expect(result.current).toMatchObject({ isVisible, isFailed: false, title: 'The projector is warming up' });
  });

  it('tells when the server did not wake up', () => {
    const { result } = renderHook(() => usePresenter({ state: 'failed', onRetry: vi.fn() }));

    expect(result.current).toMatchObject({ isVisible: true, isFailed: true, title: 'The projector jammed' });
  });

  it('moves keyboard focus onto the screen when it shows', () => {
    const element = document.createElement('div');
    element.tabIndex = -1;
    document.body.append(element);
    const { result, rerender } = renderHook((props) => usePresenter(props), {
      initialProps: { state: 'checking' as const, onRetry: vi.fn() } as { state: 'checking' | 'waking' | 'failed'; onRetry: () => void },
    });
    result.current.screenRef.current = element as HTMLDivElement;

    rerender({ state: 'waking', onRetry: vi.fn() });

    expect(document.activeElement).toBe(element);

    // After "Try again" the focused button is gone: the focus comes back onto the screen
    element.blur();
    rerender({ state: 'failed', onRetry: vi.fn() });
    rerender({ state: 'waking', onRetry: vi.fn() });

    expect(document.activeElement).toBe(element);
    element.remove();
  });
});
