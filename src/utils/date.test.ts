import { formatClock, formatDay } from './date';

describe('date utils', () => {
  // Built from local parts, so the test passes in any time zone
  const moment = new Date(2026, 11, 3, 9, 2, 5).getTime();

  it('formats the local day', () => {
    expect(formatDay(moment)).toBe('3 Dec 2026');
  });

  it('formats the local time with two digits each', () => {
    expect(formatClock(moment)).toBe('09:02:05');
  });
});
