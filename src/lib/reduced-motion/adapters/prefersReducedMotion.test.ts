import { getReducedMotionQuery } from '@src/lib/reduced-motion/core/reducedMotionQuery';
import { prefersReducedMotion } from './prefersReducedMotion';

vi.mock('@src/lib/reduced-motion/core/reducedMotionQuery', () => ({ getReducedMotionQuery: vi.fn() }));
const queryMock = vi.mocked(getReducedMotionQuery);

describe('prefersReducedMotion', () => {
  it('follows the user setting, and allows motion when the browser cannot tell', () => {
    queryMock.mockReturnValueOnce({ matches: true } as MediaQueryList);
    queryMock.mockReturnValueOnce({ matches: false } as MediaQueryList);
    queryMock.mockReturnValueOnce(null);

    expect(prefersReducedMotion()).toBe(true);
    expect(prefersReducedMotion()).toBe(false);
    expect(prefersReducedMotion()).toBe(false);
  });
});
