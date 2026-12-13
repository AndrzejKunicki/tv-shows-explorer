import { act, renderHook } from '@testing-library/react';
import { usePageVisibility } from './usePageVisibility';

const setVisibility = (state: DocumentVisibilityState) => {
  Object.defineProperty(document, 'visibilityState', { configurable: true, value: state });
  document.dispatchEvent(new Event('visibilitychange'));
};

describe('usePageVisibility', () => {
  afterEach(() => {
    setVisibility('visible');
  });

  it('follows whether the page is shown', () => {
    const { result } = renderHook(usePageVisibility);

    expect(result.current).toBe(true);

    act(() => setVisibility('hidden'));

    expect(result.current).toBe(false);
  });
});
