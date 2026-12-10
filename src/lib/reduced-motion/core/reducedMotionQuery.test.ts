import { getReducedMotionQuery } from './reducedMotionQuery';

describe('getReducedMotionQuery', () => {
  const original = window.matchMedia;

  afterEach(() => {
    window.matchMedia = original;
  });

  it('asks the browser about the reduced motion setting', () => {
    const query = { matches: true } as MediaQueryList;
    window.matchMedia = vi.fn(() => query);

    expect(getReducedMotionQuery()).toBe(query);
    expect(window.matchMedia).toHaveBeenCalledWith('(prefers-reduced-motion: reduce)');
  });

  it('returns null where the browser cannot tell', () => {
    window.matchMedia = undefined as unknown as typeof window.matchMedia;

    expect(getReducedMotionQuery()).toBeNull();
  });
});
